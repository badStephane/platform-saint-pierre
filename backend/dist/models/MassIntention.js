"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MassIntentionModel = void 0;
const supabaseService_1 = require("../services/supabaseService");
class MassIntentionModel {
    static async create(data) {
        return await supabaseService_1.SupabaseService.createMassIntention(data);
    }
    static async findAll() {
        return await supabaseService_1.SupabaseService.findAllMassIntentions();
    }
    static async findById(id) {
        return await supabaseService_1.SupabaseService.findMassIntentionById(id);
    }
    static async updateStatus(id, status) {
        return await supabaseService_1.SupabaseService.updateMassIntentionStatus(id, status);
    }
    static async updateDate(id, requestedDate) {
        return await supabaseService_1.SupabaseService.updateMassIntentionDate(id, requestedDate);
    }
}
exports.MassIntentionModel = MassIntentionModel;
