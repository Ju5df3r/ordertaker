import axios, { AxiosInstance, AxiosError } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuthStore } from '../store/authStore';
import { API_BASE_URL } from './config';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.client.interceptors.request.use(
      async (config) => {
        // Prefer in-memory token (rehydrated quickly), then fallback to persisted AsyncStorage
        try {
          const inMemory = useAuthStore.getState()?.token;
          if (inMemory) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${inMemory}`;
            return config;
          }

          const raw = await AsyncStorage.getItem('auth-storage');
          if (raw) {
            let parsed: any = null;
            try {
              parsed = JSON.parse(raw);
            } catch (_) {
              parsed = raw;
            }
            const authToken = parsed?.state?.token || parsed?.token || parsed?.user?.token || (typeof parsed === 'string' ? parsed : null);
            if (authToken) {
              config.headers = config.headers || {};
              config.headers.Authorization = `Bearer ${authToken}`;
            }
          }
        } catch (_err) {
          // Silent: do not emit logs in production runtime
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        if (error.response?.status === 401) {
          try { useAuthStore.getState().logout(); } catch (_) {}
        }
        return Promise.reject(error);
      }
    );
  }

  async get<T>(url: string, params?: any) {
    const response = await this.client.get<T>(url, { params });
    return response.data;
  }

  async post<T>(url: string, data?: any) {
    const response = await this.client.post<T>(url, data);
    return response.data;
  }

  async put<T>(url: string, data?: any) {
    const response = await this.client.put<T>(url, data);
    return response.data;
  }

  async delete<T>(url: string, data?: any) {
    const response = await this.client.delete<T>(url, { data });
    return response.data;
  }
}

export const apiClient = new ApiClient();
