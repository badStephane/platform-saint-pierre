import { SupabaseService } from '../services/supabaseService';
import { Payment, CreatePaymentDto } from '../types';

export class PaymentModel {
  static async create(data: CreatePaymentDto): Promise<Payment> {
    return await SupabaseService.createPayment(data);
  }

  static async findById(id: string): Promise<Payment | null> {
    return await SupabaseService.findPaymentById(id);
  }

  static async findByNabooPayOrderId(nabooPayOrderId: string): Promise<Payment | null> {
    return await SupabaseService.findPaymentByNabooPayOrderId(nabooPayOrderId);
  }

  static async updateNabooPayOrderId(id: string, nabooPayOrderId: string): Promise<Payment | null> {
    return await SupabaseService.updatePaymentNabooPayOrderId(id, nabooPayOrderId);
  }

  static async updateStatus(id: string, status: Payment['status']): Promise<Payment | null> {
    return await SupabaseService.updatePaymentStatus(id, status);
  }
}
