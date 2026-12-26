import { Sequelize } from 'sequelize';
import config from '../config/env.js';
import logger from '../utils/logger.js';

// ─── Database Authentication Configuration ───────────────────────────────

const dbHost = config.DB_HOST.toLowerCase();

const isLocalDevelopment =
    config.NODE_ENV === 'development' &&
    ['localhost', '127.0.0.1', '::1'].includes(dbHost);

const isRailwayPrivateNetwork =
    dbHost.endsWith('.railway.internal');

// ─── Sequelize Configuration ─────────────────────────────────────────────

const sequelize = new Sequelize(
    config.DB_NAME,
    config.DB_USER,
    config.DB_PASSWORD,
    {
        dialect: 'mysql',
        host: config.DB_HOST,
        port: config.DB_PORT,

        dialectOptions: {
            allowPublicKeyRetrieval:
                isLocalDevelopment || isRailwayPrivateNetwork,
        },

        logging: false,
    }
);

// ─── Database Error Logging ──────────────────────────────────────────────

function logFailure(message, error) {
    logger.error(message, {
        name: error.name,
        code: error.original?.code ?? error.code ?? error.cause?.code,
    });
}

// ─── Database Connection ─────────────────────────────────────────────────

export async function connectDB() {
    const started = performance.now();

    logger.info('Connecting to MySQL.', {
        database: config.DB_NAME,
    });

    try {
        await sequelize.authenticate();
    } catch (error) {
        logFailure('MySQL connection failed.', error);
        throw error;
    }

    logger.info('MySQL connection established.', {
        database: config.DB_NAME,
        durationMs: Math.round(performance.now() - started),
    });
}

// ─── Database Disconnection ──────────────────────────────────────────────

export async function disconnectDB() {
    try {
        await sequelize.close();
    } catch (error) {
        logFailure('Failed to close MySQL connection pool.', error);
        throw error;
    }

    logger.info('MySQL connection pool closed.');
}

export default sequelize;