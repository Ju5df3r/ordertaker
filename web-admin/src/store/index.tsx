import { createContext, useContext, ReactNode } from 'react';
import { useAuthStore } from './authStore';
import { useDashboardStore } from './dashboardStore';

const StoreContext = createContext<{
  auth: ReturnType<typeof useAuthStore>;
  dashboard: ReturnType<typeof useDashboardStore>;
} | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const auth = useAuthStore();
  const dashboard = useDashboardStore();

  return (
    <StoreContext.Provider value={{ auth, dashboard }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return context;
}

export { StoreProvider as Provider };
