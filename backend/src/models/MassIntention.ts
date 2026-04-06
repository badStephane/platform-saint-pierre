import { SupabaseService } from '../services/supabaseService';
import { MassIntention, CreateMassIntentionDto } from '../types';

export class MassIntentionModel {
  static async create(data: CreateMassIntentionDto): Promise<MassIntention> {
    return await SupabaseService.createMassIntention(data);
  }

  static async findAll(): Promise<MassIntention[]> {
    return await SupabaseService.findAllMassIntentions();
  }

  static async findById(id: string): Promise<MassIntention | null> {
    return await SupabaseService.findMassIntentionById(id);
  }

  static async updateStatus(id: string, status: MassIntention['status']): Promise<MassIntention | null> {
    return await SupabaseService.updateMassIntentionStatus(id, status);
  }

  static async updateDate(id: string, requestedDate: Date): Promise<MassIntention | null> {
    return await SupabaseService.updateMassIntentionDate(id, requestedDate);
  }
}
