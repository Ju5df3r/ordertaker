import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface CartItem {
  id: number;
  product_id: number;
  product_name: string;
  size: 'small' | 'medium' | 'large';
  quantity: number;
  price: number;
  notes?: string;
  product_image?: string;
}

interface CartState {
  items: CartItem[];
  cartId: number | null;
  subtotal: number;
  addItem: (item: Omit<CartItem, 'id'>) => void;
  removeItem: (itemId: number) => void;
  updateItem: (itemId: number, updates: Partial<CartItem>) => void;
  clearCart: () => void;
  setCartId: (id: number) => void;
  calculateSubtotal: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      cartId: null,
      subtotal: 0,
      
      addItem: (item) => {
        const { items } = get();
        const existingItemIndex = items.findIndex(
          (i) => i.product_id === item.product_id && i.size === item.size
        );

        let newItems;
        if (existingItemIndex >= 0) {
          newItems = [...items];
          newItems[existingItemIndex] = {
            ...newItems[existingItemIndex],
            quantity: newItems[existingItemIndex].quantity + item.quantity,
          };
        } else {
          newItems = [...items, { ...item, id: Date.now() }];
        }

        const subtotal = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
        set({ items: newItems, subtotal });
      },
      
      removeItem: (itemId) => {
        const { items } = get();
        const newItems = items.filter((i) => i.id !== itemId);
        const subtotal = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
        set({ items: newItems, subtotal });
      },
      
      updateItem: (itemId, updates) => {
        const { items } = get();
        const newItems = items.map((i) =>
          i.id === itemId ? { ...i, ...updates } : i
        );
        const subtotal = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
        set({ items: newItems, subtotal });
      },
      
      clearCart: () => {
        set({ items: [], subtotal: 0, cartId: null });
      },
      
      setCartId: (id) => {
        set({ cartId: id });
      },
      
      calculateSubtotal: () => {
        const { items } = get();
        const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
        set({ subtotal });
      },
    }),
    {
      name: 'cart-storage',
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
    }
  )
);
