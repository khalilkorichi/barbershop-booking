import Appointment from '../models/Appointment.model.js';
import Client from '../models/Client.model.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import { getIO } from '../config/socket.js';

// @desc    Create appointment (public)
// @route   POST /api/appointments
export const createAppointment = asyncHandler(async (req, res) => {
  const { clientFirstName, clientLastName, date, timeSlot, serviceId } = req.body;

  // Check if slot is already taken
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  const existing = await Appointment.countDocuments({
    date: { $gte: startOfDay, $lte: endOfDay },
    timeSlot,
    status: { $nin: ['cancelled'] },
  });

  // Get max bookings per slot from schedule
  const WeeklySchedule = (await import('../models/WeeklySchedule.model.js')).default;
  const schedule = await WeeklySchedule.findOne();
  const maxPerSlot = schedule?.maxBookingsPerSlot || 1;

  if (existing >= maxPerSlot) {
    return ApiResponse.error(res, 'This time slot is fully booked', 400);
  }

  // Find or create client
  let client = await Client.findOne({
    firstName: clientFirstName,
    lastName: clientLastName,
  });

  if (client) {
    client.visitCount += 1;
  } else {
    client = new Client({
      firstName: clientFirstName,
      lastName: clientLastName,
    });
  }

  const appointment = await Appointment.create({
    clientFirstName,
    clientLastName,
    date: startOfDay,
    timeSlot,
    serviceId: serviceId || undefined,
    clientId: client._id,
  });

  client.appointments.push(appointment._id);
  await client.save();

  // Populate service info
  const populated = await Appointment.findById(appointment._id).populate('serviceId');

  // Emit socket event
  try {
    const io = getIO();
    io.to('dashboard').emit('appointment:new', populated);
    io.to('booking-page').emit('slots:updated', { date, timeSlot });
  } catch (e) { /* socket not initialized yet */ }

  return ApiResponse.created(res, populated, 'Appointment created successfully');
});

// @desc    Get all appointments (admin)
// @route   GET /api/appointments
export const getAppointments = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, search = '', sort = '-date', status } = req.query;

  const query = {};

  if (search) {
    query.$or = [
      { clientFirstName: { $regex: search, $options: 'i' } },
      { clientLastName: { $regex: search, $options: 'i' } },
    ];
  }

  if (status) {
    query.status = status;
  }

  const total = await Appointment.countDocuments(query);
  const appointments = await Appointment.find(query)
    .populate('serviceId')
    .sort(sort)
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  return ApiResponse.paginated(res, appointments, {
    total,
    page: parseInt(page),
    pages: Math.ceil(total / limit),
    limit: parseInt(limit),
  });
});

// @desc    Get single appointment
// @route   GET /api/appointments/:id
export const getAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id).populate('serviceId');
  if (!appointment) {
    return ApiResponse.error(res, 'Appointment not found', 404);
  }
  return ApiResponse.success(res, appointment);
});

// @desc    Update appointment status
// @route   PATCH /api/appointments/:id/status
export const updateAppointmentStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const appointment = await Appointment.findById(req.params.id);
  
  if (!appointment) {
    return ApiResponse.error(res, 'Appointment not found', 404);
  }

  appointment.status = status;
  await appointment.save();

  const populated = await Appointment.findById(appointment._id).populate('serviceId');

  try {
    const io = getIO();
    if (status === 'cancelled') {
      io.to('dashboard').emit('appointment:cancelled', populated);
      io.to('booking-page').emit('slots:updated', {
        date: appointment.date,
        timeSlot: appointment.timeSlot,
      });
    } else {
      io.to('dashboard').emit('appointment:updated', populated);
    }
  } catch (e) { /* socket not initialized */ }

  return ApiResponse.success(res, populated, 'Status updated');
});

// @desc    Delete appointment
// @route   DELETE /api/appointments/:id
export const deleteAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findByIdAndDelete(req.params.id);
  if (!appointment) {
    return ApiResponse.error(res, 'Appointment not found', 404);
  }

  // Remove from client's appointments
  await Client.updateOne(
    { _id: appointment.clientId },
    { $pull: { appointments: appointment._id } }
  );

  return ApiResponse.success(res, null, 'Appointment deleted');
});

// @desc    Get day appointments
// @route   GET /api/appointments/day/:date
export const getDayAppointments = asyncHandler(async (req, res) => {
  const date = new Date(req.params.date);
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  const appointments = await Appointment.find({
    date: { $gte: startOfDay, $lte: endOfDay },
    status: { $nin: ['cancelled'] },
  }).populate('serviceId');

  return ApiResponse.success(res, appointments);
});
