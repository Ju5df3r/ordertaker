import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: number;
  email: string;
  role: 'admin' | 'cashier' | 'super_admin' | 'rider';
  first_name: string;
  last_name: string;
  phone: string;
  branch_id?: number | null;
  profile_image?: string;
  [key: string]: any;
}

interface RemoteAccessState {
  active: boolean;
  branch_id: number;
  branch_name: string;
  admin_id?: number | null;
  admin_name?: string | null;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  superAdminSession: User | null;
  remoteAccess: RemoteAccessState | null;
  setAuth: (user: User, token: string) => void;
  setRemoteAccess: (superAdminUser: User, adminUser: User, token: string, remoteAccess: RemoteAccessState) => void;
  clearRemoteAccess: () => void;
  exitRemoteAccess: () => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      superAdminSession: null,
      remoteAccess: null,
      setAuth: (user, token) =>
        set({
          user: {
            ...user,
            branch_id: user.branch_id ?? user.profile?.branch_id ?? null,
          },
          token,
          isAuthenticated: true,
          superAdminSession: user.role === 'super_admin' ? user : null,
          remoteAccess: null,
        }),
      setRemoteAccess: (superAdminUser, adminUser, token, remoteAccess) =>
        set({
          user: {
            ...adminUser,
            branch_id: remoteAccess.branch_id ?? adminUser.branch_id ?? adminUser.profile?.branch_id ?? null,
          },
          token,
          isAuthenticated: true,
          superAdminSession: superAdminUser,
          remoteAccess,
        }),
      clearRemoteAccess: () =>
        set((state) => {
          const restoredUser = state.superAdminSession ?? state.user;
          if (typeof window !== 'undefined') {
            window.localStorage.removeItem('auth-storage');
          }
          return {
            user: restoredUser,
            token: state.token,
            isAuthenticated: !!restoredUser,
            remoteAccess: null,
            superAdminSession: restoredUser?.role === 'super_admin' ? restoredUser : null,
          };
        }),
      exitRemoteAccess: () =>
        set((state) => ({
          user: state.superAdminSession ?? state.user,
          token: state.token,
          isAuthenticated: !!(state.superAdminSession || state.user),
          remoteAccess: null,
        })),
      logout: () => {
        if (typeof window !== 'undefined') {
          window.localStorage.removeItem('auth-storage');
        }
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          superAdminSession: null,
          remoteAccess: null,
        });
      },
      updateUser: (userData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        })),
    }),
    {
      name: 'auth-storage',
    }
  )
);
