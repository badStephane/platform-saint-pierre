import { Request, Response } from 'express';
import { MassIntentionModel } from '../models/MassIntention';
import { PaymentModel } from '../models/Payment';
import { CreateMassIntentionDto } from '../types';
import { createPayment, TransactionResponse } from '../services/nabooPayService';

export class MassIntentionController {
  static async createIntention(req: Request, res: Response) {
    try {
      const data: CreateMassIntentionDto = req.body;
      
      // Create mass intention
      const intention = await MassIntentionModel.create(data);
      
      // Create payment record
      const payment = await PaymentModel.create({
        massIntentionId: intention.id,
        amount: 4000 // Montant fixe en FCFA
      });
      
      // Create NabooPay payment
      const paymentResponse: TransactionResponse = await createPayment(
        4000, // Montant fixe en FCFA
        `Demande de messe - ${data.firstName} ${data.lastName}`,
        `${process.env.FRONTEND_URL}/payment-success`,
        `${process.env.FRONTEND_URL}/payment-error`
      );
      
      // Update payment with NabooPay order ID
      await PaymentModel.updateNabooPayOrderId(payment.id, paymentResponse.order_id);
      
      res.status(201).json({
        intention,
        paymentIntent: {
          checkout_url: paymentResponse.checkout_url,
          order_id: paymentResponse.order_id
        }
      });
    } catch (error) {
      console.error('Error creating mass intention:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  static async getAllIntentions(req: Request, res: Response) {
    try {
      const intentions = await MassIntentionModel.findAll();
      res.json(intentions);
    } catch (error) {
      console.error('Error fetching mass intentions:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  static async getIntention(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const intentionId = Array.isArray(id) ? id[0] : id;
      const intention = await MassIntentionModel.findById(intentionId);
      
      if (!intention) {
        return res.status(404).json({ error: 'Mass intention not found' });
      }
      
      res.json(intention);
    } catch (error) {
      console.error('Error fetching mass intention:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  static async updateStatus(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const intentionId = Array.isArray(id) ? id[0] : id;
      const { status } = req.body;
      
      const intention = await MassIntentionModel.updateStatus(intentionId, status);
      
      if (!intention) {
        return res.status(404).json({ error: 'Mass intention not found' });
      }
      
      res.json(intention);
    } catch (error) {
      console.error('Error updating mass intention status:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  static async updateDate(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const intentionId = Array.isArray(id) ? id[0] : id;
      const { requestedDate } = req.body;
      
      const intention = await MassIntentionModel.updateDate(intentionId, new Date(requestedDate));
      
      if (!intention) {
        return res.status(404).json({ error: 'Mass intention not found' });
      }
      
      res.json(intention);
    } catch (error) {
      console.error('Error updating mass intention date:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}
