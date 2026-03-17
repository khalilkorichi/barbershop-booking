import { getIO } from '../config/socket.js';
import Appointment from '../models/Appointment.model.js';
import WeeklySchedule from '../models/WeeklySchedule.model.js';
import SpecialDay from '../models/SpecialDay.model.js';

/**
 * Calculate busy level for a given date
 * @param {Date} date
 * @returns {{ level: 'low'|'medium'|'high', percentage: number }}
 */
export const calculateBusyLevel = async (date) => {
  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const dayName = dayNames[date.getDay()];

  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  // Get schedule
  const schedule = await WeeklySchedule.findOne();
  if (!schedule) return { level: 'low', percentage: 0 };

  // Check special day
  const specialDay = await SpecialDay.findOne({
    date: { $gte: startOfDay, $lte: endOfDay },
  });

  let openTime, closeTime;
  if (specialDay) {
    if (!specialDay.isOpen) return { level: 'low', percentage: 0 };
    openTime = specialDay.openTime;
    closeTime = specialDay.closeTime;
  } else {
    const daySchedule = schedule.weeklyHours[dayName];
    if (!daySchedule?.isOpen) return { level: 'low', percentage: 0 };
    openTime = daySchedule.openTime;
    closeTime = daySchedule.closeTime;
  }

  // Calculate total slots
  const [openH, openM] = openTime.split(':').map(Number);
  const [closeH, closeM] = closeTime.split(':').map(Number);
  const totalMinutes = (closeH * 60 + closeM) - (openH * 60 + openM);
  const slotDuration = schedule.slotDuration || 30;
  const totalSlots = Math.floor(totalMinutes / slotDuration);

  // Count booked slots
  const bookedCount = await Appointment.countDocuments({
    date: { $gte: startOfDay, $lte: endOfDay },
    status: { $nin: ['cancelled'] },
  });

  const percentage = totalSlots > 0 ? Math.round((bookedCount / totalSlots) * 100) : 0;
  let level = 'low';
  if (percentage > 70) level = 'high';
  else if (percentage > 40) level = 'medium';

  return { level, percentage };
};

/**
 * Broadcast busy level update via Socket.io
 */
export const broadcastBusyLevel = async (date) => {
  try {
    const busyData = await calculateBusyLevel(date);
    const io = getIO();
    io.to('booking-page').emit('busy-level:update', busyData);
    io.to('dashboard').emit('busy-level:update', busyData);
  } catch (e) {
    // Socket not initialized
  }
};
