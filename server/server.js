import express from 'express';
import { createServer } from 'http';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import config from './config/env.js';
import { initSocket } from './config/socket.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import errorHandler from './middleware/errorHandler.js';

// Route imports
import authRoutes from './routes/auth.routes.js';
import appointmentRoutes from './routes/appointment.routes.js';
import clientRoutes from './routes/client.routes.js';
import scheduleRoutes from './routes/schedule.routes.js';
import serviceRoutes from './routes/service.routes.js';
import settingsRoutes from './routes/settings.routes.js';
import financeRoutes from './routes/finance.routes.js';
import waitlistRoutes from './routes/waitlist.routes.js';
import backupRoutes from './routes/backup.routes.js';
import analyticsRoutes from './routes/analytics.routes.js';

const app = express();
const httpServer = createServer(app);

// Initialize Socket.io
initSocket(httpServer);

// Middleware
app.use(cors({
  origin: config.clientUrl,
  credentials: true,
}));
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));
app.use(morgan('dev'));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use('/api', apiLimiter);

// Static files for uploads
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/schedule', scheduleRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/finance', financeRoutes);
app.use('/api/waitlist', waitlistRoutes);
app.use('/api/backup', backupRoutes);
app.use('/api/analytics', analyticsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Server is running' });
});

// Error handler
app.use(errorHandler);

// Start server
const startServer = async () => {
  await connectDB();

  httpServer.listen(config.port, () => {
    console.log(`\n🚀 Server running on port ${config.port}`);
    console.log(`📡 API: http://localhost:${config.port}/api`);
    console.log(`🌐 Client: ${config.clientUrl}\n`);
  });
};

startServer();

export default app;
