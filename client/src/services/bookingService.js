import api from './api';

export const bookingService = {
  getAvailability: (date) => api.get(`/schedule/availability/${date}`),
  getWeeklySchedule: () => api.get('/schedule/weekly'),
  getSpecialDays: () => api.get('/schedule/special-days'),
  getServices: () => api.get('/services'),
  createAppointment: (data) => api.post('/appointments', data),
  getDayAppointments: (date) => api.get(`/appointments/day/${date}`),
};

export default bookingService;
