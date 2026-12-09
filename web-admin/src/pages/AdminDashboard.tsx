import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate, Routes, Route } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '../services/dashboardService';
import { apiClient } from '../services/api';
import { useDashboardStore } from '../store/dashboardStore';
import { useAuthStore } from '../store/authStore';
import DashboardOverview from './admin/DashboardOverview';
import Products from './admin/Products';
import Categories from './admin/Categories';
import Employees from './admin/Employees';
import Riders from './admin/Riders';
import Orders from './admin/Orders';
import Reports from './admin/Reports';
import AnnouncementBanner from '../components/AnnouncementBanner';
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  Package,
  Settings,
  LogOut,
  Menu,
  X,
  Home,
  Store,
  Truck,
  Receipt,
  AlertTriangle,
  ShieldCheck,
} from 'lucide-react';

function AdminSettings() {
  return (
    <div className="admin-product-shell">
      <div className="admin-product-header">
        <div>
          <p className="admin-kicker">Workspace</p>
          <h2>Settings</h2>
        </div>
        <button className="admin-primary-btn">
          Save changes
        </button>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="icon-wrap amber"><Settings className="h-5 w-5" /></div>
          <div>
            <span>Store profile</span>
            <strong>Coffee Lang</strong>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="icon-wrap emerald"><ShieldCheck className="h-5 w-5" /></div>
          <div>
            <span>Security</span>
            <strong>Locked</strong>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="icon-wrap violet"><Home className="h-5 w-5" /></div>
          <div>
            <span>Branch</span>
            <strong>Live</strong>
          </div>
        </div>
      </div>

      <div className="admin-categories-layout">
        <section className="admin-categories-panel">
          <div className="admin-modal-header">
            <div>
              <p className="admin-kicker">Profile</p>
              <h3>Business details</h3>
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium text-stone-700">
                Store name
                <input
                  defaultValue="Coffee Lang"
                  className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-stone-700">
                Location
                <input
                  defaultValue="123 Brew Street, Downtown District, Manila"
                  className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100"
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium text-stone-700">
                Contact number
                <input
                  defaultValue="(63) 912 345 6789"
                  className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-stone-700">
                Currency
                <select defaultValue="PHP" className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100">
                  <option value="PHP">PHP</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-2 text-sm font-medium text-stone-700">
              Address
              <textarea
                defaultValue="123 Brew Street, Downtown District, Manila"
                rows={3}
                className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100"
              />
            </label>
          </div>
        </section>

        <aside className="admin-category-form-panel">
          <div className="admin-modal-header">
            <div>
              <p className="admin-kicker">Preferences</p>
              <h3>System setup</h3>
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <label className="flex items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-stone-50 p-3 text-sm text-stone-700">
              <span>Order notifications</span>
              <input type="checkbox" defaultChecked className="h-4 w-4 accent-amber-500" />
            </label>
            <label className="flex items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-stone-50 p-3 text-sm text-stone-700">
              <span>Auto-save inventory</span>
              <input type="checkbox" defaultChecked className="h-4 w-4 accent-amber-500" />
            </label>
            <label className="flex items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-stone-50 p-3 text-sm text-stone-700">
              <span>Dark mode</span>
              <input type="checkbox" className="h-4 w-4 accent-amber-500" />
            </label>
            <label className="flex items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-stone-50 p-3 text-sm text-stone-700">
              <span>Online order sync</span>
              <input type="checkbox" defaultChecked className="h-4 w-4 accent-amber-500" />
            </label>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, remoteAccess, exitRemoteAccess } = useAuthStore();
  const { stats, setStats, loading, setLoading } = useDashboardStore();
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const currentBranchId = Number(user?.branch_id ?? 1);

  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['admin-dashboard', currentBranchId],
    queryFn: () => dashboardService.getStats(currentBranchId),
    refetchInterval: 30000,
  });

  useEffect(() => {
    if (dashboardData?.data) {
      setStats(dashboardData.data);
    }
    setLoading(isLoading);
  }, [dashboardData, isLoading, setStats, setLoading]);

  const handleLogout = () => {
    if (remoteAccess?.active) {
      exitRemoteAccess();
      navigate('/super-admin/dashboard', { replace: true });
      return;
    }

    logout();
    navigate('/login', { replace: true });
  };

  const handleExitRemoteAccess = async () => {
    if (remoteAccess?.active) {
      try {
        await apiClient.post('/remote-access.php', {
          action: 'exit',
          branch_id: remoteAccess.branch_id,
          branch_name: remoteAccess.branch_name,
          admin_id: remoteAccess.admin_id,
          admin_name: remoteAccess.admin_name,
        });
      } catch (error) {
        console.warn('Remote access exit log failed', error);
      }
    }

    exitRemoteAccess();
    navigate('/super-admin/dashboard');
  };

  const navigation = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: Home },
    { name: 'Products', href: '/admin/products', icon: Package },
    { name: 'Categories', href: '/admin/categories', icon: Store },
    { name: 'Orders', href: '/admin/orders', icon: ShoppingBag },
    { name: 'Riders', href: '/admin/riders', icon: Truck },
    { name: 'Employees', href: '/admin/employees', icon: Users },
    { name: 'Reports', href: '/admin/reports', icon: Receipt },
  ];

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div className="app-shell min-h-screen bg-transparent text-stone-800">
      {/* Announcement Banner */}
      <AnnouncementBanner />
      <aside className={`sidebar-panel fixed inset-y-0 left-0 z-50 w-72 transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-full flex-col">
          <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500 text-[#2a1712] shadow-lg shadow-orange-500/20">
                <LayoutDashboard className="h-5 w-5" />
              </div>
              <div>
                <div className="text-lg font-black tracking-tight text-white">COFFEE LANG</div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-stone-400">Operations</div>
              </div>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-5">
            <div className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-stone-400">Menu</div>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all ${
                      isActive(item.href)
                        ? 'bg-gradient-to-r from-amber-400/20 to-orange-500/5 text-white shadow-lg shadow-orange-500/10 ring-1 ring-white/10'
                        : 'text-stone-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-white/10 p-4">
            <div className="mb-4 flex items-center gap-3 rounded-2xl bg-white/5 p-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-orange-500 text-[#2a1712] font-bold">
                {user?.first_name?.charAt(0) || 'A'}{user?.last_name?.charAt(0) || 'D'}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">{user?.first_name} {user?.last_name}</p>
                <p className="truncate text-[11px] capitalize text-stone-400">{user?.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-stone-200 transition hover:bg-white/10 hover:text-white"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-72' : 'ml-0'}`}>
        <header className="glass sticky top-0 z-30 flex h-20 items-center justify-between border-b border-stone-200/70 px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white/80 text-stone-700 transition hover:border-coffee-300 hover:text-coffee-700"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <div>
              <div className="text-[10px] uppercase tracking-[0.24em] text-stone-400">Overview</div>
              <h1 className="text-xl font-bold text-stone-900">
                {navigation.find((item) => isActive(item.href))?.name || 'Dashboard'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {remoteAccess?.active && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 px-3 py-2 text-left">
                <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-700">Super admin mode</div>
                <div className="text-xs text-stone-700">Branch: {remoteAccess.branch_name}</div>
                <div className="text-xs text-stone-700">Admin: {remoteAccess.admin_name || user?.first_name + ' ' + user?.last_name}</div>
              </div>
            )}
            <button className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-stone-200 bg-white/80 text-stone-700 transition hover:border-amber-300 hover:text-coffee-700">
              <AlertTriangle className="h-5 w-5" />
              {stats?.low_stock && stats.low_stock.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {stats.low_stock.length}
                </span>
              )}
            </button>
            {remoteAccess?.active && (
              <button
                type="button"
                onClick={handleExitRemoteAccess}
                className="rounded-xl border border-amber-200 bg-amber-100 px-3 py-2 text-sm font-semibold text-amber-800 transition hover:bg-amber-200"
              >
                Exit Remote Access
              </button>
            )}
          </div>
        </header>

        <main className="p-6 lg:p-8">
          <Routes>
            <Route path="/dashboard" element={<DashboardOverview />} />
            <Route path="/products" element={<Products />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/customers" element={<div className="panel-surface p-8 text-center text-stone-500">Customers Management</div>} />
            <Route path="/riders" element={<Riders />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
