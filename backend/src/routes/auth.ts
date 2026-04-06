import { Router } from 'express';
import { AuthController } from '../controllers/authController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Login route (public)
router.post('/login', AuthController.login);

// Get profile (protected)
router.get('/profile', authenticateToken, AuthController.getProfile);

export default router;
