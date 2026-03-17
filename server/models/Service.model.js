import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Service name is required'],
    trim: true,
  },
  duration: {
    type: Number,
    required: [true, 'Duration is required'],
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  color: {
    type: String,
    default: '#F59E0B',
  },
}, { timestamps: true });

const Service = mongoose.model('Service', serviceSchema);
export default Service;
