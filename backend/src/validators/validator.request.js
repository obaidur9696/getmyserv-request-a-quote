import { ApiError } from '../utils/ApiError.js';
import logger from '../utils/logger.js';

const textLimits = { title: 150, category: 100, city: 100 };
const MAX_UNSIGNED_INT = 4294967295;

export function validateRequestId(req, res, next) {
    const { id } = req.params;
    if (!/^[1-9]\d{0,9}$/.test(id) || Number(id) > MAX_UNSIGNED_INT) {
        throw new ApiError(400, 'Request ID must be a positive integer between 1 and 4294967295.');
    }
    res.locals.requestId = Number(id);
    next();
}

export function validateListRequests(req, res, next) {
    const { category } = req.query;
    if (category === undefined) return next();

    const value = typeof category === 'string' ? category.trim() : '';
    if (!value || Array.from(value).length > textLimits.category) {
        throw new ApiError(400, 'Provide one category between 1 and 100 characters.');
    }
    res.locals.category = value;
    next();
}

export function validateCreateRequest(req, res, next) {
    const input = req.body;
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
        throw new ApiError(400, 'Provide a request object with title, category, budget and city.');
    }

    const fields = {};
    const errors = [];
    for (const [field, limit] of Object.entries(textLimits)) {
        const value = typeof input[field] === 'string' ? input[field].trim() : '';
        if (!value || Array.from(value).length > limit) {
            errors.push({ field, message: `Enter text between 1 and ${limit} characters.` });
        } else {
            fields[field] = value;
        }
    }

    const budget = typeof input.budget === 'number' ? String(input.budget) : input.budget;
    if (typeof budget !== 'string' || !/^\d{1,10}(\.\d{1,2})?$/.test(budget) || Number(budget) <= 0) {
        errors.push({ field: 'budget', message: 'Enter a positive AED amount up to 9999999999.99 with at most two decimal places.' });
    } else {
        const [whole, fraction = ''] = budget.split('.');
        fields.budget = `${Number(whole)}.${fraction.padEnd(2, '0')}`;
    }

    // Log only recognized, valid fields. Never forward the raw client payload.
    logger.debug('Create request input.', { traceId: res.locals.traceId, fields });
    if (errors.length) throw new ApiError(400, 'Invalid request fields', errors);

    res.locals.requestInput = fields;
    next();
}
