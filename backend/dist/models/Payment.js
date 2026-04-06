"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentModel = void 0;
const supabaseService_1 = require("../services/supabaseService");
class PaymentModel {
    static async create(data) {
        return await supabaseService_1.SupabaseService.createPayment(data);
    }
    static async findById(id) {
        return await supabaseService_1.SupabaseService.findPaymentById(id);
    }
    static async findByNabooPayOrderId(nabooPayOrderId) {
        return await supabaseService_1.SupabaseService.findPaymentByNabooPayOrderId(nabooPayOrderId);
    }
    static async updateNabooPayOrderId(id, nabooPayOrderId) {
        return await supabaseService_1.SupabaseService.updatePaymentNabooPayOrderId(id, nabooPayOrderId);
    }
    static async updateStatus(id, status) {
        return await supabaseService_1.SupabaseService.updatePaymentStatus(id, status);
    }
}
exports.PaymentModel = PaymentModel;
