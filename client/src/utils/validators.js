import { z } from 'zod';

export const bookingSchema = z.object({
  clientFirstName: z.string().min(2, 'الاسم مطلوب (حرفين على الأقل)').max(50),
  clientLastName: z.string().min(2, 'اللقب مطلوب (حرفين على الأقل)').max(50),
  date: z.string().min(1, 'يرجى اختيار التاريخ'),
  timeSlot: z.string().min(1, 'يرجى اختيار الساعة'),
  serviceId: z.string().min(1, 'يرجى اختيار الخدمة'),
});

export const loginSchema = z.object({
  username: z.string().min(1, 'اسم المستخدم مطلوب'),
  password: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'),
});

export const serviceSchema = z.object({
  name: z.string().min(2, 'اسم الخدمة مطلوب'),
  duration: z.number().min(5, 'المدة يجب أن تكون 5 دقائق على الأقل'),
  price: z.number().min(0, 'السعر يجب أن يكون 0 أو أكثر'),
  color: z.string().optional(),
  isActive: z.boolean().optional(),
});

export const financeSchema = z.object({
  date: z.string().min(1, 'التاريخ مطلوب'),
  type: z.enum(['income', 'expense']),
  category: z.string().min(1, 'التصنيف مطلوب'),
  amount: z.number().min(0, 'المبلغ مطلوب'),
  description: z.string().optional(),
});
