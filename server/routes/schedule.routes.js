import { Router } from 'express';
import {
  getWeeklySchedule, updateWeeklySchedule,
  getAvailability, getSpecialDays,
  createSpecialDay, deleteSpecialDay,
} from '../controllers/schedule.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';
import validateRequest from '../middleware/validateRequest.js';
import { updateWeeklyScheduleSchema, createSpecialDaySchema } from '../validators/schedule.validator.js';

const router = Router();

router.get('/weekly', getWeeklySchedule);
router.put('/weekly', authMiddleware, validateRequest(updateWeeklyScheduleSchema), updateWeeklySchedule);
router.get('/availability/:date', getAvailability);
router.get('/special-days', getSpecialDays);
router.post('/special-days', authMiddleware, validateRequest(createSpecialDaySchema), createSpecialDay);
router.delete('/special-days/:id', authMiddleware, deleteSpecialDay);

export default router;
