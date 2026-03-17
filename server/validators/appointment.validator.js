import { z } from 'zod';

export const createAppointmentSchema = z.object({
  clientFirstName: z.string().min(2, 'First name must be at least 2 characters').trim(),
  clientLastName: z.string().min(2, 'Last name must be at least 2 characters').trim(),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), 'Invalid date'),
  timeSlot: z.string().regex(/^\d{2}:\d{2}$/, 'Time slot must be in HH:MM format'),
  serviceId: z.string().optional(),
});

export const updateStatusSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'cancelled', 'done']),
});
