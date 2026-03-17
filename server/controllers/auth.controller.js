import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.model.js';
import config from '../config/env.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });
};

// @desc    Login admin
// @route   POST /api/auth/login
export const login = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  const admin = await Admin.findOne({ username });
  if (!admin) {
    return ApiResponse.error(res, 'Invalid credentials', 401);
  }

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) {
    return ApiResponse.error(res, 'Invalid credentials', 401);
  }

  // Record login
  const ipAddress = req.ip || req.connection.remoteAddress;
  const device = req.headers['user-agent'] || 'Unknown';
  admin.addLoginEntry(ipAddress, device);
  await admin.save();

  const token = generateToken(admin._id);

  // Set httpOnly cookie
  res.cookie('token', token, {
    httpOnly: true,
    secure: config.nodeEnv === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  return ApiResponse.success(res, {
    token,
    admin: {
      id: admin._id,
      username: admin.username,
      lastLogin: admin.lastLogin,
    },
  }, 'Login successful');
});

// @desc    Logout admin
// @route   POST /api/auth/logout
export const logout = asyncHandler(async (req, res) => {
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
  });
  return ApiResponse.success(res, null, 'Logged out successfully');
});

// @desc    Get current admin
// @route   GET /api/auth/me
export const getMe = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.admin._id).select('-password');
  return ApiResponse.success(res, admin);
});

// @desc    Change password
// @route   PUT /api/auth/change-password
export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const admin = await Admin.findById(req.admin._id);

  const isMatch = await admin.comparePassword(currentPassword);
  if (!isMatch) {
    return ApiResponse.error(res, 'Current password is incorrect', 400);
  }

  admin.password = newPassword;
  await admin.save();

  return ApiResponse.success(res, null, 'Password changed successfully');
});

// @desc    Change username
// @route   PUT /api/auth/change-username
export const changeUsername = asyncHandler(async (req, res) => {
  const { newUsername, password } = req.body;
  const admin = await Admin.findById(req.admin._id);

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) {
    return ApiResponse.error(res, 'Password is incorrect', 400);
  }

  const exists = await Admin.findOne({ username: newUsername });
  if (exists) {
    return ApiResponse.error(res, 'Username already taken', 400);
  }

  admin.username = newUsername;
  await admin.save();

  return ApiResponse.success(res, { username: newUsername }, 'Username changed successfully');
});
