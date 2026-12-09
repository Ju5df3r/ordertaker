import { apiClient } from './api';

// userService uses register.php to create employees/riders/admins (admin auth required)
export const userService = {
  createStaff: (data: any) => apiClient.post('/register.php', data),
};

export default userService;
