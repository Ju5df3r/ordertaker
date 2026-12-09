import { apiClient } from './api';

export const staffService = {
  list: (role: string) => apiClient.get(`/staff.php?role=${role}`),
  update: (data: any) => apiClient.put('/staff.php', data),
  remove: (id: number) => apiClient.delete(`/staff.php?id=${id}`),
  create: (data: any) => apiClient.post('/staff.php', data), // uses staff.php for create
};

export default staffService;
