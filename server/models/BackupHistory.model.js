import mongoose from 'mongoose';

const backupHistorySchema = new mongoose.Schema({
  filename: {
    type: String,
  },
  type: {
    type: String,
    enum: ['manual', 'auto', 'scheduled'],
  },
  size: {
    type: Number,
  },
  status: {
    type: String,
    enum: ['success', 'failed'],
  },
  collections: [{
    type: String,
  }],
}, { timestamps: true });

const BackupHistory = mongoose.model('BackupHistory', backupHistorySchema);
export default BackupHistory;
