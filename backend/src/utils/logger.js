import path from 'node:path';
import { fileURLToPath } from 'node:url';
import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';
import config from '../config/env.js';

const LOG_DIRECTORY = fileURLToPath(new URL('../../logs/', import.meta.url));
const LOG_LEVEL = config.LOG_LEVEL;
const SENSITIVE_KEY = /password|passwd|secret|token|authorization|cookie|api[_-]?key|credential|connectionString|databaseUrl|privateKey|headers|^body$/i;

// Pass a fixed event message and selected metadata, never raw requests or credentials.
function formatLogArgument(value) {
    if (value === null) return '<null>';
    if (value === undefined) return '<undefined>';
    if (typeof value !== 'object') return String(value);

    const seen = new WeakSet();
    try {
        return JSON.stringify(value, (key, field) => {
            if (SENSITIVE_KEY.test(key)) return '[REDACTED]';
            if (typeof field === 'bigint') return String(field);
            if (field === null || typeof field !== 'object') return field;
            if (seen.has(field)) return '[Circular]';
            seen.add(field);
            // Database errors can include SQL, connection details and user input.
            if (field instanceof Error) {
                return {
                    name: field.name,
                    code: field.code,
                    statusCode: field.statusCode,
                    frames: field.stack?.split('\n').filter(line => /^\s+at /.test(line)),
                };
            }
            return field;
        });
    } catch {
        return '[Non-serializable object]';
    }
}

function createFileTransport(directory, level) {
    const transport = new DailyRotateFile({
        dirname: path.join(LOG_DIRECTORY, directory),
        filename: directory + '-%DATE%.log',
        level,
        datePattern: 'YYYY-MM-DD',
        maxSize: '5m',
        maxFiles: '30d',
    });
    transport.on('error', error => console.error('Unable to write application log', error.code));
    return transport;
}

const applicationLogger = winston.createLogger({
    level: LOG_LEVEL,
    format: winston.format.combine(
        winston.format(info => {
            if (info.exception) {
                // Winston adds raw process arguments and exception text by default.
                for (const key of Object.keys(info)) {
                    if (!['level', 'exception'].includes(key)) delete info[key];
                }
                info.message = 'Uncaught exception. Server is shutting down.';
            }
            return info;
        })(),
        winston.format.timestamp(),
        winston.format.json(),
    ),
    transports: [createFileTransport('log', LOG_LEVEL), createFileTransport('error', 'error')],
    exceptionHandlers: [createFileTransport('exception', 'error')],
});

function logEvent(level, ...args) {
    applicationLogger.log(level, args.map(formatLogArgument).join(' '));
}

const logger = {
    error: (...args) => logEvent('error', ...args),
    warn: (...args) => logEvent('warn', ...args),
    info: (...args) => logEvent('info', ...args),
    debug: (...args) => logEvent('debug', ...args),
    verbose: (...args) => logEvent('verbose', ...args),
    silly: (...args) => logEvent('silly', ...args),
};

export default logger;

