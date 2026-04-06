// Temporary in-memory database for development
interface MassIntention {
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

interface Payment {
  id: string;
  massIntentionId: string;
  stripePaymentIntentId?: string;
  nabooPayOrderId?: string;
  amount: number;
  status: 'pending' | 'succeeded' | 'failed';
  createdAt: Date;
  updatedAt: Date;
}

class MemoryDatabase {
  private massIntentions: MassIntention[] = [];
  private payments: Payment[] = [];

  // Mass Intentions
  async createMassIntention(data: any): Promise<MassIntention> {
    const intention: MassIntention = {
      id: `mi_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...data,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.massIntentions.push(intention);
    return intention;
  }

  async findAllMassIntentions(): Promise<MassIntention[]> {
    return this.massIntentions;
  }

  async findMassIntentionById(id: string): Promise<MassIntention | null> {
    return this.massIntentions.find(mi => mi.id === id) || null;
  }

  async updateMassIntentionStatus(id: string, status: MassIntention['status']): Promise<MassIntention | null> {
    const intention = this.massIntentions.find(mi => mi.id === id);
    if (intention) {
      intention.status = status;
      intention.updatedAt = new Date();
    }
    return intention || null;
  }

  async updateMassIntentionDate(id: string, requestedDate: Date): Promise<MassIntention | null> {
    const intention = this.massIntentions.find(mi => mi.id === id);
    if (intention) {
      intention.requestedDate = requestedDate;
      intention.updatedAt = new Date();
    }
    return intention || null;
  }

  // Payments
  async createPayment(data: any): Promise<Payment> {
    const payment: Payment = {
      id: `pay_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...data,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.payments.push(payment);
    return payment;
  }

  async findPaymentById(id: string): Promise<Payment | null> {
    return this.payments.find(p => p.id === id) || null;
  }

  async findPaymentByNabooPayOrderId(nabooPayOrderId: string): Promise<Payment | null> {
    return this.payments.find(p => p.nabooPayOrderId === nabooPayOrderId) || null;
  }

  async updatePaymentNabooPayOrderId(id: string, nabooPayOrderId: string): Promise<Payment | null> {
    const payment = this.payments.find(p => p.id === id);
    if (payment) {
      payment.nabooPayOrderId = nabooPayOrderId;
      payment.updatedAt = new Date();
    }
    return payment || null;
  }

  async updatePaymentStatus(id: string, status: Payment['status']): Promise<Payment | null> {
    const payment = this.payments.find(p => p.id === id);
    if (payment) {
      payment.status = status;
      payment.updatedAt = new Date();
    }
    return payment || null;
  }
}

export default new MemoryDatabase();
