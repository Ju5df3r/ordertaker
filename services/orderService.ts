import { apiClient } from './api';
import type { Order, OrderItem } from '../store/orderStore';

export type { Order, OrderItem };

export interface OrderResponse {
  success: boolean;
  data: Order;
}

export interface OrdersResponse {
  success: boolean;
  data: Order[];
  count: number;
}

export interface CreateOrderData {
  items: Array<{
    product_id: number;
    product_name: string;
    size: 'small' | 'medium' | 'large';
    quantity: number;
    price: number;
    notes?: string;
  }>;
  order_type: 'delivery' | 'pickup' | 'walk_in';
  payment_method: 'cash' | 'gcash' | 'maya' | 'card';
  payment_reference?: string;
  payment_proof_url?: string;
  delivery_address?: string;
  delivery_latitude?: number;
  delivery_longitude?: number;
  delivery_instructions?: string;
  pickup_location?: string;
  pickup_code?: string;
  coupon_code?: string;
  notes?: string;
}

export const orderService = {
  async getOrders(params?: {
    status?: string;
    limit?: number;
    offset?: number;
  }): Promise<OrdersResponse> {
    return apiClient.get('/orders.php', params);
  },

  async getOrder(id: number): Promise<OrderResponse> {
    return apiClient.get('/orders.php', { id });
  },

  async createOrder(data: CreateOrderData): Promise<{
    success: boolean;
    message: string;
    data: {
      order_id: number;
      order_number: string;
      total: number;
      earned_points: number;
    };
  }> {
    return apiClient.post('/orders.php', data);
  },

  async updateOrderStatus(orderId: number, status: string): Promise<{
    success: boolean;
    message: string;
  }> {
    return apiClient.put('/orders.php', { order_id: orderId, status });
  },
};
