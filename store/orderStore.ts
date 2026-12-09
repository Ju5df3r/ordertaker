import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Order {
  id: number;
  order_number: string;
  reference_number?: string;
  customer_id: number;
  rider_id?: number;
  cashier_id?: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'picked_up' | 'on_the_way' | 'delivered' | 'cancelled';
  order_type: 'delivery' | 'pickup' | 'walk_in';
  subtotal: number;
  delivery_fee: number;
  tax: number;
  discount_amount: number;
  coupon_code?: string;
  total: number;
  payment_method: 'cash' | 'gcash' | 'maya' | 'card';
  payment_reference?: string;
  payment_proof_url?: string;
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  delivery_address?: string;
  delivery_latitude?: number;
  delivery_longitude?: number;
  delivery_instructions?: string;
  pickup_location?: string;
  pickup_code?: string;
  verification_code?: string;
  cashier_verification_status?: 'pending' | 'verified';
  rider_verification_status?: 'pending' | 'verified';
  security_check?: 'pending' | 'passed' | 'failed';
  estimated_delivery_time?: string;
  actual_delivery_time?: string;
  notes?: string;
  receipt_data?: any;
  item_count?: number;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  size: 'small' | 'medium' | 'large';
  quantity: number;
  price: number;
  subtotal: number;
  notes?: string;
}

interface OrderState {
  orders: Order[];
  currentOrder: Order | null;
  setOrders: (orders: Order[]) => void;
  setCurrentOrder: (order: Order | null) => void;
  addOrder: (order: Order) => void;
  updateOrder: (orderId: number, updates: Partial<Order>) => void;
  clearOrders: () => void;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      currentOrder: null,
      
      setOrders: (orders) => {
        set({ orders });
      },
      
      setCurrentOrder: (order) => {
        set({ currentOrder: order });
      },
      
      addOrder: (order) => {
        const { orders } = get();
        set({ orders: [order, ...orders], currentOrder: order });
      },
      
      updateOrder: (orderId, updates) => {
        const { orders, currentOrder } = get();
        const newOrders = orders.map((o) =>
          o.id === orderId ? { ...o, ...updates } : o
        );
        const newCurrentOrder =
          currentOrder?.id === orderId
            ? { ...currentOrder, ...updates }
            : currentOrder;
        set({ orders: newOrders, currentOrder: newCurrentOrder });
      },
      
      clearOrders: () => {
        set({ orders: [], currentOrder: null });
      },
    }),
    {
      name: 'order-storage',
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
