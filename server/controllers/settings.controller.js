import Settings from '../models/Settings.model.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

// @desc    Get public settings (no sensitive data)
// @route   GET /api/settings/public
export const getPublicSettings = asyncHandler(async (req, res) => {
  let settings = await Settings.findOne();
  if (!settings) settings = await Settings.create({});

  const publicSettings = {
    shopName: settings.shopName,
    shopLogo: settings.shopLogo,
    primaryColor: settings.primaryColor,
    language: settings.language,
    darkMode: settings.darkMode,
    contactChannels: settings.contactChannels,
    showContactAfterBooking: settings.showContactAfterBooking,
    stats: settings.stats,
  };

  return ApiResponse.success(res, publicSettings);
});

// @desc    Get admin settings (all data)
// @route   GET /api/settings/admin
export const getAdminSettings = asyncHandler(async (req, res) => {
  let settings = await Settings.findOne();
  if (!settings) settings = await Settings.create({});
  return ApiResponse.success(res, settings);
});

// @desc    Update all settings
// @route   PUT /api/settings
export const updateSettings = asyncHandler(async (req, res) => {
  let settings = await Settings.findOne();
  if (!settings) settings = new Settings();

  Object.assign(settings, req.body);
  await settings.save();

  return ApiResponse.success(res, settings, 'Settings updated');
});

// @desc    Update contact channels
// @route   PATCH /api/settings/contact-channels
export const updateContactChannels = asyncHandler(async (req, res) => {
  let settings = await Settings.findOne();
  if (!settings) settings = new Settings();

  settings.contactChannels = { ...settings.contactChannels.toObject?.() || settings.contactChannels, ...req.body };
  settings.markModified('contactChannels');
  await settings.save();

  return ApiResponse.success(res, settings.contactChannels, 'Contact channels updated');
});

// @desc    Update notifications
// @route   PATCH /api/settings/notifications
export const updateNotifications = asyncHandler(async (req, res) => {
  let settings = await Settings.findOne();
  if (!settings) settings = new Settings();

  settings.notifications = { ...settings.notifications.toObject?.() || settings.notifications, ...req.body };
  settings.markModified('notifications');
  await settings.save();

  return ApiResponse.success(res, settings.notifications, 'Notifications updated');
});

// @desc    Update appearance
// @route   PATCH /api/settings/appearance
export const updateAppearance = asyncHandler(async (req, res) => {
  let settings = await Settings.findOne();
  if (!settings) settings = new Settings();

  const { primaryColor, darkMode, language, weekStartsOn } = req.body;
  if (primaryColor !== undefined) settings.primaryColor = primaryColor;
  if (darkMode !== undefined) settings.darkMode = darkMode;
  if (language !== undefined) settings.language = language;
  if (weekStartsOn !== undefined) settings.weekStartsOn = weekStartsOn;

  await settings.save();
  return ApiResponse.success(res, settings, 'Appearance updated');
});
