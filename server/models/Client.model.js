import mongoose from 'mongoose';

const clientSchema = new mongoose.Schema({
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
  visitCount: {
    type: Number,
    default: 1,
  },
  category: {
    type: String,
    enum: ['new', 'regular', 'vip'],
    default: 'new',
  },
  notes: {
    type: String,
    default: '',
  },
  appointments: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Appointment',
    },
  ],
}, { timestamps: true });

// Auto-categorize based on visit count
clientSchema.pre('save', function (next) {
  if (this.visitCount >= 10) {
    this.category = 'vip';
  } else if (this.visitCount >= 3) {
    this.category = 'regular';
  } else {
    this.category = 'new';
  }
  next();
});

// Index for name search
clientSchema.index({ firstName: 'text', lastName: 'text' });

const Client = mongoose.model('Client', clientSchema);
export default Client;
