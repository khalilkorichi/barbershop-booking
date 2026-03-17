import mongoose from 'mongoose';

const waitlistSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
  },
  date: {
    type: Date,
    required: [true, 'Date is required'],
  },
  status: {
    type: String,
    enum: ['waiting', 'notified', 'booked', 'expired'],
    default: 'waiting',
  },
}, { timestamps: true });

waitlistSchema.index({ date: 1, status: 1 });

const Waitlist = mongoose.model('Waitlist', waitlistSchema);
export default Waitlist;
