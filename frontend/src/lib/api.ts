import { CreateMassIntentionDto, MassIntention, AuthResponse, Admin } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

class ApiClient {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    const response = await fetch(url, config);
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Unknown error' }));
      throw new Error(error.error || `HTTP error! status: ${response.status}`);
    }
    
    return response.json();
  }

  // Mass Intentions
  async createMassIntention(data: CreateMassIntentionDto): Promise<{ intention: MassIntention; paymentIntent: { checkout_url: string; order_id: string } }> {
    return this.request('/mass-intentions', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getMassIntentions(token: string): Promise<MassIntention[]> {
    return this.request('/mass-intentions', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  }

  async updateMassIntentionStatus(id: string, status: MassIntention['status'], token: string): Promise<MassIntention> {
    return this.request(`/mass-intentions/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
  }

  async updateMassIntentionDate(id: string, requestedDate: string, token: string): Promise<MassIntention> {
    return this.request(`/mass-intentions/${id}/date`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ requestedDate }),
    });
  }

  // Authentication
  async login(email: string, password: string): Promise<AuthResponse> {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async getProfile(token: string): Promise<Admin> {
    return this.request('/auth/profile', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  }

  // Payments
  async getPaymentStatus(paymentIntentId: string): Promise<{ status: string; amount: number }> {
    return this.request(`/payments/${paymentIntentId}/status`);
  }
}

export const apiClient = new ApiClient();
