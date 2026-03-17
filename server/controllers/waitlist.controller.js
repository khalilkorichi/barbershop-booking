import Waitlist from '../models/Waitlist.model.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import { getIO } from '../config/socket.js';

// @desc    Get waitlist
// @route   GET /api/waitlist
export const getWaitlist = asyncHandler(async (req, res) => {
  const waitlist = await Waitlist.find().sort({ createdAt: 1 });
  return ApiResponse.success(res, waitlist);
});

// @desc    Add to waitlist (public)
// @route   POST /api/waitlist
export const addToWaitlist = asyncHandler(async (req, res) => {
  const entry = await Waitlist.create(req.body);
  return ApiResponse.created(res, entry, 'Added to waitlist');
});

// @desc    Notify waitlist entry
// @route   PATCH /api/waitlist/:id/notify
export const notifyWaitlistEntry = asyncHandler(async (req, res) => {
  const entry = await Waitlist.findById(req.params.id);
  if (!entry) return ApiResponse.error(res, 'Entry not found', 404);

  entry.status = 'notified';
  await entry.save();

  try {
    const io = getIO();
    io.to('dashboard').emit('waitlist:notified', entry);
  } catch (e) { /* socket not initialized */ }

  return ApiResponse.success(res, entry, 'Entry notified');
});

// @desc    Delete waitlist entry
// @route   DELETE /api/waitlist/:id
export const deleteWaitlistEntry = asyncHandler(async (req, res) => {
  const entry = await Waitlist.findByIdAndDelete(req.params.id);
  if (!entry) return ApiResponse.error(res, 'Entry not found', 404);
  return ApiResponse.success(res, null, 'Entry removed');
});
