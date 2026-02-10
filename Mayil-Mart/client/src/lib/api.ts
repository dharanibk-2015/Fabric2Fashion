import { toast } from '@/hooks/use-toast';

// Get the API base URL - default to localhost:5000/api for development
const apiBaseUrl = (() => {
  // 1) Use explicit env override when provided
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }

  // 2) In browser, use window.location.origin which includes host and port reliably
  if (typeof window !== 'undefined') {
    try {
      // window.location.origin includes protocol://hostname:port
      const origin = window.location.origin;
      return `${origin.replace(/\/$/, '')}/api`;
    } catch (err) {
      console.warn('[API] Failed to derive origin from window.location, falling back to default', err);
    }
  }

  // 3) Fallback for SSR or non-browser environments
  return 'http://127.0.0.1:5000/api';
})();

export const API_BASE_URL = apiBaseUrl;

console.log('API_BASE_URL:', API_BASE_URL);
console.log('VITE_API_URL from env:', import.meta.env.VITE_API_URL);

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
}

export async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    // Get token from localStorage for authenticated requests
    const token = localStorage.getItem('token');
    const headers: any = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    // Add Authorization header if token exists
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const fullUrl = `${API_BASE_URL}${endpoint}`;
    console.log(`[API] Calling: ${options.method || 'GET'} ${fullUrl}`);
    console.log(`[API] Token present: ${!!token}`);
    console.log('[API] Request options:', options);

    let response: Response;
    try {
      response = await fetch(fullUrl, {
        ...options,
        headers,
        credentials: 'include',
      });
    } catch (err: any) {
      console.error('[API] Network error when calling:', fullUrl, err);
      throw new Error(`Network error when calling ${fullUrl}: ${err.message || err}`);
    }

    console.log(`[API] Response status: ${response.status} ${response.statusText}`);
    
    // Try to parse as JSON, but handle HTML responses
    let data;
    const contentType = response.headers.get('content-type');
    console.log(`[API] Content-Type: ${contentType}`);
    
    try {
      const responseText = await response.text();
      console.log(`[API] Response text preview:`, responseText.substring(0, 200));
      
      // Check if it looks like HTML
      if (responseText.trim().startsWith('<')) {
        console.error(`[API] Got HTML response instead of JSON. Status: ${response.status}`);
        throw new Error(`Server returned HTML (status ${response.status}). Check server logs.`);
      }
      
      data = JSON.parse(responseText);
    } catch (parseError: any) {
      console.error(`[API] JSON parse error:`, parseError.message);
      throw new Error(`Invalid JSON response: ${parseError.message}`);
    }

    if (!response.ok) {
      console.error(`[API] Error response:`, data);
      throw new Error(data.message || 'Something went wrong');
    }

    console.log(`[API] Success response:`, data);
    return data;
  } catch (error: any) {
    console.error('API Request Error:', error);
    toast({
      title: 'Error',
      description: error.message || 'Something went wrong',
      variant: 'destructive',
    });
    throw error;
  }
}

export const authApi = {
  async login(email: string, password: string) {
    const response = await apiRequest<{ token: string; user: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    console.log('authApi.login response:', response);
    return response;
  },
  
  async register(name: string, email: string, password: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
        credentials: 'include',
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      // The server returns { success, token, user }
      // Return in the same format as apiRequest for consistency
      return {
        data: {
          token: data.token,
          user: data.user
        },
        success: data.success
      };
    } catch (error: any) {
      console.error('Registration error:', error);
      throw new Error(error.message || 'Failed to create account. Please try again.');
    }
  },

  async getMe() {
    // Normalize server response into { data: { user } } shape
    const resp = await apiRequest<{ user: any }>('/auth/me');
    return {
      success: resp.success,
      data: { user: resp.user }
    } as any;
  },

  async updateProfile(updates: {
    phone?: string;
    addresses?: Array<{
      type: 'home' | 'work' | 'other';
      fullName: string;
      phone: string;
      address: string;
      city: string;
      state: string;
      zipCode: string;
      isDefault: boolean;
    }>;
  }) {
    // Normalize to { data: { user } }
    const resp = await apiRequest<{ user: any }>('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return {
      success: resp.success,
      data: { user: resp.user }
    } as any;
  },

  async addAddress(newAddress: {
    type: 'home' | 'work' | 'other';
    fullName: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    isDefault: boolean;
  }) {
    const resp = await apiRequest<{ user: any }>('/auth/addresses', {
      method: 'POST',
      body: JSON.stringify(newAddress),
    });
    return {
      success: resp.success,
      data: { user: resp.user }
    } as any;
  },
};

export const ordersApi = {
  async getUserOrders() {
    return apiRequest<{ orders: any[] }>('/orders/my-orders');
  },

  async createOrder(items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }>, total: number, addressId?: number) {
    return apiRequest<{ order: any }>('/orders/create', {
      method: 'POST',
      body: JSON.stringify({
        items,
        total,
        addressId
      }),
    });
  },

  async getOrder(orderId: string) {
    return apiRequest<{ order: any }>(`/orders/${orderId}`);
  },

  async updateOrderStatus(orderId: string, status: string) {
    return apiRequest<{ order: any }>(`/orders/${orderId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },
};
