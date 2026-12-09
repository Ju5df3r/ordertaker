import { apiClient } from './api';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  role: 'customer' | 'rider' | 'cashier';
  first_name: string;
  last_name: string;
  phone: string;
  latitude?: number;
  longitude?: number;
  location?: string;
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

  async register(data: RegisterData): Promise<AuthResponse> {
    return apiClient.post<AuthResponse>('/register.php', data);
  },

  async logout() {
    // Server-side logout if needed
    // Currently handled client-side
  },

  async refreshToken(refreshToken: string) {
    // Implement refresh token logic if needed
  },
};
