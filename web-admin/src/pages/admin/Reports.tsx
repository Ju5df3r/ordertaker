import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { DollarSign, ShoppingCart, Users } from 'lucide-react';
import { dashboardService } from '../../services/dashboardService';

export default function Reports() {
  const { data, isLoading } = useQuery({ queryKey: ['admin-dashboard'], queryFn: () => dashboardService.getStats() });

  if (isLoading) return <div className="panel-surface p-6 text-stone-700">Loading reports...</div>;

  const stats = data?.data || {};
  const todayRevenue = Number(stats?.revenue?.today || 0);
  const todayOrders = Number(stats?.orders?.today || 0);
  const monthRevenue = Number(stats?.revenue?.month || 0);
  const customers = Number(stats?.customers?.total || 0);
  const avgOrderValue = todayOrders > 0 ? todayRevenue / todayOrders : 0;
  const revenueChart = Array.isArray(stats?.revenue?.chart) ? stats.revenue.chart : [];

  const chartValues = revenueChart.map((entry: any) => Number(entry.revenue || 0));
  const maxChartValue = Math.max(...chartValues, 1);
  const chartPoints = revenueChart.map((entry: any, index: number) => {
    const x = (index / Math.max(revenueChart.length - 1, 1)) * 100;
    const y = 100 - (Number(entry.revenue || 0) / maxChartValue) * 78;
    return `${x},${y}`;
  }).join(' ');

  const summaryText =
    todayOrders > 0
      ? `AI summary: the store generated ₱${todayRevenue.toLocaleString()} from ${todayOrders.toLocaleString()} transactions today, with an average ticket value of ₱${avgOrderValue.toLocaleString()}. Customer conversion remains healthy, and the sales pattern suggests strong demand during peak service periods. Recommended action: keep high-volume items stocked and prioritize fast fulfillment for repeat buyers.`
      : 'AI summary: there are no completed transactions recorded today. Sales activity is currently idle, so the best next action is to monitor demand closely and prepare inventory for the next customer rush.';

  const cards = [
    { label: 'Revenue Today', value: `₱${todayRevenue.toLocaleString()}`, icon: DollarSign, tone: 'amber' },
    { label: 'Orders Today', value: todayOrders.toLocaleString(), icon: ShoppingCart, tone: 'emerald' },
    { label: 'Customers', value: customers.toLocaleString(), icon: Users, tone: 'violet' },
  ];

  return (
    <div className="admin-product-shell">
      <div className="admin-product-header">
        <div>
          <p className="admin-kicker">Analytics</p>
          <h2>Reports</h2>
        </div>
      </div>

      <div className="admin-stats-grid">
        {cards.map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className="admin-stat-card">
            <div className={`icon-wrap ${tone}`}><Icon className="h-5 w-5" /></div>
            <div>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-[28px] border border-stone-200 bg-white/80 p-4 shadow-[0_18px_34px_-28px_rgba(48,33,24,0.55)]">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="admin-kicker !text-stone-500">Revenue</p>
            <h3 className="m-0 text-2xl font-black tracking-tight text-stone-900">Sales trend</h3>
          </div>
          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">7 DAYS</span>
        </div>

        {revenueChart.length > 0 ? (
          <div className="h-56 w-full">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
              <defs>
                <linearGradient id="salesAreaFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {[0, 25, 50, 75, 100].map((line) => (
                <line key={line} x1="0" y1={line} x2="100" y2={line} stroke="rgba(120, 90, 70, 0.12)" strokeWidth="0.7" />
              ))}

              <polyline
                points={`0,100 ${chartPoints} 100,100`}
                fill="url(#salesAreaFill)"
                stroke="none"
              />

              <polyline
                points={chartPoints}
                fill="none"
                stroke="#d97706"
                strokeWidth="2.2"
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              {revenueChart.map((entry: any, index: number) => {
                const x = (index / Math.max(revenueChart.length - 1, 1)) * 100;
                const y = 100 - (Number(entry.revenue || 0) / maxChartValue) * 78;

                return (
                  <g key={`${entry.date}-${index}`}>
                    <circle cx={x} cy={y} r="1.8" fill="#fff" stroke="#d97706" strokeWidth="1.2" />
                    <text x={x} y="99" textAnchor="middle" fontSize="4" fill="#6b5247">{new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</text>
                  </g>
                );
              })}
            </svg>
          </div>
        ) : (
          <div className="flex h-56 items-center justify-center rounded-2xl border border-dashed border-stone-200 bg-stone-50 text-sm text-stone-500">
            No revenue data available yet.
          </div>
        )}
      </div>

    </div>
  );
}
