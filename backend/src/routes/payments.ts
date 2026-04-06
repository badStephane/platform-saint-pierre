import { Router } from 'express';
import { PaymentController } from '../controllers/paymentController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Webhook endpoint (no authentication needed)
router.post('/webhook', PaymentController.handleWebhook);

// Get payment status (public for checking payment status)
router.get('/:orderId/status', PaymentController.checkPaymentStatus);

export default router;
