import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import Admin from '../models/Admin.model.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/barbershop';

const updateAdminPassword = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const admin = await Admin.findOne({ username: 'admin' });
    if (admin) {
      admin.password = 'Admin123';
      await admin.save();
      console.log('✅ Admin password updated to Admin123 for username: admin');
    } else {
      console.log('❌ Admin not found! Seeding now...');
      await Admin.create({
        username: 'admin',
        password: 'Admin123',
      });
      console.log('✅ Admin created (username: admin, password: Admin123)');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Update error:', error.message);
    process.exit(1);
  }
};

updateAdminPassword();
