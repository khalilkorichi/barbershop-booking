import { Router } from 'express';
import {
  getFinanceRecords, createFinanceRecord,
  updateFinanceRecord, deleteFinanceRecord, getMonthlySummary,
} from '../controllers/finance.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

router.use(authMiddleware);
router.get('/', getFinanceRecords);
router.post('/', createFinanceRecord);
router.get('/summary/:month', getMonthlySummary);
router.put('/:id', updateFinanceRecord);
router.delete('/:id', deleteFinanceRecord);

export default router;
