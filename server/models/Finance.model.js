import mongoose from 'mongoose';

const financeSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: [true, 'Date is required'],
  },
  type: {
    type: String,
    enum: ['income', 'expense'],
    required: [true, 'Type is required'],
  },
  category: {
    type: String,
    default: '',
  },
  amount: {
    type: Number,
    required: [true, 'Amount is required'],
  },
  description: {
    type: String,
    default: '',
  },
  linkedAppointmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Appointment',
  },
}, { timestamps: true });

financeSchema.index({ date: 1 });
financeSchema.index({ type: 1 });

const Finance = mongoose.model('Finance', financeSchema);
export default Finance;
