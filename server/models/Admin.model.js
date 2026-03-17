import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const adminSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: 3,
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
  },
  lastLogin: {
    type: Date,
  },
  loginHistory: [
    {
      date: { type: Date, default: Date.now },
      ipAddress: String,
      device: String,
    },
  ],
}, { timestamps: true });

// Hash password before saving
adminSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
adminSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Keep only last 5 login history entries
adminSchema.methods.addLoginEntry = function (ipAddress, device) {
  this.loginHistory.unshift({ date: new Date(), ipAddress, device });
  if (this.loginHistory.length > 5) {
    this.loginHistory = this.loginHistory.slice(0, 5);
  }
  this.lastLogin = new Date();
};

const Admin = mongoose.model('Admin', adminSchema);
export default Admin;
