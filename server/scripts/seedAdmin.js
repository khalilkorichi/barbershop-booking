import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from '../models/Admin.model.js';
import Settings from '../models/Settings.model.js';
import WeeklySchedule from '../models/WeeklySchedule.model.js';
import Service from '../models/Service.model.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/barbershop';

const seedAdmin = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Seed Admin
    const existingAdmin = await Admin.findOne({ username: 'admin' });
    if (!existingAdmin) {
      await Admin.create({
        username: 'admin',
        password: 'Admin123',
      });
      console.log('✅ Admin created (username: admin, password: Admin123)');
    } else {
      console.log('ℹ️  Admin already exists');
    }

    // Seed Settings
    const existingSettings = await Settings.findOne();
    if (!existingSettings) {
      await Settings.create({
        shopName: 'محل الحلاقة',
        primaryColor: '#F59E0B',
        language: 'ar',
        stats: {
          totalClients: 500,
          totalVisits: 2000,
          yearsExperience: 5,
          avgWaitMinutes: 15,
        },
      });
      console.log('✅ Default settings created');
    } else {
      console.log('ℹ️  Settings already exist');
    }

    // Seed Weekly Schedule
    const existingSchedule = await WeeklySchedule.findOne();
    if (!existingSchedule) {
      await WeeklySchedule.create({});
      console.log('✅ Default weekly schedule created');
    } else {
      console.log('ℹ️  Weekly schedule already exists');
    }

    // Seed Services
    const existingServices = await Service.countDocuments();
    if (existingServices === 0) {
      await Service.insertMany([
        { name: 'قص شعر', duration: 30, price: 500, color: '#F59E0B' },
        { name: 'حلاقة ذقن', duration: 20, price: 300, color: '#3B82F6' },
        { name: 'قص + حلاقة', duration: 45, price: 700, color: '#10B981' },
        { name: 'تصفيف شعر', duration: 25, price: 400, color: '#8B5CF6' },
      ]);
      console.log('✅ Default services created');
    } else {
      console.log('ℹ️  Services already exist');
    }

    console.log('\n🎉 Seed completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedAdmin();
