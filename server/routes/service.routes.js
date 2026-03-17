import { Router } from 'express';
import { getServices, createService, updateService, deleteService } from '../controllers/service.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', getServices);
router.post('/', authMiddleware, createService);
router.put('/:id', authMiddleware, updateService);
router.delete('/:id', authMiddleware, deleteService);

export default router;
