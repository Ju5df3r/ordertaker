import { apiClient } from './api';

export interface DashboardStats {
  customers: { total: number };
  riders: { total: number; online: number };
  orders: { today: number; month: number; status_breakdown: any[] };
  revenue: { today: number; month: number; chart: any[] };
  products: { total: number; top_selling: any[] };
  categories: { total: number };
  recent_orders: any[];
  low_stock: any[];
}

export const dashboardService = {
  async getStats(branch_id?: number): Promise<{ success: boolean; data: DashboardStats }> {
    return apiClient.get('/admin/dashboard.php', branch_id ? { branch_id } : undefined);
  },
};
