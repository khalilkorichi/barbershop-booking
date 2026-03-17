import mongoose from 'mongoose';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import BackupHistory from '../models/BackupHistory.model.js';

// @desc    Export all collections
// @route   GET /api/backup/export
export const exportAll = asyncHandler(async (req, res) => {
  const collections = await mongoose.connection.db.listCollections().toArray();
  const data = {};

  for (const col of collections) {
    const docs = await mongoose.connection.db.collection(col.name).find({}).toArray();
    data[col.name] = docs;
  }

  // Record in history
  const jsonStr = JSON.stringify(data);
  await BackupHistory.create({
    filename: `backup_all_${Date.now()}.json`,
    type: 'manual',
    size: Buffer.byteLength(jsonStr),
    status: 'success',
    collections: collections.map((c) => c.name),
  });

  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Disposition', `attachment; filename=backup_${Date.now()}.json`);
  return res.send(jsonStr);
});

// @desc    Export single collection
// @route   GET /api/backup/export/:collection
export const exportCollection = asyncHandler(async (req, res) => {
  const { collection } = req.params;
  const docs = await mongoose.connection.db.collection(collection).find({}).toArray();

  const data = { [collection]: docs };
  const jsonStr = JSON.stringify(data);

  await BackupHistory.create({
    filename: `backup_${collection}_${Date.now()}.json`,
    type: 'manual',
    size: Buffer.byteLength(jsonStr),
    status: 'success',
    collections: [collection],
  });

  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Disposition', `attachment; filename=backup_${collection}_${Date.now()}.json`);
  return res.send(jsonStr);
});

// @desc    Import data
// @route   POST /api/backup/import
export const importData = asyncHandler(async (req, res) => {
  if (!req.file) {
    return ApiResponse.error(res, 'No file uploaded', 400);
  }

  const mode = req.body.mode || 'merge'; // 'merge' or 'replace'
  let data;

  try {
    data = JSON.parse(req.file.buffer.toString());
  } catch (e) {
    return ApiResponse.error(res, 'Invalid JSON file', 400);
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    for (const [collectionName, docs] of Object.entries(data)) {
      if (!Array.isArray(docs)) continue;

      const collection = mongoose.connection.db.collection(collectionName);

      if (mode === 'replace') {
        await collection.deleteMany({}, { session });
      }

      if (docs.length > 0) {
        // Remove _id conflicts in merge mode
        const cleanDocs = docs.map((doc) => {
          const { _id, ...rest } = doc;
          if (mode === 'replace') {
            return doc; // Keep original _id
          }
          return rest; // Let MongoDB generate new _id
        });

        await collection.insertMany(cleanDocs, { session, ordered: false }).catch(() => {});
      }
    }

    await session.commitTransaction();

    await BackupHistory.create({
      filename: req.file.originalname,
      type: 'manual',
      size: req.file.size,
      status: 'success',
      collections: Object.keys(data),
    });

    return ApiResponse.success(res, null, `Data imported successfully (${mode} mode)`);
  } catch (error) {
    await session.abortTransaction();
    return ApiResponse.error(res, 'Import failed: ' + error.message, 500);
  } finally {
    session.endSession();
  }
});

// @desc    Get backup history
// @route   GET /api/backup/history
export const getBackupHistory = asyncHandler(async (req, res) => {
  const history = await BackupHistory.find().sort({ createdAt: -1 }).limit(20);
  return ApiResponse.success(res, history);
});
