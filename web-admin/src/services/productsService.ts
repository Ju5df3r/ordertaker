import { apiClient } from './api';

export const productsService = {
  getAll: (params?: any) => apiClient.get('/products.php', params),
  get: (id: number) => apiClient.get(`/products.php?id=${id}`),
  create: (data: any) => apiClient.post('/products.php', data),
  update: (data: any) => apiClient.put('/products.php', data),
  remove: (id: number) => apiClient.delete(`/products.php?id=${id}`),
};

export default productsService;
