import mongoose from 'mongoose';

const dayScheduleSchema = new mongoose.Schema({
  isOpen: { type: Boolean, default: false },
  openTime: { type: String, default: '09:00' },
  closeTime: { type: String, default: '18:00' },
}, { _id: false });

const weeklyScheduleSchema = new mongoose.Schema({
  weeklyHours: {
    sunday: { type: dayScheduleSchema, default: () => ({ isOpen: false, openTime: '09:00', closeTime: '18:00' }) },
    monday: { type: dayScheduleSchema, default: () => ({ isOpen: true, openTime: '09:00', closeTime: '18:00' }) },
    tuesday: { type: dayScheduleSchema, default: () => ({ isOpen: true, openTime: '09:00', closeTime: '18:00' }) },
    wednesday: { type: dayScheduleSchema, default: () => ({ isOpen: true, openTime: '09:00', closeTime: '18:00' }) },
    thursday: { type: dayScheduleSchema, default: () => ({ isOpen: true, openTime: '09:00', closeTime: '18:00' }) },
    friday: { type: dayScheduleSchema, default: () => ({ isOpen: false, openTime: '09:00', closeTime: '18:00' }) },
    saturday: { type: dayScheduleSchema, default: () => ({ isOpen: true, openTime: '09:00', closeTime: '18:00' }) },
  },
  slotDuration: {
    type: Number,
    default: 30,
  },
  maxBookingsPerSlot: {
    type: Number,
    default: 1,
  },
  breakTime: {
    enabled: { type: Boolean, default: false },
    startTime: { type: String, default: '12:00' },
    endTime: { type: String, default: '13:00' },
  },
}, { timestamps: true });

const WeeklySchedule = mongoose.model('WeeklySchedule', weeklyScheduleSchema);
export default WeeklySchedule;
