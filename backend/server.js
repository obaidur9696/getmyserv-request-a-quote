import { createServer } from 'node:http';
import { once } from 'node:events';
import app from './src/app.js';
import config from './src/config/env.js';
import { connectDB, disconnectDB } from './src/db/index.js';
import logger from './src/utils/logger.js';

const server = createServer(app);

try {
    await connectDB();
    server.listen(config.PORT);
    await once(server, 'listening');
    logger.info('GMS backend listening.', { port: config.PORT });
    console.info(`GMS backend listening on port ${config.PORT}`);
    process.once('SIGINT', shutdown);
    process.once('SIGTERM', shutdown);
} catch (error) {
    const code = error.original?.code || error.code || error.name;
    logger.error('Backend startup failed.', { code });
    console.error('Backend startup failed.', code);
    await closeDatabase();
    process.exitCode = 1;
}

async function closeDatabase() {
    try {
        await disconnectDB();
    } catch {
        // disconnectDB already logged the database error.
        process.exitCode = 1;
    }
}

function shutdown() {
    process.removeListener('SIGINT', shutdown);
    process.removeListener('SIGTERM', shutdown);
    server.close(closeDatabase);
}

