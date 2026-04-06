"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MemoryDatabase {
    constructor() {
        this.massIntentions = [];
        this.payments = [];
    }
    // Mass Intentions
    async createMassIntention(data) {
        const intention = {
            id: `mi_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            ...data,
            status: 'pending',
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        this.massIntentions.push(intention);
        return intention;
    }
    async findAllMassIntentions() {
        return this.massIntentions;
    }
    async findMassIntentionById(id) {
        return this.massIntentions.find(mi => mi.id === id) || null;
    }
    async updateMassIntentionStatus(id, status) {
        const intention = this.massIntentions.find(mi => mi.id === id);
        if (intention) {
            intention.status = status;
            intention.updatedAt = new Date();
        }
        return intention || null;
    }
    async updateMassIntentionDate(id, requestedDate) {
        const intention = this.massIntentions.find(mi => mi.id === id);
        if (intention) {
            intention.requestedDate = requestedDate;
            intention.updatedAt = new Date();
        }
        return intention || null;
    }
    // Payments
    async createPayment(data) {
        const payment = {
            id: `pay_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            ...data,
            status: 'pending',
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        this.payments.push(payment);
        return payment;
    }
    async findPaymentById(id) {
        return this.payments.find(p => p.id === id) || null;
    }
    async findPaymentByNabooPayOrderId(nabooPayOrderId) {
        return this.payments.find(p => p.nabooPayOrderId === nabooPayOrderId) || null;
    }
    async updatePaymentNabooPayOrderId(id, nabooPayOrderId) {
        const payment = this.payments.find(p => p.id === id);
        if (payment) {
            payment.nabooPayOrderId = nabooPayOrderId;
            payment.updatedAt = new Date();
        }
        return payment || null;
    }
    async updatePaymentStatus(id, status) {
        const payment = this.payments.find(p => p.id === id);
        if (payment) {
            payment.status = status;
            payment.updatedAt = new Date();
        }
        return payment || null;
    }
}
exports.default = new MemoryDatabase();
