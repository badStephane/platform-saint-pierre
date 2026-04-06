import { supabase } from '../config/supabase';
import { MassIntention, CreateMassIntentionDto, Payment, CreatePaymentDto } from '../types';
import memoryDatabase from '../config/memoryDatabase';

// Check if Supabase is properly configured
const isSupabaseConfigured = () => {
  return supabase !== null && 
         process.env.SUPABASE_URL && 
         process.env.SUPABASE_ANON_KEY && 
         process.env.SUPABASE_URL !== 'https://your-project-id.supabase.co';
};

export class SupabaseService {
  // Mass Intentions
  static async createMassIntention(data: CreateMassIntentionDto): Promise<MassIntention> {
    if (!isSupabaseConfigured() || !supabase) {
      console.log('[FALLBACK] Using memory database for mass intention creation');
      return await memoryDatabase.createMassIntention(data);
    }

    const { data: result, error } = await supabase!
      .from('mass_intentions')
      .insert({
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        phone: data.phone,
        intention_type: data.intentionType,
        intention_names: data.intentionNames,
        requested_date: data.requestedDate ? new Date(data.requestedDate) : null,
        offering_amount: data.offeringAmount,
        status: 'pending'
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating mass intention:', error);
      console.log('[FALLBACK] Using memory database due to Supabase error');
      return await memoryDatabase.createMassIntention(data);
    }

    return this.mapSupabaseMassIntention(result);
  }

  static async findAllMassIntentions(): Promise<MassIntention[]> {
    if (!isSupabaseConfigured()) {
      console.log('[FALLBACK] Using memory database for fetching mass intentions');
      return await memoryDatabase.findAllMassIntentions();
    }

    const { data, error } = await supabase!
      .from('mass_intentions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching mass intentions:', error);
      console.log('[FALLBACK] Using memory database due to Supabase error');
      return await memoryDatabase.findAllMassIntentions();
    }

    return data.map(item => this.mapSupabaseMassIntention(item));
  }

  static async findMassIntentionById(id: string): Promise<MassIntention | null> {
    if (!isSupabaseConfigured()) {
      console.log('[FALLBACK] Using memory database for finding mass intention');
      return await memoryDatabase.findMassIntentionById(id);
    }

    const { data, error } = await supabase!
      .from('mass_intentions')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null; // Not found
      }
      console.error('Error finding mass intention:', error);
      console.log('[FALLBACK] Using memory database due to Supabase error');
      return await memoryDatabase.findMassIntentionById(id);
    }

    return this.mapSupabaseMassIntention(data);
  }

  static async updateMassIntentionStatus(id: string, status: MassIntention['status']): Promise<MassIntention | null> {
    if (!isSupabaseConfigured()) {
      console.log('[FALLBACK] Using memory database for updating mass intention status');
      return await memoryDatabase.updateMassIntentionStatus(id, status);
    }

    const { data, error } = await supabase!
      .from('mass_intentions')
      .update({ 
        status, 
        updated_at: new Date().toISOString() 
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null; // Not found
      }
      console.error('Error updating mass intention status:', error);
      console.log('[FALLBACK] Using memory database due to Supabase error');
      return await memoryDatabase.updateMassIntentionStatus(id, status);
    }

    return this.mapSupabaseMassIntention(data);
  }

  static async updateMassIntentionDate(id: string, requestedDate: Date): Promise<MassIntention | null> {
    if (!isSupabaseConfigured()) {
      console.log('[FALLBACK] Using memory database for updating mass intention date');
      return await memoryDatabase.updateMassIntentionDate(id, requestedDate);
    }

    const { data, error } = await supabase!
      .from('mass_intentions')
      .update({ 
        requested_date: requestedDate.toISOString(),
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null; // Not found
      }
      console.error('Error updating mass intention date:', error);
      console.log('[FALLBACK] Using memory database due to Supabase error');
      return await memoryDatabase.updateMassIntentionDate(id, requestedDate);
    }

    return this.mapSupabaseMassIntention(data);
  }

  // Payments
  static async createPayment(data: CreatePaymentDto): Promise<Payment> {
    if (!isSupabaseConfigured()) {
      console.log('[FALLBACK] Using memory database for payment creation');
      return await memoryDatabase.createPayment(data);
    }

    const { data: result, error } = await supabase!
      .from('payments')
      .insert({
        mass_intention_id: data.massIntentionId,
        amount: data.amount,
        status: 'pending'
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating payment:', error);
      console.log('[FALLBACK] Using memory database due to Supabase error');
      return await memoryDatabase.createPayment(data);
    }

    return this.mapSupabasePayment(result);
  }

  static async findPaymentById(id: string): Promise<Payment | null> {
    if (!isSupabaseConfigured()) {
      console.log('[FALLBACK] Using memory database for finding payment');
      return await memoryDatabase.findPaymentById(id);
    }

    const { data, error } = await supabase!
      .from('payments')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null; // Not found
      }
      console.error('Error finding payment:', error);
      console.log('[FALLBACK] Using memory database due to Supabase error');
      return await memoryDatabase.findPaymentById(id);
    }

    return this.mapSupabasePayment(data);
  }

  static async findPaymentByNabooPayOrderId(nabooPayOrderId: string): Promise<Payment | null> {
    if (!isSupabaseConfigured()) {
      console.log('[FALLBACK] Using memory database for finding payment by NabooPay order ID');
      return await memoryDatabase.findPaymentByNabooPayOrderId(nabooPayOrderId);
    }

    const { data, error } = await supabase!
      .from('payments')
      .select('*')
      .eq('naboo_pay_order_id', nabooPayOrderId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null; // Not found
      }
      console.error('Error finding payment by NabooPay order ID:', error);
      console.log('[FALLBACK] Using memory database due to Supabase error');
      return await memoryDatabase.findPaymentByNabooPayOrderId(nabooPayOrderId);
    }

    return this.mapSupabasePayment(data);
  }

  static async updatePaymentNabooPayOrderId(id: string, nabooPayOrderId: string): Promise<Payment | null> {
    if (!isSupabaseConfigured()) {
      console.log('[FALLBACK] Using memory database for updating payment NabooPay order ID');
      return await memoryDatabase.updatePaymentNabooPayOrderId(id, nabooPayOrderId);
    }

    const { data, error } = await supabase!
      .from('payments')
      .update({ 
        naboo_pay_order_id: nabooPayOrderId,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null; // Not found
      }
      console.error('Error updating payment NabooPay order ID:', error);
      console.log('[FALLBACK] Using memory database due to Supabase error');
      return await memoryDatabase.updatePaymentNabooPayOrderId(id, nabooPayOrderId);
    }

    return this.mapSupabasePayment(data);
  }

  static async updatePaymentStatus(id: string, status: Payment['status']): Promise<Payment | null> {
    if (!isSupabaseConfigured()) {
      console.log('[FALLBACK] Using memory database for updating payment status');
      return await memoryDatabase.updatePaymentStatus(id, status);
    }

    const { data, error } = await supabase!
      .from('payments')
      .update({ 
        status,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null; // Not found
      }
      console.error('Error updating payment status:', error);
      console.log('[FALLBACK] Using memory database due to Supabase error');
      return await memoryDatabase.updatePaymentStatus(id, status);
    }

    return this.mapSupabasePayment(data);
  }

  // Helper methods to map Supabase data to our types
  private static mapSupabaseMassIntention(data: any): MassIntention {
    return {
      id: data.id,
      firstName: data.first_name,
      lastName: data.last_name,
      email: data.email,
      phone: data.phone,
      intentionType: data.intention_type,
      intentionNames: data.intention_names,
      requestedDate: data.requested_date ? new Date(data.requested_date) : undefined,
      offeringAmount: data.offering_amount,
      status: data.status,
      paymentId: data.payment_id,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at),
    };
  }

  private static mapSupabasePayment(data: any): Payment {
    return {
      id: data.id,
      massIntentionId: data.mass_intention_id,
      stripePaymentIntentId: data.stripe_payment_intent_id || undefined,
      nabooPayOrderId: data.naboo_pay_order_id || undefined,
      amount: data.amount,
      status: data.status,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at),
    };
  }
}
