import { Router } from 'express';
import {
  getPublicSettings, getAdminSettings, updateSettings,
  updateContactChannels, updateNotifications, updateAppearance,
} from '../controllers/settings.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

router.get('/public', getPublicSettings);
router.get('/admin', authMiddleware, getAdminSettings);
router.put('/', authMiddleware, updateSettings);
router.patch('/contact-channels', authMiddleware, updateContactChannels);
router.patch('/notifications', authMiddleware, updateNotifications);
router.patch('/appearance', authMiddleware, updateAppearance);

export default router;
