import { BUSY_LEVELS } from './constants';

export const calculateBusyLevel = (bookedSlots, totalSlots) => {
  if (totalSlots === 0) return { level: 'low', percentage: 0, ...BUSY_LEVELS.low };
  const percentage = Math.round((bookedSlots / totalSlots) * 100);

  if (percentage <= 40) return { level: 'low', percentage, ...BUSY_LEVELS.low };
  if (percentage <= 70) return { level: 'medium', percentage, ...BUSY_LEVELS.medium };
  return { level: 'high', percentage, ...BUSY_LEVELS.high };
};

export const getBusyLevelInfo = (level) => {
  return BUSY_LEVELS[level] || BUSY_LEVELS.low;
};
