import { Request, Response } from 'express';
import { PaymentModel } from '../models/Payment';
import { MassIntentionModel } from '../models/MassIntention';
import { getPaymentStatus } from '../services/nabooPayService';

export class PaymentController {
  static async handleWebhook(req: Request, res: Response) {
    // TODO: Implement NabooPay webhook handling
    // For now, return success response
    res.json({ received: true });
  }

  static async checkPaymentStatus(req: Request, res: Response) {
    try {
      const { orderId } = req.params;
      const orderIdStr = Array.isArray(orderId) ? orderId[0] : orderId;
      
      // Check payment status with NabooPay
      const nabooPayStatus = await getPaymentStatus(orderIdStr);
      
      // Find payment by NabooPay order ID
      const payment = await PaymentModel.findByNabooPayOrderId(orderIdStr);
      
      if (!payment) {
        return res.status(404).json({ error: 'Payment not found' });
      }

      // Update payment status based on NabooPay response
      if (nabooPayStatus.status === 'success' && payment.status !== 'succeeded') {
        await PaymentModel.updateStatus(payment.id, 'succeeded');
        await MassIntentionModel.updateStatus(payment.massIntentionId, 'paid');
      } else if (nabooPayStatus.status === 'failed' && payment.status !== 'failed') {
        await PaymentModel.updateStatus(payment.id, 'failed');
      }

      res.json({
        status: payment.status,
        nabooPayStatus: nabooPayStatus.status,
        amount: payment.amount
      });
    } catch (error) {
      console.error('Error checking payment status:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}
