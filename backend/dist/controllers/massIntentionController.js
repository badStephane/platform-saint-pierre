"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MassIntentionController = void 0;
const MassIntention_1 = require("../models/MassIntention");
const Payment_1 = require("../models/Payment");
const nabooPayService_1 = require("../services/nabooPayService");
class MassIntentionController {
    static async createIntention(req, res) {
        try {
            const data = req.body;
            // Create mass intention
            const intention = await MassIntention_1.MassIntentionModel.create(data);
            // Create payment record
            const payment = await Payment_1.PaymentModel.create({
                massIntentionId: intention.id,
                amount: 4000 // Montant fixe en FCFA
            });
            // Create NabooPay payment
            const nabooPayment = await (0, nabooPayService_1.createPayment)(4000, // Montant fixe en FCFA
            `Intention de messe pour ${data.firstName} ${data.lastName}`, `${process.env.FRONTEND_URL || 'http://localhost:3000'}/payment-success`, `${process.env.FRONTEND_URL || 'http://localhost:3000'}/payment-error`);
            // Update payment with NabooPay order ID
            await Payment_1.PaymentModel.updateNabooPayOrderId(payment.id, nabooPayment.order_id);
            res.status(201).json({
                intention,
                paymentIntent: {
                    checkout_url: nabooPayment.checkout_url,
                    order_id: nabooPayment.order_id
                }
            });
        }
        catch (error) {
            console.error('Error creating mass intention:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
    static async getAllIntentions(req, res) {
        try {
            const intentions = await MassIntention_1.MassIntentionModel.findAll();
            res.json(intentions);
        }
        catch (error) {
            console.error('Error fetching mass intentions:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
    static async getIntention(req, res) {
        try {
            const { id } = req.params;
            const intentionId = Array.isArray(id) ? id[0] : id;
            const intention = await MassIntention_1.MassIntentionModel.findById(intentionId);
            if (!intention) {
                return res.status(404).json({ error: 'Mass intention not found' });
            }
            res.json(intention);
        }
        catch (error) {
            console.error('Error fetching mass intention:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
    static async updateStatus(req, res) {
        try {
            const { id } = req.params;
            const intentionId = Array.isArray(id) ? id[0] : id;
            const { status } = req.body;
            const intention = await MassIntention_1.MassIntentionModel.updateStatus(intentionId, status);
            if (!intention) {
                return res.status(404).json({ error: 'Mass intention not found' });
            }
            res.json(intention);
        }
        catch (error) {
            console.error('Error updating mass intention status:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
    static async updateDate(req, res) {
        try {
            const { id } = req.params;
            const intentionId = Array.isArray(id) ? id[0] : id;
            const { requestedDate } = req.body;
            const intention = await MassIntention_1.MassIntentionModel.updateDate(intentionId, new Date(requestedDate));
            if (!intention) {
                return res.status(404).json({ error: 'Mass intention not found' });
            }
            res.json(intention);
        }
        catch (error) {
            console.error('Error updating mass intention date:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
}
exports.MassIntentionController = MassIntentionController;
