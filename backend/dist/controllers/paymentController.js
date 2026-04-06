"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentController = void 0;
const Payment_1 = require("../models/Payment");
const MassIntention_1 = require("../models/MassIntention");
const nabooPayService_1 = require("../services/nabooPayService");
class PaymentController {
    static async handleWebhook(req, res) {
        // TODO: Implement NabooPay webhook handling
        // For now, return success response
        res.json({ received: true });
    }
    static async checkPaymentStatus(req, res) {
        try {
            const { orderId } = req.params;
            const orderIdStr = Array.isArray(orderId) ? orderId[0] : orderId;
            // Check payment status with NabooPay
            const nabooPayStatus = await (0, nabooPayService_1.getPaymentStatus)(orderIdStr);
            // Find payment by NabooPay order ID
            const payment = await Payment_1.PaymentModel.findByNabooPayOrderId(orderIdStr);
            if (!payment) {
                return res.status(404).json({ error: 'Payment not found' });
            }
            // Update payment status based on NabooPay response
            if (nabooPayStatus.status === 'success' && payment.status !== 'succeeded') {
                await Payment_1.PaymentModel.updateStatus(payment.id, 'succeeded');
                await MassIntention_1.MassIntentionModel.updateStatus(payment.massIntentionId, 'paid');
            }
            else if (nabooPayStatus.status === 'failed' && payment.status !== 'failed') {
                await Payment_1.PaymentModel.updateStatus(payment.id, 'failed');
            }
            res.json({
                status: payment.status,
                nabooPayStatus: nabooPayStatus.status,
                amount: payment.amount
            });
        }
        catch (error) {
            console.error('Error checking payment status:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
}
exports.PaymentController = PaymentController;
