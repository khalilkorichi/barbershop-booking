import { DAYS_AR } from './constants';

export const formatDate = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('ar-SA', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatDateShort = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('ar-SA', {
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateISO = (date) => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getDayName = (date) => {
  const d = new Date(date);
  const dayIndex = d.getDay();
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  return days[dayIndex];
};

export const getDayNameAr = (date) => {
  return DAYS_AR[getDayName(date)];
};

export const getNext7Days = () => {
  const days = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    d.setHours(0, 0, 0, 0);
    days.push(d);
  }
  return days;
};

export const isToday = (date) => {
  const today = new Date();
  const d = new Date(date);
  return d.toDateString() === today.toDateString();
};

export const isPastTime = (date, timeSlot) => {
  const now = new Date();
  const slotDate = new Date(date);
  const [hours, minutes] = timeSlot.split(':').map(Number);
  slotDate.setHours(hours, minutes, 0, 0);
  return slotDate < now;
};
