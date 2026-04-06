import { Router } from 'express';
import { MassIntentionController } from '../controllers/massIntentionController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Apply authentication middleware to all routes
router.use(authenticateToken);

// Get all mass intentions
router.get('/', MassIntentionController.getAllIntentions);

// Get a specific mass intention
router.get('/:id', MassIntentionController.getIntention);

// Update mass intention status
router.patch('/:id/status', MassIntentionController.updateStatus);

// Update mass intention date
router.patch('/:id/date', MassIntentionController.updateDate);

export default router;
