import { Router } from 'express';
import {
  createAppointment, getAppointments, getAppointment,
  updateAppointmentStatus, deleteAppointment, getDayAppointments,
} from '../controllers/appointment.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';
import validateRequest from '../middleware/validateRequest.js';
import { createAppointmentSchema, updateStatusSchema } from '../validators/appointment.validator.js';

const router = Router();

router.post('/', validateRequest(createAppointmentSchema), createAppointment);
router.get('/', authMiddleware, getAppointments);
router.get('/day/:date', getDayAppointments);
router.get('/:id', authMiddleware, getAppointment);
router.patch('/:id/status', authMiddleware, validateRequest(updateStatusSchema), updateAppointmentStatus);
router.delete('/:id', authMiddleware, deleteAppointment);

export default router;
