export interface MassIntention {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  intentionType: 'deceased' | 'thanksgiving' | 'sick' | 'other';
  intentionNames: string;
  requestedDate?: string;
  offeringAmount: number;
  status: 'pending' | 'paid' | 'validated' | 'celebrated';
  paymentId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateMassIntentionDto {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  intentionType: 'deceased' | 'thanksgiving' | 'sick' | 'other';
  intentionNames: string;
  requestedDate?: string;
  offeringAmount: number;
}

export interface PaymentIntent {
  checkout_url: string;
  order_id: string;
}

export interface Admin {
  id: string;
  email: string;
  username: string;
}

export interface AuthResponse {
  token: string;
  admin: Admin;
}
