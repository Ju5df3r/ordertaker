import { apiClient } from './api';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user_id: number;
    email: string;
    role: string;
    token: string;
    refresh_token?: string;
    profile?: any;
  };
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    return apiClient.post<AuthResponse>('/login.php', credentials);
  },

  async logout() {
    // Server-side logout if needed
    localStorage.removeItem('auth-storage');
  },
};
