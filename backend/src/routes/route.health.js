import { Router } from 'express';

const router = Router();

router.get('/health', (req, res) => {
    res.set('Cache-Control', 'no-store');
    res.json({ success: true, message: 'GMS API is running' });
});

export default router;
