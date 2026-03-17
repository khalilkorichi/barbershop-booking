import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  clientFirstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
  },
  clientLastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
  },
  date: {
    type: Date,
    required: [true, 'Date is required'],
  },
  timeSlot: {
    type: String,
    required: [true, 'Time slot is required'],
  },
  serviceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service',
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'done'],
    default: 'pending',
  },
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client',
  },
}, { timestamps: true });

// Index for efficient queries
appointmentSchema.index({ date: 1, timeSlot: 1 });
appointmentSchema.index({ status: 1 });
appointmentSchema.index({ clientId: 1 });

const Appointment = mongoose.model('Appointment', appointmentSchema);
export default Appointment;
