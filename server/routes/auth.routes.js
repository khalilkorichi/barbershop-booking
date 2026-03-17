import { Router } from 'express';
import { login, logout, getMe, changePassword, changeUsername } from '../controllers/auth.controller.js';
import authMiddleware from '../middleware/authMiddleware.js';
import validateRequest from '../middleware/validateRequest.js';
import { loginSchema, changePasswordSchema, changeUsernameSchema } from '../validators/auth.validator.js';
import { loginLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/login', loginLimiter, validateRequest(loginSchema), login);
router.post('/logout', logout);
router.get('/me', authMiddleware, getMe);
router.put('/change-password', authMiddleware, validateRequest(changePasswordSchema), changePassword);
router.put('/change-username', authMiddleware, validateRequest(changeUsernameSchema), changeUsername);

export default router;
