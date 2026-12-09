import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: number;
  email: string;
  role: 'customer' | 'rider' | 'admin' | 'super_admin' | 'cashier';
  first_name: string;
  last_name: string;
  phone: string;
  profile_image?: string;
  branch_id?: number | null;
  [key: string]: any;
}

interface AuthState {
  user: User | null;
  token: string | null;
  branch_id: number | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string, branch_id?: number | null) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      branch_id: null,
      isAuthenticated: false,
      setAuth: (user, token, branch_id) =>
        set({
          user,
          token,
          branch_id: branch_id ?? user.branch_id ?? null,
          isAuthenticated: true,
        }),
      logout: () =>
        set({
          user: null,
          token: null,
          branch_id: null,
          isAuthenticated: false,
        }),
      updateUser: (userData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        })),
    }),
    {
      name: 'auth-storage',
      storage: {
        getItem: async (name) => {
          const value = await AsyncStorage.getItem(name);
          return value ? JSON.parse(value) : null;
        },
        setItem: async (name, value) => {
          await AsyncStorage.setItem(name, JSON.stringify(value));
        },
        removeItem: async (name) => {
          await AsyncStorage.removeItem(name);
        },
      },
      onRehydrateStorage: () => (state) => {
        if (!state) return;

        const hasValidSession = !!state.token && !!state.user && !!state.user.email;
        if (!hasValidSession) {
          state.logout();
        }
      },
    }
  )
);
