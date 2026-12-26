import { Router } from 'express';
import { validateCreateRequest, validateListRequests, validateRequestId } from '../validators/validator.request.js';
import { createRequest, listRequests, getRequestById } from '../controllers/controller.request.js';

const router = Router();

router.post('/', validateCreateRequest, createRequest);
router.get('/', validateListRequests, listRequests);
router.get('/:id', validateRequestId, getRequestById);

export default router;
