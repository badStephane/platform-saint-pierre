"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupabaseService = void 0;
const supabase_1 = require("../config/supabase");
const memoryDatabase_1 = __importDefault(require("../config/memoryDatabase"));
// Check if Supabase is properly configured
const isSupabaseConfigured = () => {
    return supabase_1.supabase !== null &&
        process.env.SUPABASE_URL &&
        process.env.SUPABASE_ANON_KEY &&
        process.env.SUPABASE_URL !== 'https://your-project-id.supabase.co';
};
class SupabaseService {
    // Mass Intentions
    static async createMassIntention(data) {
        if (!isSupabaseConfigured() || !supabase_1.supabase) {
            console.log('[FALLBACK] Using memory database for mass intention creation');
            return await memoryDatabase_1.default.createMassIntention(data);
        }
        const { data: result, error } = await supabase_1.supabase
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
            return await memoryDatabase_1.default.createMassIntention(data);
        }
        return this.mapSupabaseMassIntention(result);
    }
    static async findAllMassIntentions() {
        if (!isSupabaseConfigured()) {
            console.log('[FALLBACK] Using memory database for fetching mass intentions');
            return await memoryDatabase_1.default.findAllMassIntentions();
        }
        const { data, error } = await supabase_1.supabase
            .from('mass_intentions')
            .select('*')
            .order('created_at', { ascending: false });
        if (error) {
            console.error('Error fetching mass intentions:', error);
            console.log('[FALLBACK] Using memory database due to Supabase error');
            return await memoryDatabase_1.default.findAllMassIntentions();
        }
        return data.map(item => this.mapSupabaseMassIntention(item));
    }
    static async findMassIntentionById(id) {
        if (!isSupabaseConfigured()) {
            console.log('[FALLBACK] Using memory database for finding mass intention');
            return await memoryDatabase_1.default.findMassIntentionById(id);
        }
        const { data, error } = await supabase_1.supabase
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
            return await memoryDatabase_1.default.findMassIntentionById(id);
        }
        return this.mapSupabaseMassIntention(data);
    }
    static async updateMassIntentionStatus(id, status) {
        if (!isSupabaseConfigured()) {
            console.log('[FALLBACK] Using memory database for updating mass intention status');
            return await memoryDatabase_1.default.updateMassIntentionStatus(id, status);
        }
        const { data, error } = await supabase_1.supabase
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
            return await memoryDatabase_1.default.updateMassIntentionStatus(id, status);
        }
        return this.mapSupabaseMassIntention(data);
    }
    static async updateMassIntentionDate(id, requestedDate) {
        if (!isSupabaseConfigured()) {
            console.log('[FALLBACK] Using memory database for updating mass intention date');
            return await memoryDatabase_1.default.updateMassIntentionDate(id, requestedDate);
        }
        const { data, error } = await supabase_1.supabase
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
            return await memoryDatabase_1.default.updateMassIntentionDate(id, requestedDate);
        }
        return this.mapSupabaseMassIntention(data);
    }
    // Payments
    static async createPayment(data) {
        if (!isSupabaseConfigured()) {
            console.log('[FALLBACK] Using memory database for payment creation');
            return await memoryDatabase_1.default.createPayment(data);
        }
        const { data: result, error } = await supabase_1.supabase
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
            return await memoryDatabase_1.default.createPayment(data);
        }
        return this.mapSupabasePayment(result);
    }
    static async findPaymentById(id) {
        if (!isSupabaseConfigured()) {
            console.log('[FALLBACK] Using memory database for finding payment');
            return await memoryDatabase_1.default.findPaymentById(id);
        }
        const { data, error } = await supabase_1.supabase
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
            return await memoryDatabase_1.default.findPaymentById(id);
        }
        return this.mapSupabasePayment(data);
    }
    static async findPaymentByNabooPayOrderId(nabooPayOrderId) {
        if (!isSupabaseConfigured()) {
            console.log('[FALLBACK] Using memory database for finding payment by NabooPay order ID');
            return await memoryDatabase_1.default.findPaymentByNabooPayOrderId(nabooPayOrderId);
        }
        const { data, error } = await supabase_1.supabase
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
            return await memoryDatabase_1.default.findPaymentByNabooPayOrderId(nabooPayOrderId);
        }
        return this.mapSupabasePayment(data);
    }
    static async updatePaymentNabooPayOrderId(id, nabooPayOrderId) {
        if (!isSupabaseConfigured()) {
            console.log('[FALLBACK] Using memory database for updating payment NabooPay order ID');
            return await memoryDatabase_1.default.updatePaymentNabooPayOrderId(id, nabooPayOrderId);
        }
        const { data, error } = await supabase_1.supabase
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
            return await memoryDatabase_1.default.updatePaymentNabooPayOrderId(id, nabooPayOrderId);
        }
        return this.mapSupabasePayment(data);
    }
    static async updatePaymentStatus(id, status) {
        if (!isSupabaseConfigured()) {
            console.log('[FALLBACK] Using memory database for updating payment status');
            return await memoryDatabase_1.default.updatePaymentStatus(id, status);
        }
        const { data, error } = await supabase_1.supabase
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
            return await memoryDatabase_1.default.updatePaymentStatus(id, status);
        }
        return this.mapSupabasePayment(data);
    }
    // Helper methods to map Supabase data to our types
    static mapSupabaseMassIntention(data) {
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
    static mapSupabasePayment(data) {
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
exports.SupabaseService = SupabaseService;
