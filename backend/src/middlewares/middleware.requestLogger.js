import { randomUUID } from 'node:crypto';
import logger from '../utils/logger.js';

export function requestLogger(req, res, next) {
    const traceId = randomUUID();
    const started = performance.now();
    res.locals.traceId = traceId;
    res.set('X-Request-Id', traceId);

    const context = { traceId, method: req.method, path: req.path.slice(0, 200) };
    logger.debug('HTTP request received.', context);
    res.once('finish', () => {
        logger.info('HTTP request completed.', {
            ...context,
            statusCode: res.statusCode,
            durationMs: Math.round(performance.now() - started),
        });
    });
    next();
}
