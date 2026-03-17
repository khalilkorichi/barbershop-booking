import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  shopName: {
    type: String,
    required: true,
    default: 'محل الحلاقة',
  },
  shopLogo: {
    type: String,
    default: '',
  },
  primaryColor: {
    type: String,
    default: '#F59E0B',
  },
  language: {
    type: String,
    enum: ['ar', 'fr'],
    default: 'ar',
  },
  darkMode: {
    type: Boolean,
    default: false,
  },
  weekStartsOn: {
    type: String,
    enum: ['sunday', 'monday'],
    default: 'sunday',
  },
  contactChannels: {
    whatsapp: {
      enabled: { type: Boolean, default: false },
      number: { type: String, default: '' },
      messageTemplate: {
        type: String,
        default: 'مرحباً، أريد تأكيد حجزي ليوم {date} الساعة {time} - {name}',
      },
    },
    facebook: {
      enabled: { type: Boolean, default: false },
      pageUrl: { type: String, default: '' },
      pageUsername: { type: String, default: '' },
    },
    phone: {
      enabled: { type: Boolean, default: false },
      number: { type: String, default: '' },
      label: { type: String, default: 'اتصل بنا للتأكيد' },
    },
  },
  showContactAfterBooking: {
    type: Boolean,
    default: true,
  },
  notifications: {
    notifyOnNewBooking: { type: Boolean, default: true },
    notifyOnCancellation: { type: Boolean, default: true },
    sendClientReminder: { type: Boolean, default: false },
    reminderHours: { type: Number, default: 24 },
    dailySummary: { type: Boolean, default: false },
  },
  autoBackup: {
    enabled: { type: Boolean, default: false },
    frequency: {
      type: String,
      enum: ['daily', 'weekly', 'monthly'],
      default: 'weekly',
    },
    keepLast: { type: Number, default: 5 },
  },
  stats: {
    totalClients: { type: Number, default: 0 },
    totalVisits: { type: Number, default: 0 },
    yearsExperience: { type: Number, default: 1 },
    avgWaitMinutes: { type: Number, default: 30 },
  },
}, { timestamps: true });

const Settings = mongoose.model('Settings', settingsSchema);
export default Settings;
