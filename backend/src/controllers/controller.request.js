import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import * as requestService from '../services/service.request.js';
import logger from '../utils/logger.js';

export const getRequestById = asyncHandler(async (req, res) => {
    const { traceId, requestId } = res.locals;
    logger.debug('Fetching request details.', { traceId, requestId });
    const request = await requestService.getRequestById(requestId);
    logger.debug('Request details retrieved.', { traceId, requestId, quoteCount: request.quoteCount });
    res.json(new ApiResponse(200, request, 'Request details retrieved successfully'));
});

export const listRequests = asyncHandler(async (req, res) => {
    const { traceId, category } = res.locals;
    logger.debug('Listing quote requests.', { traceId, category });
    const requests = await requestService.listRequests(category);
    logger.debug('Quote requests retrieved.', { traceId, count: requests.length });
    res.json(new ApiResponse(200, requests, 'Requests retrieved successfully'));
});

export const createRequest = asyncHandler(async (req, res) => {
    const request = await requestService.createRequest(res.locals.requestInput);
    logger.info('Quote request created.', { traceId: res.locals.traceId, requestId: request.id });
    res.status(201).json(new ApiResponse(201, request, 'Request created successfully'));
});
