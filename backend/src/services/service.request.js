import { col, fn } from 'sequelize';
import { Request } from '../models/index.js';
import { mapRequest, mapListedRequest, mapRequestDetails } from '../mappers/mapper.request.js';
import { ApiError } from '../utils/ApiError.js';

export async function getRequestById(requestId) {
    const request = await Request.findByPk(requestId, {
        include: [{
            association: 'quotes',
            required: false,
            attributes: ['id', 'providerName', 'amount', 'message', 'createdAt'],
        }],
    });
    if (!request) throw new ApiError(404, 'Request not found');
    return mapRequestDetails(request);
}

export async function listRequests(category) {
    const requests = await Request.findAll({
        where: category === undefined ? {} : { category },
        // Count only matching quote IDs so requests without quotes return zero.
        attributes: { include: [[fn('COUNT', col('quotes.id')), 'quoteCount']] },
        include: [{ association: 'quotes', attributes: [], required: false }],
        group: ['Request.id'],
        // Break ties when multiple requests were created in the same second.
        order: [['createdAt', 'DESC'], ['id', 'DESC']],
        raw: true,
    });
    return requests.map(mapListedRequest);
}

export async function createRequest({ title, category, budget, city }) {
    // The model supplies the default currency (AED).
    const request = await Request.create({ title, category, budget, city });
    return mapRequest(request);
}
