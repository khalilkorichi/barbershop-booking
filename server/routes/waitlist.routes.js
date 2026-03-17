import { Router } from 'express';
import { getWaitlist, addToWaitlist, notifyWaitlistEntry, deleteWaitlistEntry } from '../controllers/waitlist.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', authMiddleware, getWaitlist);
router.post('/', addToWaitlist);
router.patch('/:id/notify', authMiddleware, notifyWaitlistEntry);
router.delete('/:id', authMiddleware, deleteWaitlistEntry);

export default router;
