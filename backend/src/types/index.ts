export interface MassIntention {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  intentionType: 'deceased' | 'thanksgiving' | 'sick' | 'other';
  intentionNames: string;
  requestedDate?: Date;
  offeringAmount: number;
  status: 'pending' | 'paid' | 'validated' | 'celebrated';
  paymentId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Payment {
  id: string;
  massIntentionId: string;
  stripePaymentIntentId?: string;
  nabooPayOrderId?: string;
  amount: number;
  status: 'pending' | 'succeeded' | 'failed';
  createdAt: Date;
  updatedAt: Date;
}

export interface Admin {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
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

export interface CreatePaymentDto {
  massIntentionId: string;
  amount: number;
}
