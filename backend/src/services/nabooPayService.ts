import { NABOOPAY_API_KEY, BASE_URL } from '../config/stripe';

export interface ProductModel {
  name: string;
  category: string;
  price: number;
  quantity: number;
  description?: string;
}

export interface TransactionRequest {
  method_of_payment: string[];
  products: ProductModel[];
  success_url: string;
  error_url: string;
}

export interface TransactionResponse {
  checkout_url: string;
  order_id: string;
  status: string;
}

// Real implementation using the structure from the example
export async function createPayment(amount: number, productName: string, successUrl: string, errorUrl: string): Promise<TransactionResponse> {
  // Utiliser le mode "demo" UNIQUEMENT si aucune vraie clé NabooPay n'est configurée
  const isDevelopment = !NABOOPAY_API_KEY;
  
  if (isDevelopment) {
    // Mock implementation for development
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockOrderId = `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const mockCheckoutUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/demo-naboo-pay/${mockOrderId}`;
    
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

  // Real implementation for production
  try {
    const transaction: TransactionRequest = {
      // Voir doc NabooPay: ["wave", "orange_money", "bank"]
      method_of_payment: ['wave', 'orange_money', 'bank'],
      products: [{
        name: productName,
        category: 'religious_service',
        price: amount,
        quantity: 1,
        description: `Demande de messe - ${productName}`,
      }],
      success_url: successUrl,
      error_url: errorUrl,
    };

    const response = await fetch(`${BASE_URL}/transactions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${NABOOPAY_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(transaction)
    });

    const rawBody = await response.text();

    if (!response.ok) {
      console.error('[NABOOPAY] Error response body:', rawBody);
      throw new Error(`NabooPay API error: ${response.status} ${response.statusText} - ${rawBody}`);
    }

    const data = JSON.parse(rawBody) as {
      checkout_url: string;
      order_id: string;
      status?: string;
    };
    
    console.log(`[PROD] NabooPay payment created:`, {
      amount,
      productName,
      orderId: data.order_id,
      checkoutUrl: data.checkout_url
    });

    return {
      checkout_url: data.checkout_url,
      order_id: data.order_id,
      status: data.status || 'pending'
    };
  } catch (error) {
    console.error('Error creating NabooPay payment:', error);
    throw new Error(`Failed to create payment: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Mock implementation for development
export async function getPaymentStatus(orderId: string): Promise<any> {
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
