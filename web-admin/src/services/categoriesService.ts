import { apiClient } from './api';

export const categoriesService = {
  getAll: (params?: any) => apiClient.get('/categories.php', params),
  create: (data: any) => apiClient.post('/categories.php', data),
  update: (data: any) => apiClient.put('/categories.php', data),
  remove: (id: number) => apiClient.delete(`/categories.php?id=${id}`),
};

export default categoriesService;
