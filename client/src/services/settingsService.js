import api from './api';

export const settingsService = {
  getPublic: () => api.get('/settings/public'),
  getAdmin: () => api.get('/settings/admin'),
  update: (data) => api.put('/settings', data),
  updateContactChannels: (data) => api.patch('/settings/contact-channels', data),
  updateWorkingHours: (data) => api.patch('/settings/working-hours', data),
  updateNotifications: (data) => api.patch('/settings/notifications', data),
  updateAppearance: (data) => api.patch('/settings/appearance', data),
};

export default settingsService;
