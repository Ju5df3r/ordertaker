import { createContext, useContext, ReactNode } from 'react';
import { useAuthStore } from './authStore';
import { useCartStore } from './cartStore';
import { useOrderStore } from './orderStore';

const StoreContext = createContext<{
  auth: ReturnType<typeof useAuthStore>;
  cart: ReturnType<typeof useCartStore>;
  order: ReturnType<typeof useOrderStore>;
} | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const auth = useAuthStore();
  const cart = useCartStore();
  const order = useOrderStore();

  return (
    <StoreContext.Provider value={{ auth, cart, order }}>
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
