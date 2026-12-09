import { create } from 'zustand';

interface DashboardStats {
  customers: { total: number };
  riders: { total: number; online: number };
  orders: { today: number; month: number; status_breakdown: any[] };
  revenue: { today: number; month: number; chart: any[] };
  products: { total: number; top_selling: any[] };
  categories: { total: number };
  recent_orders: any[];
  low_stock: any[];
}

interface DashboardState {
  stats: DashboardStats | null;
  setStats: (stats: DashboardStats) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  stats: null,
  setStats: (stats) => set({ stats }),
  loading: false,
  setLoading: (loading) => set({ loading }),
}));
