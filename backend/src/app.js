import express from 'express';
import cors from 'cors';
import config from './config/env.js';
import healthRouter from './routes/route.health.js';
import requestRouter from './routes/route.request.js';
import { requestLogger } from './middlewares/middleware.requestLogger.js';
import { ApiError } from './utils/ApiError.js';
import { ApiResponse } from './utils/ApiResponse.js';
import logger from './utils/logger.js';

const app = express();
app.disable('x-powered-by');
app.use(requestLogger);
app.use(cors({ origin: config.CORS_ORIGIN }));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const v1 = express.Router();
v1.use(healthRouter);
v1.use('/requests', requestRouter);
app.use('/api/v1', v1);

app.use((req, res, next) => {
    next(new ApiError(404, 'Route not found'));
});

app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);

    const { traceId } = res.locals;
    const status = error.statusCode;
    const isClientError = Number.isInteger(status) && status >= 400 && status < 500;
    if (!isClientError) {
        logger.error('Request failed.', {
            traceId, method: req.method, name: error.name, code: error.original?.code || error.code,
        });
        return res.status(500).json(new ApiResponse(500, null, 'Internal server error'));
    }

    const message = error instanceof ApiError ? error.message : 'Invalid request';
    const errors = error instanceof ApiError ? error.errors : [];
    logger.warn('Request rejected.', { traceId, status, message, errors, type: error.type });
    const response = new ApiResponse(status, null, message);
    if (errors.length) response.errors = errors;
    res.status(status).json(response);
});

export default app;
