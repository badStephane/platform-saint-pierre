import { Router } from 'express';
import massIntentionRoutes from './massIntentions';
import paymentRoutes from './payments';
import authRoutes from './auth';
import { MassIntentionController } from '../controllers/massIntentionController';

const router = Router();

// Public routes
router.use('/auth', authRoutes);
router.use('/payments', paymentRoutes);
router.post('/mass-intentions', MassIntentionController.createIntention);

// Protected routes
router.use('/mass-intentions', massIntentionRoutes);

export default router;
