import { Router } from 'express';
import multer from 'multer';
import { exportAll, exportCollection, importData, getBackupHistory } from '../controllers/backup.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';

const upload = multer({ storage: multer.memoryStorage() });
const router = Router();

router.use(authMiddleware);
router.get('/export', exportAll);
router.get('/export/:collection', exportCollection);
router.post('/import', upload.single('file'), importData);
router.get('/history', getBackupHistory);

export default router;
