import { Router } from 'express';
import { getClients, getClient, updateClient, deleteClient } from '../controllers/client.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

router.use(authMiddleware);
router.get('/', getClients);
router.get('/:id', getClient);
router.patch('/:id', updateClient);
router.delete('/:id', deleteClient);

export default router;
