import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

// Middleware
import errorHandler from './middleware/error.js';

// Route Modules
import authRouter from './modules/auth/auth.js';
import userRouter from './modules/user/user.js';
import recommendationRouter from './modules/recommendation/recommendation.js';
import entertainmentRouter from './modules/entertainment/entertainment.js';
import learningRouter from './modules/learning/learning.js';
import shoppingRouter from './modules/shopping/shopping.js';
import privacyRouter from './modules/privacy/privacy.js';
import analyticsRouter from './modules/analytics/analytics.js';
import notificationRouter from './modules/notification/notification.js';
import federatedRouter from './modules/federated/federated.js';
import aiRouter from './modules/ai/ai.js';

const app = express();

// Standard middleware setup
app.use(cors({
  origin: '*',
  exposedHeaders: ['x-session-id', 'X-Privacy-Budget-Remaining', 'X-Privacy-Budget-Limit', 'X-Privacy-Budget-Alert']
}));
app.use(morgan('dev'));
app.use(express.json());

// Mounting modular routes
app.use('/api/auth', authRouter);
app.use('/api/users', userRouter);
app.use('/api/recommendations', recommendationRouter);
app.use('/api/entertainment', entertainmentRouter);
app.use('/api/learning', learningRouter);
app.use('/api/shopping', shoppingRouter);
app.use('/api/privacy', privacyRouter);
app.use('/api/analytics', analyticsRouter);
app.use('/api/notifications', notificationRouter);
app.use('/api/federated', federatedRouter);
app.use('/api/ai', aiRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'personal-ai-backend' });
});

// Fallback 404 Route
app.use((req, res, next) => {
  res.status(404).json({ error: 'Endpoint resource not found' });
});

// Global error handler
app.use(errorHandler);

export default app;
