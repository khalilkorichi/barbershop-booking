import { Router } from 'express';
import Appointment from '../models/Appointment.model.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();
router.use(authMiddleware);

// @desc    Overview analytics
// @route   GET /api/analytics/overview
router.get('/overview', asyncHandler(async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const endOfToday = new Date();
  endOfToday.setHours(23, 59, 59, 999);

  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  const [todayCount, weekCount, monthCount, totalCount, cancelledCount] = await Promise.all([
    Appointment.countDocuments({ date: { $gte: today, $lte: endOfToday }, status: { $ne: 'cancelled' } }),
    Appointment.countDocuments({ date: { $gte: startOfWeek }, status: { $ne: 'cancelled' } }),
    Appointment.countDocuments({ date: { $gte: startOfMonth }, status: { $ne: 'cancelled' } }),
    Appointment.countDocuments({ status: { $ne: 'cancelled' } }),
    Appointment.countDocuments({ status: 'cancelled' }),
  ]);

  return ApiResponse.success(res, {
    today: todayCount,
    thisWeek: weekCount,
    thisMonth: monthCount,
    total: totalCount,
    cancelled: cancelledCount,
    cancellationRate: totalCount > 0 
      ? Math.round((cancelledCount / (totalCount + cancelledCount)) * 100) 
      : 0,
  });
}));

// @desc    Busy hours analysis
// @route   GET /api/analytics/busy-hours
router.get('/busy-hours', asyncHandler(async (req, res) => {
  const appointments = await Appointment.find({ status: { $ne: 'cancelled' } });

  const hourCounts = {};
  appointments.forEach((apt) => {
    const hour = apt.timeSlot.split(':')[0];
    hourCounts[hour] = (hourCounts[hour] || 0) + 1;
  });

  const sortedHours = Object.entries(hourCounts)
    .map(([hour, count]) => ({ hour: `${hour}:00`, count }))
    .sort((a, b) => b.count - a.count);

  return ApiResponse.success(res, sortedHours);
}));

// @desc    Monthly bookings
// @route   GET /api/analytics/monthly-bookings
router.get('/monthly-bookings', asyncHandler(async (req, res) => {
  const year = parseInt(req.query.year) || new Date().getFullYear();

  const monthlyData = [];
  for (let m = 0; m < 12; m++) {
    const start = new Date(year, m, 1);
    const end = new Date(year, m + 1, 0, 23, 59, 59, 999);
    const count = await Appointment.countDocuments({
      date: { $gte: start, $lte: end },
      status: { $ne: 'cancelled' },
    });
    monthlyData.push({ month: m + 1, count });
  }

  return ApiResponse.success(res, monthlyData);
}));

// @desc    Busiest days of week
// @route   GET /api/analytics/busiest-days
router.get('/busiest-days', asyncHandler(async (req, res) => {
  const appointments = await Appointment.find({ status: { $ne: 'cancelled' } });
  const dayNames = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

  const dayCounts = {};
  appointments.forEach((apt) => {
    const day = new Date(apt.date).getDay();
    dayCounts[day] = (dayCounts[day] || 0) + 1;
  });

  const result = Object.entries(dayCounts)
    .map(([day, count]) => ({ day: dayNames[parseInt(day)], dayIndex: parseInt(day), count }))
    .sort((a, b) => b.count - a.count);

  return ApiResponse.success(res, result);
}));

export default router;
