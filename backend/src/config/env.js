import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const path = fileURLToPath(new URL('../../.env', import.meta.url));
const { error } = dotenv.config({ path, quiet: true });
if (error && error.code !== 'ENOENT') throw error;

function required(name) {
    const value = process.env[name];
    if (!value?.trim()) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}

function readPort(name) {
    const value = required(name);
    const port = Number(value);
    if (!/^\d+$/.test(value) || port < 1 || port > 65535) {
        throw new Error(`${name} must be an integer between 1 and 65535.`);
    }
    return port;
}

const NODE_ENV = process.env.NODE_ENV || 'development';

const config = Object.freeze({
    PORT: readPort('PORT'),
    NODE_ENV,
    DB_HOST: required('DB_HOST'),
    DB_PORT: readPort('DB_PORT'),
    DB_NAME: required('DB_NAME'),
    DB_USER: required('DB_USER'),
    DB_PASSWORD: process.env.DB_PASSWORD,
    CORS_ORIGIN: required('CORS_ORIGIN'),
    LOG_LEVEL: process.env.LOG_LEVEL || (NODE_ENV === 'production' ? 'info' : 'debug'),
});

export default config;
