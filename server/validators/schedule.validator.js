import { z } from 'zod';

const dayScheduleSchema = z.object({
  isOpen: z.boolean(),
  openTime: z.string().regex(/^\d{2}:\d{2}$/, 'Time must be in HH:MM format'),
  closeTime: z.string().regex(/^\d{2}:\d{2}$/, 'Time must be in HH:MM format'),
});

export const updateWeeklyScheduleSchema = z.object({
  weeklyHours: z.object({
    sunday: dayScheduleSchema,
    monday: dayScheduleSchema,
    tuesday: dayScheduleSchema,
    wednesday: dayScheduleSchema,
    thursday: dayScheduleSchema,
    friday: dayScheduleSchema,
    saturday: dayScheduleSchema,
  }),
  slotDuration: z.number().min(10).max(120).optional(),
  maxBookingsPerSlot: z.number().min(1).max(10).optional(),
  breakTime: z.object({
    enabled: z.boolean(),
    startTime: z.string().regex(/^\d{2}:\d{2}$/).optional(),
    endTime: z.string().regex(/^\d{2}:\d{2}$/).optional(),
  }).optional(),
});

export const createSpecialDaySchema = z.object({
  date: z.string().refine((val) => !isNaN(Date.parse(val)), 'Invalid date'),
  type: z.enum(['holiday', 'special_hours', 'extra_day']),
  label: z.string().optional(),
  isOpen: z.boolean().optional(),
  openTime: z.string().regex(/^\d{2}:\d{2}$/).optional(),
  closeTime: z.string().regex(/^\d{2}:\d{2}$/).optional(),
  note: z.string().optional(),
});
