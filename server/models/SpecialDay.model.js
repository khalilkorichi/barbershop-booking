import mongoose from 'mongoose';

const specialDaySchema = new mongoose.Schema({
  date: {
    type: Date,
    required: [true, 'Date is required'],
  },
  type: {
    type: String,
    enum: ['holiday', 'special_hours', 'extra_day'],
    required: true,
  },
  label: {
    type: String,
    default: '',
  },
  isOpen: {
    type: Boolean,
    default: false,
  },
  openTime: {
    type: String,
    default: '09:00',
  },
  closeTime: {
    type: String,
    default: '18:00',
  },
  note: {
    type: String,
    default: '',
  },
}, { timestamps: true });

specialDaySchema.index({ date: 1 });

const SpecialDay = mongoose.model('SpecialDay', specialDaySchema);
export default SpecialDay;
