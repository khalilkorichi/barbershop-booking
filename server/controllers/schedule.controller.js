import WeeklySchedule from '../models/WeeklySchedule.model.js';
import SpecialDay from '../models/SpecialDay.model.js';
import Appointment from '../models/Appointment.model.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

// @desc    Get weekly schedule (public)
// @route   GET /api/schedule/weekly
export const getWeeklySchedule = asyncHandler(async (req, res) => {
  let schedule = await WeeklySchedule.findOne();
  if (!schedule) {
    schedule = await WeeklySchedule.create({});
  }
  return ApiResponse.success(res, schedule);
});

// @desc    Update weekly schedule
// @route   PUT /api/schedule/weekly
export const updateWeeklySchedule = asyncHandler(async (req, res) => {
  let schedule = await WeeklySchedule.findOne();
  if (!schedule) {
    schedule = new WeeklySchedule();
  }

  const { weeklyHours, slotDuration, maxBookingsPerSlot, breakTime } = req.body;

  if (weeklyHours) schedule.weeklyHours = weeklyHours;
  if (slotDuration) schedule.slotDuration = slotDuration;
  if (maxBookingsPerSlot) schedule.maxBookingsPerSlot = maxBookingsPerSlot;
  if (breakTime) schedule.breakTime = breakTime;

  await schedule.save();
  return ApiResponse.success(res, schedule, 'Schedule updated');
});

// @desc    Get availability for a date (public)
// @route   GET /api/schedule/availability/:date
export const getAvailability = asyncHandler(async (req, res) => {
  const date = new Date(req.params.date);
  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const dayName = dayNames[date.getDay()];

  // Check special day first
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  const specialDay = await SpecialDay.findOne({
    date: { $gte: startOfDay, $lte: endOfDay },
  });

  let schedule = await WeeklySchedule.findOne();
  if (!schedule) schedule = await WeeklySchedule.create({});

  let isOpen, openTime, closeTime;

  if (specialDay) {
    if (specialDay.type === 'holiday' || !specialDay.isOpen) {
      return ApiResponse.success(res, { isOpen: false, slots: [], message: specialDay.label || 'Closed' });
    }
    isOpen = specialDay.isOpen;
    openTime = specialDay.openTime;
    closeTime = specialDay.closeTime;
  } else {
    const daySchedule = schedule.weeklyHours[dayName];
    if (!daySchedule || !daySchedule.isOpen) {
      return ApiResponse.success(res, { isOpen: false, slots: [], message: 'Closed' });
    }
    isOpen = true;
    openTime = daySchedule.openTime;
    closeTime = daySchedule.closeTime;
  }

  // Generate time slots
  const slots = [];
  const slotDuration = schedule.slotDuration || 30;
  const [openH, openM] = openTime.split(':').map(Number);
  const [closeH, closeM] = closeTime.split(':').map(Number);
  const [breakStartH, breakStartM] = (schedule.breakTime?.startTime || '12:00').split(':').map(Number);
  const [breakEndH, breakEndM] = (schedule.breakTime?.endTime || '13:00').split(':').map(Number);

  let currentMinutes = openH * 60 + openM;
  const closeMinutes = closeH * 60 + closeM;
  const breakStartMinutes = breakStartH * 60 + breakStartM;
  const breakEndMinutes = breakEndH * 60 + breakEndM;

  // Get existing appointments for this date
  const appointments = await Appointment.find({
    date: { $gte: startOfDay, $lte: endOfDay },
    status: { $nin: ['cancelled'] },
  });

  const bookedSlots = {};
  appointments.forEach((apt) => {
    bookedSlots[apt.timeSlot] = (bookedSlots[apt.timeSlot] || 0) + 1;
  });

  while (currentMinutes + slotDuration <= closeMinutes) {
    // Skip break time
    if (schedule.breakTime?.enabled) {
      if (currentMinutes >= breakStartMinutes && currentMinutes < breakEndMinutes) {
        currentMinutes = breakEndMinutes;
        continue;
      }
    }

    const hours = Math.floor(currentMinutes / 60).toString().padStart(2, '0');
    const mins = (currentMinutes % 60).toString().padStart(2, '0');
    const timeString = `${hours}:${mins}`;

    const booked = bookedSlots[timeString] || 0;
    const available = booked < (schedule.maxBookingsPerSlot || 1);

    slots.push({
      time: timeString,
      available,
      bookedCount: booked,
      maxBookings: schedule.maxBookingsPerSlot || 1,
    });

    currentMinutes += slotDuration;
  }

  const totalSlots = slots.length;
  const bookedCount = slots.filter((s) => !s.available).length;
  const busyPercentage = totalSlots > 0 ? Math.round((bookedCount / totalSlots) * 100) : 0;
  let busyLevel = 'low';
  if (busyPercentage > 70) busyLevel = 'high';
  else if (busyPercentage > 40) busyLevel = 'medium';

  return ApiResponse.success(res, {
    isOpen,
    slots,
    busyLevel,
    busyPercentage,
    totalSlots,
    bookedCount,
  });
});

// @desc    Get special days (public)
// @route   GET /api/schedule/special-days
export const getSpecialDays = asyncHandler(async (req, res) => {
  const specialDays = await SpecialDay.find().sort({ date: 1 });
  return ApiResponse.success(res, specialDays);
});

// @desc    Create special day
// @route   POST /api/schedule/special-days
export const createSpecialDay = asyncHandler(async (req, res) => {
  const specialDay = await SpecialDay.create(req.body);
  return ApiResponse.created(res, specialDay, 'Special day created');
});

// @desc    Delete special day
// @route   DELETE /api/schedule/special-days/:id
export const deleteSpecialDay = asyncHandler(async (req, res) => {
  const specialDay = await SpecialDay.findByIdAndDelete(req.params.id);
  if (!specialDay) {
    return ApiResponse.error(res, 'Special day not found', 404);
  }
  return ApiResponse.success(res, null, 'Special day deleted');
});
