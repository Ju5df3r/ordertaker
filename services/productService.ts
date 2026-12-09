import { apiClient } from './api';

export interface Product {
  id: number;
  category_id: number;
  name: string;
  description: string;
  ingredients?: string;
  calories?: number;
  is_featured: boolean;
  is_best_seller: boolean;
  is_3d_model: boolean;
  model_file?: string;
  sort_order: number;
  is_active: boolean;
  category_name?: string;
  images?: string[];
  sizes?: ProductSize[];
  primary_image?: string;
  min_price?: number;
  max_price?: number;
  rating?: number;
  total_reviews?: number;
  created_at: string;
  updated_at: string;
}

export interface ProductSize {
  size: 'small' | 'medium' | 'large';
  price: number;
  calories?: number;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
  image?: string;
  icon?: string;
  sort_order: number;
  is_active: boolean;
  product_count?: number;
}

export const productService = {
  async getProducts(params?: {
    category_id?: number;
    featured?: boolean;
    best_seller?: boolean;
    search?: string;
    limit?: number;
    offset?: number;
  }): Promise<{ success: boolean; data: Product[]; count: number }> {
    return await apiClient.get('/products.php', params);
  },

  async getProduct(id: number): Promise<{ success: boolean; data: Product }> {
    return await apiClient.get('/products.php', { id });
  },

  async getCategories(): Promise<{ success: boolean; data: Category[] }> {
    return await apiClient.get('/categories.php');
  },

  async createProduct(data: Partial<Product>): Promise<{ success: boolean; data: { id: number } }> {
    return apiClient.post('/products.php', data);
  },

  async updateProduct(data: Partial<Product>): Promise<{ success: boolean; message: string }> {
    return apiClient.put('/products.php', data);
  },

  async deleteProduct(id: number): Promise<{ success: boolean; message: string }> {
    return apiClient.delete('/products.php', { id });
  },
};
