import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '../../services/dashboardService';
import { useDashboardStore } from '../../store/dashboardStore';
import {
  Users,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  Package,
  AlertTriangle,
  ArrowUpRight,
} from 'lucide-react';
import dynamic from 'next/dynamic';

let BranchMap: any = null;
try {
  // lazy import to avoid SSR/bundler issues in some environments
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  BranchMap = require('../../components/BranchMap').default;
} catch (e) {
  BranchMap = null;
}

export default function DashboardOverview() {
  const { stats, loading } = useDashboardStore();

  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: () => dashboardService.getStats(),
    refetchInterval: 30000,
  });

  const currentStats = dashboardData?.data || stats;

  if (isLoading || loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-coffee-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: 'Total Customers',
            value: currentStats?.customers?.total || 0,
            change: null,
            icon: Users,
            tint: 'from-blue-500/15 to-blue-100',
            iconColor: 'text-blue-600',
          },
          {
            label: "Today's Orders",
            value: currentStats?.orders?.today || 0,
            change: null,
            icon: ShoppingBag,
            tint: 'from-emerald-500/15 to-emerald-100',
            iconColor: 'text-emerald-600',
          },
          {
            label: "Today's Revenue",
            value: `₱${currentStats?.revenue?.today || 0}`,
            change: null,
            icon: DollarSign,
            tint: 'from-amber-500/15 to-amber-100',
            iconColor: 'text-amber-700',
          },
          {
            label: 'Online Riders',
            value: currentStats?.riders?.online || 0,
            change: `${currentStats?.riders?.online || 0}/${currentStats?.riders?.total || 0}`,
            icon: TrendingUp,
            tint: 'from-violet-500/15 to-violet-100',
            iconColor: 'text-violet-600',
          },
        ].map((item) => (
          <div key={item.label} className="metric-card">
            <div className="mb-5 flex items-center justify-between">
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.tint}`}>
                <item.icon className={`h-6 w-6 ${item.iconColor}`} />
              </div>
              {item.change && item.label !== 'Online Riders' ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  {item.change}
                </span>
              ) : item.label === 'Online Riders' ? (
                <span className="rounded-full bg-violet-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-violet-700">
                  {currentStats?.riders?.online || 0}/{currentStats?.riders?.total || 0}
                </span>
              ) : null}
            </div>
            <h3 className="text-3xl font-black tracking-tight text-stone-900">{item.value}</h3>
            <p className="mt-2 text-sm text-stone-500">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="panel-surface p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-bold text-stone-900">Revenue Overview</h3>
            <span className="rounded-full bg-coffee-50 px-2.5 py-1 text-xs font-semibold text-coffee-700">Live</span>
          </div>
          <div className="flex h-64 items-center justify-center rounded-3xl border border-dashed border-stone-200 bg-gradient-to-br from-stone-50 via-white to-coffee-50">
            <p className="text-sm text-stone-500">Revenue chart would be displayed here</p>
          </div>
        </div>

        <div className="panel-surface p-6">
          <h3 className="mb-4 text-lg font-bold text-stone-900">Order Status</h3>
          <div className="space-y-3">
            {currentStats?.orders?.status_breakdown?.map((status: any) => (
              <div key={status.status} className="flex items-center justify-between rounded-2xl bg-stone-50 px-3 py-2.5">
                <div className="flex items-center gap-3">
                  <div className={`h-3 w-3 rounded-full ${
                    status.status === 'pending' ? 'bg-yellow-500' :
                    status.status === 'confirmed' ? 'bg-blue-500' :
                    status.status === 'preparing' ? 'bg-purple-500' :
                    status.status === 'ready' ? 'bg-emerald-500' :
                    status.status === 'delivered' ? 'bg-emerald-600' :
                    'bg-stone-400'
                  }`} />
                  <span className="text-sm capitalize text-stone-600">{status.status.replace(/_/g, ' ')}</span>
                </div>
                <span className="text-sm font-bold text-stone-900">{status.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {currentStats?.branches && currentStats.branches.length > 0 && BranchMap && (
        <div className="panel-surface p-6 mt-6">
          <h3 className="mb-4 text-lg font-bold text-stone-900">Branches</h3>
          <BranchMap branches={currentStats.branches} />
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="panel-surface p-6">
          <h3 className="mb-4 text-lg font-bold text-stone-900">Recent Orders</h3>
          <div className="space-y-3">
            {currentStats?.recent_orders?.slice(0, 5).map((order: any) => (
              <div key={order.id} className="flex items-center justify-between rounded-2xl bg-stone-50 px-3 py-3">
                <div>
                  <p className="text-sm font-semibold text-stone-900">{order.order_number}</p>
                  <p className="text-xs text-stone-500">{new Date(order.created_at).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-coffee-700">₱{order.total?.toFixed(2)}</p>
                  <p className="text-xs capitalize text-stone-500">{order.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-surface p-6">
          <h3 className="mb-4 flex items-center text-lg font-bold text-stone-900">
            <AlertTriangle className="mr-2 h-5 w-5 text-yellow-500" />
            Low Stock Alert
          </h3>
          {currentStats?.low_stock && currentStats.low_stock.length > 0 ? (
            <div className="space-y-3">
              {currentStats.low_stock.map((item: any) => (
                <div key={item.id} className="flex items-center justify-between rounded-2xl border border-yellow-200 bg-yellow-50 px-3 py-3">
                  <div>
                    <p className="text-sm font-semibold text-stone-900">{item.name}</p>
                    <p className="text-xs text-stone-500">{item.quantity} units left</p>
                  </div>
                  <button className="text-sm font-semibold text-coffee-700 hover:text-coffee-900">
                    Restock
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-stone-200 bg-stone-50 py-10 text-center text-stone-500">
              <Package className="mx-auto mb-2 h-12 w-12 text-stone-300" />
              <p>All products are well stocked</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
