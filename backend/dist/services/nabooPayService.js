"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPayment = createPayment;
exports.getPaymentStatus = getPaymentStatus;
// Mock implementation for development
async function createPayment(amount, productName, successUrl, errorUrl) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    // Mock response
    const mockOrderId = `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const mockCheckoutUrl = `https://checkout.naboopay.com/${mockOrderId}`;
    console.log(`[MOCK] NabooPay payment created:`, {
        amount,
        productName,
        orderId: mockOrderId,
        checkoutUrl: mockCheckoutUrl
    });
    return {
        checkout_url: mockCheckoutUrl,
        order_id: mockOrderId,
        status: 'pending'
    };
}
// Mock implementation for development
async function getPaymentStatus(orderId) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    // Mock response - randomly return success or pending for demo
    const mockStatus = Math.random() > 0.5 ? 'success' : 'pending';
    console.log(`[MOCK] NabooPay status check for ${orderId}: ${mockStatus}`);
    return {
        order_id: orderId,
        status: mockStatus,
        amount: 4000,
        created_at: new Date().toISOString()
    };
}
