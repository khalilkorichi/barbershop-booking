export const API_URL = '/api';

export const BUSY_LEVELS = {
  low: { label: 'عادية', emoji: '🟢', color: '#22C55E', min: 0, max: 40 },
  medium: { label: 'متوسطة', emoji: '🟡', color: '#EAB308', min: 41, max: 70 },
  high: { label: 'زحمة شديدة', emoji: '🔴', color: '#EF4444', min: 71, max: 100 },
};

export const APPOINTMENT_STATUS = {
  pending: { label: 'قيد الانتظار', color: '#EAB308' },
  confirmed: { label: 'مؤكد', color: '#22C55E' },
  cancelled: { label: 'ملغي', color: '#EF4444' },
  done: { label: 'مكتمل', color: '#3B82F6' },
};

export const CLIENT_CATEGORIES = {
  new: { label: 'جديد', color: '#3B82F6' },
  regular: { label: 'منتظم', color: '#22C55E' },
  vip: { label: 'VIP', color: '#F59E0B' },
};

export const DAYS_AR = {
  sunday: 'الأحد',
  monday: 'الاثنين',
  tuesday: 'الثلاثاء',
  wednesday: 'الأربعاء',
  thursday: 'الخميس',
  friday: 'الجمعة',
  saturday: 'السبت',
};

export const SLOT_DURATIONS = [15, 20, 30, 45, 60];
