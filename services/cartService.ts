import { apiClient } from './api';
import { CartItem } from '../store/cartStore';

export interface CartResponse {
  success: boolean;
  data: {
    cart_id: number;
    items: CartItem[];
    subtotal: number;
    item_count: number;
  };
}

export const cartService = {
  async getCart(): Promise<CartResponse> {
    return apiClient.get('/cart.php');
  },

  async addToCart(item: {
    product_id: number;
    size: 'small' | 'medium' | 'large';
    quantity: number;
    notes?: string;
  }): Promise<{ success: boolean; message: string }> {
    return apiClient.post('/cart.php', item);
  },

  async updateCartItem(itemId: number, updates: {
    quantity: number;
    notes?: string;
  }): Promise<{ success: boolean; message: string }> {
    return apiClient.put('/cart.php', { item_id: itemId, ...updates });
  },

  async removeFromCart(itemId: number): Promise<{ success: boolean; message: string }> {
    return apiClient.delete('/cart.php', { item_id: itemId });
  },

  async clearCart(): Promise<{ success: boolean; message: string }> {
    return apiClient.delete('/cart.php', { clear: true });
  },
};
