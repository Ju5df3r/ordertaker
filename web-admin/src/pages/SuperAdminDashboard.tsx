import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, Routes, Route } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  LayoutDashboard,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  Users,
  Building2,
  Activity,
  UserCog,
  BellRing,
  Search,
  CircleDot,
  RefreshCw,
  BarChart3,
  Settings,
  Trash2,
} from 'lucide-react';
import { apiClient } from '../services/api';
import { useAuthStore } from '../store/authStore';
import BranchesMapPage from './BranchesMapPage';

interface LogEntry {
  id: number;
  user_id: number | null;
  user_type: string;
  action: string;
  entity_type?: string | null;
  entity_id?: number | null;
  description?: string | null;
  ip_address?: string | null;
  user_agent?: string | null;
  created_at: string;
  email?: string;
  first_name?: string;
  last_name?: string;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value || 0));

interface AppDialogState {
  title: string;
  message: string;
  okLabel?: string;
  cancelLabel?: string;
  showCancel?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
}

let setGlobalAppDialog: React.Dispatch<React.SetStateAction<AppDialogState | null>> | null = null;

function showAppDialog(title: string, message: string, options?: Partial<AppDialogState>) {
  if (!setGlobalAppDialog) return;
  setGlobalAppDialog({
    title,
    message,
    okLabel: 'OK',
    cancelLabel: 'Cancel',
    showCancel: false,
    ...options,
  });
}

const isOpenBranch = (branch: any) => {
  if (!branch) return false;
  return Number(branch.is_active ?? 1) !== 0 && branch.is_active !== false;
};

const hasActiveBranchAdmin = (branch: any, admins: any[] = []) =>
  admins.some((admin: any) => Number(admin.branch_id) === Number(branch.id) && admin.is_active !== false);

async function fetchSuperAdminData() {
  const [activity, admins, employees, branches, sales] = await Promise.all([
    apiClient.get('/super-admin.php?view=activity') as Promise<any>,
    apiClient.get('/super-admin.php?view=admins') as Promise<any>,
    apiClient.get('/super-admin.php?view=employees') as Promise<any>,
    apiClient.get('/branches.php') as Promise<any>,
    apiClient.get('/super-admin.php?view=sales') as Promise<any>,
  ]);

  const normalizedBranches = Array.isArray(branches?.data)
    ? branches.data.filter(
        (branch: any) => isOpenBranch(branch) && hasActiveBranchAdmin(branch, Array.isArray(admins?.data) ? admins.data : [])
      )
    : [];

  return {
    activity: Array.isArray(activity?.data) ? activity.data : [],
    admins: Array.isArray(admins?.data) ? admins.data : [],
    employees: Array.isArray(employees?.data) ? employees.data : [],
    branches: normalizedBranches,
    sales: sales?.data ?? { overall: { total_orders: 0, total_revenue: 0, today_sales: 0, cancelled_sales: 0 }, branches: [] },
  };
}

export default function SuperAdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, setRemoteAccess, token, superAdminSession } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState('');
  const [appDialog, setAppDialog] = useState<AppDialogState | null>(null);

  useEffect(() => {
    setGlobalAppDialog = setAppDialog;
    return () => {
      setGlobalAppDialog = null;
    };
  }, []);

  const { data, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ['super-admin-dashboard'],
    queryFn: fetchSuperAdminData,
    refetchInterval: 30000,
    staleTime: 0,
  });

  const filteredActivity = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return data?.activity ?? [];
    return (data?.activity ?? []).filter((log: LogEntry) => {
      const haystack = [
        log.email,
        log.first_name,
        log.last_name,
        log.user_type,
        log.action,
        log.description,
        log.ip_address,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [data, search]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navigation = [
    { name: 'Overview', href: '/super-admin/dashboard', icon: LayoutDashboard },
    { name: 'Sales Report', href: '/super-admin/sales-report', icon: BarChart3 },
    { name: 'Branch Admins', href: '/super-admin/admins', icon: UserCog },
    { name: 'Logs', href: '/super-admin/logs', icon: Activity },
    { name: 'Staff', href: '/super-admin/staff', icon: Users },
    { name: 'Branches Map', href: '/super-admin/branches-map', icon: Building2 },
    { name: 'Settings', href: '/super-admin/settings', icon: Settings },
  ];

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div className="app-shell min-h-screen bg-transparent text-stone-800">
      <aside className={`sidebar-panel fixed inset-y-0 left-0 z-50 w-72 transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-full flex-col">
          <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500 text-[#2a1712] shadow-lg shadow-orange-500/20">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="text-lg font-black tracking-tight text-white">COFFEE LANG</div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-stone-400">Super Admin</div>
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
                {user?.first_name?.charAt(0) || 'S'}{user?.last_name?.charAt(0) || 'A'}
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

      {appDialog && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1a1719]/70 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-md rounded-[28px] border border-white/10 bg-[#1c1a1d] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
            <div className="mb-3 text-xl font-black tracking-tight text-white">{appDialog.title}</div>
            <p className="whitespace-pre-line text-base leading-7 text-stone-200">{appDialog.message}</p>
            <div className="mt-6 flex justify-end gap-3">
              {appDialog.showCancel && (
                <button
                  type="button"
                  onClick={() => {
                    appDialog.onCancel?.();
                    setAppDialog(null);
                  }}
                  className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-stone-200 transition hover:bg-white/10"
                >
                  {appDialog.cancelLabel}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  appDialog.onConfirm?.();
                  setAppDialog(null);
                }}
                className="rounded-full bg-gradient-to-r from-violet-200 via-violet-100 to-indigo-200 px-6 py-2.5 text-sm font-bold text-[#20172a] transition hover:brightness-105"
              >
                {appDialog.okLabel}
              </button>
            </div>
          </div>
        </div>
      )}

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
              <div className="text-[10px] uppercase tracking-[0.24em] text-stone-400">Control center</div>
              <h1 className="text-xl font-bold text-stone-900">
                {navigation.find((item) => isActive(item.href))?.name || 'Overview'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => refetch()}
              className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/80 px-3 py-2 text-sm font-medium text-stone-700 transition hover:border-coffee-300 hover:text-coffee-700"
            >
              <RefreshCw className={`h-4 w-4 ${isRefetching ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <div className="flex items-center gap-3 rounded-full border border-stone-200 bg-white/80 px-3 py-2">
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="text-sm font-medium capitalize text-stone-600">{user?.role}</span>
            </div>
          </div>
        </header>

        <main className="p-6 lg:p-8">
          <Routes>
            <Route path="/dashboard" element={<OverviewPage data={data} isLoading={isLoading} />} />
            <Route path="/sales-report" element={<SalesReportPage data={data} isLoading={isLoading} />} />
            <Route path="/admins" element={<BranchAdminsPage admins={data?.admins ?? []} />} />
            <Route path="/branches-map" element={<BranchesMapPage />} />
            <Route path="/logs" element={<LogsPage logs={filteredActivity} isLoading={isLoading} search={search} setSearch={setSearch} />} />
            <Route path="/staff" element={<StaffPage employees={data?.employees ?? []} />} />
            <Route path="/settings" element={<SuperAdminSettingsPage />} />
            <Route path="*" element={<OverviewPage data={data} isLoading={isLoading} />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function OverviewPage({ data, isLoading }: { data?: any; isLoading: boolean }) {
  const navigate = useNavigate();
  const { user, setRemoteAccess, token } = useAuthStore();
  const [announcementText, setAnnouncementText] = useState('');
  const [announcementError, setAnnouncementError] = useState('');
  const [announcementSuccess, setAnnouncementSuccess] = useState('');
  const [announcementPage, setAnnouncementPage] = useState(1);

  // Fetch announcements from API
  const { data: announcementsData, refetch: refetchAnnouncements } = useQuery({
    queryKey: ['super-admin-announcements'],
    queryFn: () => apiClient.get('/announcements.php'),
    refetchInterval: 30000,
  });

  const announcementHistory = Array.isArray(announcementsData?.data) ? announcementsData.data : [];

  // Branch sales pagination
  const [branchSalesPage, setBranchSalesPage] = useState(1);
  const branchSalesPerPage = 4;
  const branchSales = data?.sales?.branches ?? [];
  const totalBranchSalesPages = Math.max(1, Math.ceil(branchSales.length / branchSalesPerPage));
  const displayedBranchSales = branchSales.slice(
    (branchSalesPage - 1) * branchSalesPerPage,
    branchSalesPage * branchSalesPerPage
  );

  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(announcementHistory.length / pageSize));
  const visibleAnnouncementHistory = announcementHistory.slice(
    (announcementPage - 1) * pageSize,
    announcementPage * pageSize
  );

  const handleAnnouncementSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = announcementText.trim();

    if (!trimmed) {
      setAnnouncementError('Please enter an announcement message.');
      setAnnouncementSuccess('');
      return;
    }

    try {
      await apiClient.post('/announcements.php', {
        message: trimmed,
        branch_id: null, // Send to all branches
      });

      setAnnouncementText('');
      setAnnouncementError('');
      setAnnouncementSuccess('Announcement sent to all branches successfully!');
      setAnnouncementPage(1);

      // Refresh the announcements list
      refetchAnnouncements();
    } catch (error: any) {
      setAnnouncementError(error?.response?.data?.message || 'Failed to send announcement');
      setAnnouncementSuccess('');
    }
  };

  const handleDeleteAnnouncement = async (id: number) => {
    try {
      await apiClient.delete(`/announcements.php?id=${id}`);
      refetchAnnouncements();
    } catch (error: any) {
      showAppDialog('Delete failed', error?.response?.data?.message || 'Failed to delete announcement');
    }
  };

  const metrics = [
    { label: 'Overall sales', value: formatCurrency(data?.sales?.overall?.total_revenue ?? 0), icon: Activity },
    { label: 'Total admins', value: data?.admins?.filter((item: any) => item.role === 'admin').length ?? 0, icon: Building2 },
    { label: 'Active employees', value: data?.employees?.filter((item: any) => item.is_active !== false).length ?? 0, icon: Users },
    { label: 'System logs', value: data?.activity?.length ?? 0, icon: BellRing },
  ];
  const todaySalesDateLabel = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  const handleBranchRemoteAccess = async (branch: any) => {
    const branchAdmin = (data?.admins ?? []).find((admin: any) => Number(admin.branch_id) === Number(branch.id) && admin.is_active !== false);
    if (!branchAdmin) {
      showAppDialog('No active branch admin', 'No active branch admin is assigned to this branch yet. Please create a branch admin first.');
      return;
    }

    const superAdminUser = user as any;
    const adminUser = {
      id: branchAdmin.user_id,
      email: branchAdmin.email,
      role: 'admin',
      first_name: branchAdmin.first_name,
      last_name: branchAdmin.last_name,
      phone: branchAdmin.phone || '',
      branch_id: Number(branch.id),
    } as any;

    setRemoteAccess(
      superAdminUser as any,
      adminUser,
      token || '',
      {
        active: true,
        branch_id: Number(branch.id),
        branch_name: branch.name,
        admin_id: branchAdmin.user_id,
        admin_name: `${branchAdmin.first_name} ${branchAdmin.last_name}`,
      }
    );

    try {
      await apiClient.post('/remote-access.php', {
        action: 'enter',
        branch_id: Number(branch.id),
        branch_name: branch.name,
        admin_id: branchAdmin.user_id,
        admin_name: `${branchAdmin.first_name} ${branchAdmin.last_name}`,
      });
    } catch (error) {
      console.warn('Remote access logging failed', error);
    }

    navigate('/admin/dashboard', { replace: true });
  };

  if (isLoading) return <div className="panel-surface p-6 text-stone-700">Loading super-admin dashboard...</div>;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="panel-surface p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-stone-500">{metric.label}</span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <metric.icon className="h-4 w-4" />
              </div>
            </div>
            <div className="text-3xl font-black text-stone-900">{metric.value}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="panel-surface p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-stone-500">Sales overview</p>
              <h2 className="mt-2 text-xl font-black text-stone-900">Overall sales</h2>
            </div>
            <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">
              {data?.sales?.overall?.total_orders ?? 0} orders
            </span>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Total revenue</p>
              <div className="mt-2 text-3xl font-black text-stone-900">
                {formatCurrency(data?.sales?.overall?.total_revenue ?? 0)}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">Today</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-400">{todaySalesDateLabel}</p>
                <div className="mt-2 text-xl font-black text-stone-900">
                  {formatCurrency(data?.sales?.overall?.today_sales ?? 0)}
                </div>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">Cancelled</p>
                <div className="mt-2 text-xl font-black text-stone-900">
                  {formatCurrency(data?.sales?.overall?.cancelled_sales ?? 0)}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="panel-surface p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-stone-500">Branch performance</p>
              <h2 className="mt-2 text-xl font-black text-stone-900">Branch sales</h2>
            </div>
            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-700">
              {branchSales.length} branches
            </span>
          </div>

          <div className="space-y-3">
            {displayedBranchSales.map((branch: any) => (
              <div key={branch.branch_id} className="rounded-2xl border border-stone-200 bg-stone-50 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-stone-900">{branch.branch_name}</p>
                    <p className="text-xs text-stone-500">{branch.order_count ?? 0} orders</p>
                  </div>
                  <span className="text-base font-black text-amber-700">
                    {formatCurrency(branch.branch_sales ?? 0)}
                  </span>
                </div>
              </div>
            ))}

            {!branchSales.length && (
              <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-4 text-sm text-stone-500">
                No sales yet for any branch.
              </div>
            )}
          </div>

          {totalBranchSalesPages > 1 && (
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-stone-200 pt-3">
              <button
                type="button"
                onClick={() => setBranchSalesPage((prev) => Math.max(1, prev - 1))}
                disabled={branchSalesPage === 1}
                className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-stone-600 transition disabled:cursor-not-allowed disabled:opacity-40"
              >
                Prev
              </button>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">
                Page {branchSalesPage} / {totalBranchSalesPages}
              </span>
              <button
                type="button"
                onClick={() => setBranchSalesPage((prev) => Math.min(totalBranchSalesPages, prev + 1))}
                disabled={branchSalesPage >= totalBranchSalesPages}
                className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-stone-600 transition disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="panel-surface p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-stone-500">Broadcast</p>
              <h2 className="mt-2 text-xl font-black text-stone-900">Announcement to all branches</h2>
            </div>
            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-700">
              {data?.branches?.length ?? 0} branches
            </span>
          </div>

          <form onSubmit={handleAnnouncementSubmit} className="space-y-4">
            <textarea
              value={announcementText}
              onChange={(event) => {
                setAnnouncementText(event.target.value);
                if (announcementError) setAnnouncementError('');
                if (announcementSuccess) setAnnouncementSuccess('');
              }}
              rows={3}
              placeholder="Write an update for all branches..."
              className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-amber-400 focus:bg-white"
            />

            {announcementError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {announcementError}
              </div>
            )}

            {announcementSuccess && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                {announcementSuccess}
              </div>
            )}

            <div className="flex items-center justify-between gap-3">
              <div className="text-xs uppercase tracking-[0.18em] text-stone-500">Visible to every branch</div>
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:brightness-110"
              >
                Send announcement
              </button>
            </div>
          </form>
        </div>

        <div className="panel-surface p-6">
          <div className="mb-5">
            <p className="text-sm uppercase tracking-[0.2em] text-stone-500">Recent</p>
            <h2 className="mt-2 text-xl font-black text-stone-900">Branch updates</h2>
          </div>

          <div className="space-y-3">
            {visibleAnnouncementHistory.map((item) => (
              <div key={item.id} className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm leading-6 text-stone-700 flex-1">{item.message}</p>
                  <button
                    type="button"
                    onClick={() => handleDeleteAnnouncement(item.id)}
                    className="shrink-0 rounded-lg p-1 hover:bg-red-100 transition"
                    title="Delete announcement"
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </button>
                </div>
                <div className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-500">
                  {new Date(item.created_at).toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-stone-200 pt-3">
            <button
              type="button"
              onClick={() => setAnnouncementPage((prev) => Math.max(1, prev - 1))}
              disabled={announcementPage === 1}
              className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-stone-600 transition disabled:cursor-not-allowed disabled:opacity-40"
            >
              Prev
            </button>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">
              Page {announcementPage} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setAnnouncementPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={announcementPage >= totalPages}
              className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-stone-600 transition disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <div className="panel-surface p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-stone-500">Remote access</p>
            <h2 className="mt-2 text-xl font-black text-stone-900">Manage branch dashboards</h2>
          </div>
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-700">{data?.branches?.length ?? 0} branches</span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {(data?.branches ?? []).filter((branch: any) => isOpenBranch(branch)).map((branch: any) => {
            const branchAdmin = (data?.admins ?? []).find((admin: any) => Number(admin.branch_id) === Number(branch.id) && admin.is_active !== false);
            const isBranchClosed = !branchAdmin || branch.is_active === false || Number(branch.is_active ?? 1) === 0;
            return (
              <div key={branch.id} className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-black tracking-tight text-stone-900 sm:text-lg">{branch.name}</p>
                    <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-500">Location</p>
                    <p className="mt-1 text-sm text-stone-600">{branch.address || branch.location || 'Branch address not set'}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${!isBranchClosed ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-200 text-stone-600'}`}>
                    {!isBranchClosed ? 'Active' : 'Closed'}
                  </span>
                </div>

                <div className="mt-4 space-y-2 border-t border-stone-200 pt-3 text-sm text-stone-600">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500">Admin</p>
                    <p className="mt-1 text-stone-700">{branchAdmin ? `${branchAdmin.first_name} ${branchAdmin.last_name}` : 'No admin assigned'}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500">Email</p>
                    <p className="mt-1 break-all text-stone-700">{branchAdmin?.email || 'No email available'}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleBranchRemoteAccess(branch)}
                  disabled={isBranchClosed}
                  className={`inline-flex w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold shadow-lg transition ${isBranchClosed ? 'cursor-not-allowed border border-stone-300 bg-stone-200 text-stone-500 shadow-none' : 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-orange-500/20 hover:brightness-110'}`}
                >
                  {isBranchClosed ? 'Branch Closed' : 'Access Branch Dashboard'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="panel-surface p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold text-stone-900">Recent system activity</h2>
            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">Live</span>
          </div>

          <div className="space-y-3">
            {(data?.activity ?? []).slice(0, 6).map((log: LogEntry) => (
              <div key={log.id} className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-stone-900">{log.action}</p>
                    <p className="mt-1 text-sm text-stone-600">{log.description || 'System event'}</p>
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-stone-600">
                    {log.user_type}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-3 text-xs text-stone-500">
                  <span>{log.email || 'Unknown user'}</span>
                  <span>{log.ip_address || 'N/A'}</span>
                  <span>{new Date(log.created_at).toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="panel-surface p-6">
          <h2 className="mb-5 text-xl font-bold text-stone-900">Branch administrators</h2>
          <div className="space-y-3">
            {(data?.admins ?? []).slice(0, 5).map((admin: any) => (
              <div key={admin.user_id} className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-stone-900">{admin.first_name} {admin.last_name}</p>
                    <p className="text-sm text-stone-500">{admin.email}</p>
                    <p className="text-xs text-stone-400">{admin.branch_name || 'No branch assigned'}</p>
                  </div>
                  <span className={`rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${admin.is_active !== false ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-200 text-stone-600'}`}>
                    {admin.is_active !== false ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function SuperAdminSettingsPage() {
  const { user, updateUser } = useAuthStore();
  const [form, setForm] = useState({
    first_name: user?.first_name ?? '',
    last_name: user?.last_name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    password: '',
    confirm_password: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!form.first_name.trim() || !form.last_name.trim() || !form.email.trim()) {
      setError('First name, last name, and email are required.');
      return;
    }

    const hasPasswordChange = form.password.trim().length > 0 || form.confirm_password.trim().length > 0;

    if (hasPasswordChange && form.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (hasPasswordChange && form.password !== form.confirm_password) {
      setError('Passwords do not match.');
      return;
    }

    if (hasPasswordChange && (!form.password.trim() || !form.confirm_password.trim())) {
      setError('Please fill in both password fields to change the password.');
      return;
    }

    setIsSaving(true);
    setError('');
    setSuccess('');

    try {
      const response = await apiClient.put('/profile.php', {
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password || undefined,
      }) as any;

      if (!response?.success) {
        throw new Error(response?.message || 'Profile update failed');
      }

      updateUser({
        email: form.email.trim(),
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        phone: form.phone.trim(),
      });

      setSuccess('Profile updated successfully.');
      setForm((prev) => ({ ...prev, password: '', confirm_password: '' }));
    } catch (err: any) {
      setError(err?.message || 'Unable to update profile.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="rounded-[28px] border border-stone-200 bg-[#f7f3ee] p-6 shadow-[0_12px_30px_rgba(87,63,42,0.08)] md:p-8">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-500">Account</p>
          <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] text-stone-900">Super admin settings</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              {success}
            </div>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-stone-700">First name</label>
              <input
                value={form.first_name}
                onChange={(event) => handleChange('first_name', event.target.value)}
                className="w-full rounded-2xl border border-stone-200 bg-[#f9f7f4] px-4 py-3 text-base text-stone-800 outline-none transition focus:border-amber-400 focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-stone-700">Last name</label>
              <input
                value={form.last_name}
                onChange={(event) => handleChange('last_name', event.target.value)}
                className="w-full rounded-2xl border border-stone-200 bg-[#f9f7f4] px-4 py-3 text-base text-stone-800 outline-none transition focus:border-amber-400 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-stone-700">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(event) => handleChange('email', event.target.value)}
              className="w-full rounded-2xl border border-stone-200 bg-[#f9f7f4] px-4 py-3 text-base text-stone-800 outline-none transition focus:border-amber-400 focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-stone-700">Phone</label>
            <input
              value={form.phone}
              onChange={(event) => handleChange('phone', event.target.value)}
              className="w-full rounded-2xl border border-stone-200 bg-[#f9f7f4] px-4 py-3 text-base text-stone-800 outline-none transition focus:border-amber-400 focus:bg-white"
            />
          </div>

          <div className="rounded-[22px] border border-stone-200 bg-[#f2efe9] p-5">
            <div className="mb-5">
              <p className="text-sm font-semibold text-stone-700">Change password</p>
              <p className="mt-1 text-xs text-stone-500">Leave blank if you only want to update your name or email.</p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-stone-700">New password</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(event) => handleChange('password', event.target.value)}
                  placeholder="Leave blank to keep current password"
                  className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-base text-stone-800 outline-none transition focus:border-amber-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-stone-700">Confirm password</label>
                <input
                  type="password"
                  value={form.confirm_password}
                  onChange={(event) => handleChange('confirm_password', event.target.value)}
                  placeholder="Repeat new password"
                  className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-base text-stone-800 outline-none transition focus:border-amber-400"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end pt-1">
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 text-base font-semibold text-white shadow-[0_10px_18px_rgba(245,125,32,0.28)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSaving ? 'Saving...' : 'Save changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function SalesReportPage({ data, isLoading }: { data?: any; isLoading: boolean }) {
  if (isLoading) return <div className="panel-surface p-6 text-stone-700">Loading sales report...</div>;

  const overall = data?.sales?.overall ?? { total_orders: 0, total_revenue: 0, today_sales: 0, cancelled_sales: 0 };
  const branches = data?.sales?.branches ?? [];
  const todaySalesDateLabel = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  const chartData = [...branches]
    .map((branch: any) => ({
      name: branch.branch_name || 'Branch',
      sales: Number(branch.branch_sales ?? 0),
      orders: Number(branch.order_count ?? 0),
    }))
    .sort((a, b) => b.sales - a.sales);

  // Pagination for sales report table
  const [salesReportPage, setSalesReportPage] = useState(1);
  const salesReportPerPage = 5;
  const totalSalesReportPages = Math.max(1, Math.ceil(branches.length / salesReportPerPage));
  const displayedBranches = branches.slice(
    (salesReportPage - 1) * salesReportPerPage,
    salesReportPage * salesReportPerPage
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="panel-surface p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-stone-500">Overall sales</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <Activity className="h-4 w-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-stone-900">{formatCurrency(overall.total_revenue)}</div>
        </div>

        <div className="panel-surface p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <span className="text-sm text-stone-500">Today</span>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-400">{todaySalesDateLabel}</div>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <BellRing className="h-4 w-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-stone-900">{formatCurrency(overall.today_sales)}</div>
        </div>

        <div className="panel-surface p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-stone-500">Cancelled</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
              <CircleDot className="h-4 w-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-stone-900">{formatCurrency(overall.cancelled_sales)}</div>
        </div>

        <div className="panel-surface p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-stone-500">Total orders</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
              <Building2 className="h-4 w-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-stone-900">{overall.total_orders}</div>
        </div>
      </div>

      <div className="panel-surface p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-stone-500">Performance</p>
            <h2 className="mt-2 text-xl font-black text-stone-900">Sales chart</h2>
          </div>
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-700">
            {branches.length} branches
          </span>
        </div>

        {chartData.length > 0 ? (
          <div className="mt-2 h-72 w-full rounded-2xl border border-stone-200 bg-stone-50 p-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
                <CartesianGrid stroke="#e7e5e4" strokeDasharray="4 4" vertical={false} />
                <XAxis
                  dataKey="name"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11, fill: '#78716c', fontWeight: 600 }}
                  tickFormatter={(value) =>
                    value && value.length > 10 ? `${value.slice(0, 10)}...` : value
                  }
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11, fill: '#78716c' }}
                  tickFormatter={(value) => `₱${Number(value).toLocaleString()}`}
                />
                <Tooltip
                  formatter={(value: number) => [formatCurrency(Number(value)), 'Sales']}
                  labelStyle={{ color: '#1c1917', fontWeight: 700 }}
                  contentStyle={{
                    borderRadius: 14,
                    border: '1px solid #e7e5e4',
                    backgroundColor: '#fffdf9',
                    boxShadow: '0 10px 30px rgba(120, 113, 108, 0.12)',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6, fill: '#f59e0b', stroke: '#fff', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-6 text-center text-sm text-stone-500">
            No sales chart data yet.
          </div>
        )}
      </div>

      <div className="panel-surface p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-stone-500">Performance</p>
            <h2 className="mt-2 text-xl font-black text-stone-900">Branch sales report</h2>
          </div>
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-700">
            {branches.length} branches
          </span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-stone-200">
          <table className="min-w-full divide-y divide-stone-200 text-left">
            <thead className="bg-stone-50">
              <tr>
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-stone-500">Branch</th>
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-stone-500">Orders</th>
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-stone-500">Sales</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 bg-white">
              {displayedBranches.map((branch: any) => (
                <tr key={branch.branch_id}>
                  <td className="px-4 py-3 text-sm font-semibold text-stone-800">{branch.branch_name}</td>
                  <td className="px-4 py-3 text-sm text-stone-600">{branch.order_count ?? 0}</td>
                  <td className="px-4 py-3 text-sm font-bold text-amber-700">{formatCurrency(branch.branch_sales ?? 0)}</td>
                </tr>
              ))}

              {!branches.length && (
                <tr>
                  <td colSpan={3} className="px-4 py-6 text-center text-sm text-stone-500">
                    No branch sales data available yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalSalesReportPages > 1 && (
          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setSalesReportPage((prev) => Math.max(1, prev - 1))}
              disabled={salesReportPage === 1}
              className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-stone-600 transition disabled:cursor-not-allowed disabled:opacity-40"
            >
              Prev
            </button>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">
              Page {salesReportPage} / {totalSalesReportPages}
            </span>
            <button
              type="button"
              onClick={() => setSalesReportPage((prev) => Math.min(totalSalesReportPages, prev + 1))}
              disabled={salesReportPage >= totalSalesReportPages}
              className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-stone-600 transition disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function MapLocationPicker({
  latitude,
  longitude,
  onLocationSelect,
}: {
  latitude?: number | string;
  longitude?: number | string;
  onLocationSelect: (lat: number, lng: number) => Promise<void>;
}) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    let cancelled = false;
    const start = Number(latitude ?? 14.5995);
    const end = Number(longitude ?? 120.9842);

    const loadLeaflet = async () => {
      if ((window as any).L) return;

      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(css);

      await new Promise<void>((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Leaflet failed to load'));
        document.body.appendChild(script);
      });
    };

    const initializeMap = async () => {
      if (!mapContainerRef.current || cancelled) return;

      await loadLeaflet();

      if (!mapContainerRef.current || cancelled || !(window as any).L) return;

      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }

      const map = (window as any).L.map(mapContainerRef.current, {
        zoomControl: true,
        attributionControl: true,
      }).setView([start, end], 13);

      mapRef.current = map;

      (window as any).L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);

      const marker = (window as any).L.marker([start, end], { draggable: true }).addTo(map);

      const handleMapSelection = async (lat: number, lng: number) => {
        marker.setLatLng([lat, lng]);
        await onLocationSelect(lat, lng);
      };

      marker.on('dragend', async () => {
        const position = marker.getLatLng();
        await handleMapSelection(position.lat, position.lng);
      });

      map.on('click', async (event: any) => {
        await handleMapSelection(event.latlng.lat, event.latlng.lng);
      });
    };

    initializeMap().catch(() => undefined);

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [latitude, longitude]);

  return <div className="mt-4 h-72 overflow-hidden rounded-2xl border border-stone-200 bg-stone-100" ref={mapContainerRef} />;
}

function BranchAdminsPage({ admins }: { admins: any[] }) {
  const navigate = useNavigate();
  const { user, token, setRemoteAccess } = useAuthStore();
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [showMapPicker, setShowMapPicker] = useState(false);
  const [draftAdmin, setDraftAdmin] = useState<any | null>(null);
  const [allBranches, setAllBranches] = useState<any[]>([]);
  const [newAdmin, setNewAdmin] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    phone: '',
    branch_name: '',
    location: '',
    latitude: '',
    longitude: '',
  });
  const [locationLoading, setLocationLoading] = useState(false);

  useEffect(() => {
    const fetchAllBranches = async () => {
      try {
        const response: any = await apiClient.get('/branches.php?status=all');
        setAllBranches(Array.isArray(response?.data) ? response.data : []);
      } catch (error) {
        console.warn('Failed to load all branches', error);
      }
    };

    fetchAllBranches();
  }, []);

  useEffect(() => {
    if (!admins.length) {
      setDraftAdmin(null);
      setSelectedId(null);
      return;
    }

    const nextAdmin = admins.find((admin) => admin.user_id === selectedId) ?? admins[0];
    setSelectedId((prev) => prev && admins.some((admin) => admin.user_id === prev) ? prev : nextAdmin.user_id);
    setDraftAdmin(nextAdmin ? { ...nextAdmin } : null);
  }, [admins, selectedId]);

  const selectedAdmin = draftAdmin ?? admins.find((admin) => admin.user_id === selectedId) ?? admins[0] ?? null;

  const applyDetectedLocation = async (latitude: number, longitude: number) => {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`,
      {
        headers: {
          'Accept-Language': 'en',
        },
      }
    );

    const data = await response.json();
    const readableLocation = [
      data?.address?.road,
      data?.address?.suburb,
      data?.address?.city,
      data?.address?.town,
      data?.address?.state,
      data?.address?.country,
    ].filter(Boolean).join(', ');

    setNewAdmin((prev) => ({
      ...prev,
      location: readableLocation || `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
      latitude: latitude.toFixed(6),
      longitude: longitude.toFixed(6),
    }));
  };

  const handleMapSelection = async (lat: number, lng: number) => {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`,
      {
        headers: {
          'Accept-Language': 'en',
        },
      }
    );

    const data = await response.json();
    const readableLocation = [
      data?.address?.road,
      data?.address?.suburb,
      data?.address?.city,
      data?.address?.town,
      data?.address?.state,
      data?.address?.country,
    ].filter(Boolean).join(', ');

    setNewAdmin((prev) => ({
      ...prev,
      location: readableLocation || `${lat.toFixed(6)}, ${lng.toFixed(6)}`,
      latitude: lat.toFixed(6),
      longitude: lng.toFixed(6),
    }));
  };

  const detectBranchLocation = () => {
    if (!navigator.geolocation) {
      showAppDialog('Location unavailable', 'Geolocation is not supported in this browser.');
      return;
    }

    setLocationLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        try {
          await applyDetectedLocation(latitude, longitude);
        } catch (error) {
          setNewAdmin((prev) => ({
            ...prev,
            location: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
            latitude: latitude.toFixed(6),
            longitude: longitude.toFixed(6),
          }));
        } finally {
          setLocationLoading(false);
        }
      },
      () => {
        setLocationLoading(false);
        showAppDialog('Location unavailable', 'Unable to detect your current location. Please enter the branch location manually.');
      },
      { enableHighAccuracy: true, timeout: 15000 }
    );
  };

  const handleCreateAdmin = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!newAdmin.first_name || !newAdmin.last_name || !newAdmin.email || !newAdmin.password) {
      showAppDialog('Required fields', 'Please complete all required fields');
      return;
    }

    if (!newAdmin.branch_name?.trim()) {
      showAppDialog('Branch required', 'Branch name is required');
      return;
    }

    const normalizedEmail = newAdmin.email.trim().toLowerCase();
    const emailAlreadyExists = admins.some((admin) => String(admin.email || '').trim().toLowerCase() === normalizedEmail);
    if (emailAlreadyExists) {
      showAppDialog('Email already exists', 'This admin email is already registered in the system. Please use a different email address.');
      return;
    }

    const hasLocationText = !!newAdmin.location?.trim();
    const hasCoordinateValues = !!newAdmin.latitude?.trim() && !!newAdmin.longitude?.trim();
    if (!hasLocationText && !hasCoordinateValues) {
      showAppDialog('Branch location required', 'Please enter a branch location or place a pin on the map before creating the branch.');
      return;
    }

    setBusyId(-1);
    try {
      const branchName = newAdmin.branch_name.trim();
      const locationValue = newAdmin.location?.trim();
      const finalBranchName = branchName;
      const finalLocation = locationValue || `${newAdmin.latitude?.trim() || ''}, ${newAdmin.longitude?.trim() || ''}`.trim() || branchName;
      const finalLatitude = newAdmin.latitude?.trim();
      const finalLongitude = newAdmin.longitude?.trim();
      const coordsMatch = finalLocation.match(/(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/);

      // Create branch first
      const branchResponse: any = await apiClient.post('/branches.php', {
        name: finalBranchName,
        code: finalBranchName.replace(/\s+/g, '-').toUpperCase().slice(0, 20) || `BR-${Date.now().toString().slice(-6)}`,
        address: finalLocation,
        location: finalLocation,
        latitude: finalLatitude ? Number(finalLatitude) : (coordsMatch ? Number(coordsMatch[1]) : null),
        longitude: finalLongitude ? Number(finalLongitude) : (coordsMatch ? Number(coordsMatch[2]) : null),
        phone: newAdmin.phone || '',
      });

      if (!branchResponse?.success || !branchResponse?.data?.id) {
        throw new Error('Failed to create branch');
      }

      const branchId = Number(branchResponse.data.id);

      // Create admin with the new branch
      await apiClient.post('/staff.php', {
        role: 'admin',
        branch_id: branchId,
        first_name: newAdmin.first_name,
        last_name: newAdmin.last_name,
        email: newAdmin.email,
        password: newAdmin.password,
        phone: newAdmin.phone,
        is_active: 1,
      });

      window.location.reload();
    } catch (error: any) {
      const message = error?.response?.status === 409
        ? 'This admin email is already registered in the system. Please use a different email address.'
        : error?.response?.data?.message || error?.message || 'Unable to create branch admin';

      showAppDialog('Create admin failed', message);
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleStatus = async (admin: any) => {
    setBusyId(admin.user_id);
    try {
      const nextStatus = admin.status === 'suspended' || admin.status === 'fired' ? 'active' : 'suspended';
      await apiClient.put('/staff.php', {
        user_id: admin.user_id,
        role: admin.role,
        email: admin.email,
        first_name: admin.first_name,
        last_name: admin.last_name,
        phone: admin.phone,
        is_active: nextStatus === 'active' ? 1 : 0,
        status: nextStatus,
      });
      setSelectedId(admin.user_id);
      window.location.reload();
    } catch (error: any) {
      showAppDialog('Update failed', error?.response?.data?.message || 'Unable to update admin status');
    } finally {
      setBusyId(null);
    }
  };

  const handleStaffStatusChange = async (employee: any, nextStatus: 'active' | 'suspended' | 'fired') => {
    const normalizedRole = String(employee.role || employee.role_label || 'rider').trim().toLowerCase();
    const updatedEmployee = {
      ...employee,
      status: nextStatus,
      is_active: nextStatus === 'active' ? 1 : 0,
    };

    setBusyId(employee.user_id);
    setStaffList((prev) => prev.map((item) => item.user_id === employee.user_id ? updatedEmployee : item));

    try {
      await apiClient.put('/staff.php', {
        user_id: employee.user_id,
        role: normalizedRole,
        email: employee.email,
        first_name: employee.first_name,
        last_name: employee.last_name,
        phone: employee.phone,
        is_active: nextStatus === 'active' ? 1 : 0,
        status: nextStatus,
      });
      window.location.reload();
    } catch (error: any) {
      setStaffList((prev) => prev.map((item) => item.user_id === employee.user_id ? employee : item));
      showAppDialog('Staff status update failed', error?.response?.data?.message || 'Unable to update staff status');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (admin: any) => {
    showAppDialog(
      'Deactivate admin?',
      `Deactivate ${admin.first_name} ${admin.last_name}?`,
      {
        okLabel: 'Yes, deactivate',
        cancelLabel: 'Cancel',
        showCancel: true,
        onConfirm: async () => {
          setBusyId(admin.user_id);
          try {
            await apiClient.delete(`/staff.php?id=${admin.user_id}`);
            setSelectedId(null);
            window.location.reload();
          } catch (error: any) {
            showAppDialog('Deactivate failed', error?.response?.data?.message || 'Unable to deactivate admin');
          } finally {
            setBusyId(null);
          }
        },
      }
    );
  };

  const handleToggleBranchStatus = async (branch: any, nextActive: boolean) => {
    try {
      setBusyId(branch.id);
      await apiClient.put('/branches.php', {
        id: branch.id,
        is_active: nextActive ? 1 : 0,
      });
      const response: any = await apiClient.get('/branches.php?status=all');
      setAllBranches(Array.isArray(response?.data) ? response.data : []);
      window.location.reload();
    } catch (error: any) {
      showAppDialog('Branch status failed', error?.response?.data?.message || 'Unable to update branch status');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteBranch = async (branch: any) => {
    showAppDialog(
      'Delete branch?',
      `This will close ${branch.name} and mark it as inactive in the system logs.`,
      {
        okLabel: 'Yes, close branch',
        cancelLabel: 'Cancel',
        showCancel: true,
        onConfirm: async () => {
          setBusyId(branch.id);
          try {
            await apiClient.delete(`/branches.php?id=${branch.id}`);
            const response: any = await apiClient.get('/branches.php?status=all');
            setAllBranches(Array.isArray(response?.data) ? response.data : []);
            window.location.reload();
          } catch (error: any) {
            showAppDialog('Delete failed', error?.response?.data?.message || 'Unable to close branch');
          } finally {
            setBusyId(null);
          }
        },
      }
    );
  };

  const handleRemoteAccess = (admin: any) => {
    if (!admin) return;

    if (!admin.branch_id) {
      showAppDialog('Branch assignment missing', 'This admin is not assigned to any branch. Please assign them to a branch first.');
      return;
    }

    const remoteAdmin = {
      id: admin.user_id,
      email: admin.email,
      role: 'admin',
      first_name: admin.first_name,
      last_name: admin.last_name,
      phone: admin.phone || '',
      branch_id: Number(admin.branch_id),
    } as any;

    setRemoteAccess(
      user as any,
      remoteAdmin,
      token || '',
      {
        active: true,
        branch_id: Number(admin.branch_id),
        branch_name: admin.branch_name || 'Branch dashboard',
        admin_id: admin.user_id,
        admin_name: `${admin.first_name} ${admin.last_name}`,
      }
    );

    navigate('/admin/dashboard', { replace: true });
  };

  return (
    <div className="space-y-6">
      <div className="panel-surface p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-stone-500">Branch operations</p>
            <h2 className="mt-2 text-2xl font-black text-stone-900">Branch admins</h2>
          </div>
          <div className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
            {admins.length} total
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <form onSubmit={handleCreateAdmin} className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-black text-stone-900">Add branch admin</h3>
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-700">Create</span>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <input
                  value={newAdmin.first_name}
                  onChange={(e) => setNewAdmin((prev) => ({ ...prev, first_name: e.target.value }))}
                  placeholder="First name"
                  className="rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-amber-400"
                  required
                />
                <input
                  value={newAdmin.last_name}
                  onChange={(e) => setNewAdmin((prev) => ({ ...prev, last_name: e.target.value }))}
                  placeholder="Last name"
                  className="rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-amber-400"
                  required
                />
                <input
                  type="email"
                  value={newAdmin.email}
                  onChange={(e) => setNewAdmin((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="Email"
                  className="rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-amber-400"
                  required
                />
                <input
                  type="password"
                  value={newAdmin.password}
                  onChange={(e) => setNewAdmin((prev) => ({ ...prev, password: e.target.value }))}
                  placeholder="Password"
                  className="rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-amber-400"
                  required
                />
                <input
                  value={newAdmin.phone}
                  onChange={(e) => setNewAdmin((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder="Phone"
                  className="rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-amber-400 md:col-span-2"
                />
                <label className="flex flex-col gap-2 text-sm font-medium text-stone-700">
                  Branch Name
                  <input
                    value={newAdmin.branch_name}
                    onChange={(e) => setNewAdmin((prev) => ({ ...prev, branch_name: e.target.value }))}
                    placeholder="Enter branch name"
                    className="rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-amber-400"
                    required
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm font-medium text-stone-700">
                  Location
                  <div className="flex gap-2">
                    <input
                      value={newAdmin.location}
                      onChange={(e) => setNewAdmin((prev) => ({ ...prev, location: e.target.value }))}
                      placeholder="Street / area / landmark"
                      className="flex-1 rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-amber-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowMapPicker((prev) => !prev)}
                      className="rounded-xl bg-stone-900 px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {showMapPicker ? 'Hide map' : 'Pin map'}
                    </button>
                    <button
                      type="button"
                      onClick={detectBranchLocation}
                      disabled={locationLoading}
                      className="rounded-xl bg-amber-500 px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {locationLoading ? 'Detecting...' : 'Detect GPS'}
                    </button>
                  </div>
                </label>

                {showMapPicker && (
                  <div className="md:col-span-2">
                    <MapLocationPicker
                      latitude={newAdmin.latitude || undefined}
                      longitude={newAdmin.longitude || undefined}
                      onLocationSelect={handleMapSelection}
                    />
                  </div>
                )}

                <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto] md:col-span-2">
                  <label className="flex flex-col gap-2 text-sm font-medium text-stone-700">
                    Latitude
                    <input
                      type="number"
                      step="any"
                      value={newAdmin.latitude}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewAdmin((prev) => ({ ...prev, latitude: e.target.value }))}
                      placeholder="8.481700"
                      className="rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-amber-400"
                    />
                  </label>

                  <label className="flex flex-col gap-2 text-sm font-medium text-stone-700">
                    Longitude
                    <input
                      type="number"
                      step="any"
                      value={newAdmin.longitude}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewAdmin((prev) => ({ ...prev, longitude: e.target.value }))}
                      placeholder="124.646700"
                      className="rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-900 outline-none transition focus:border-amber-400"
                    />
                  </label>

                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={detectBranchLocation}
                      disabled={locationLoading}
                      className="w-full rounded-xl bg-amber-500 px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {locationLoading ? 'Detecting...' : 'Detect GPS'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={busyId !== null}
                  className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {busyId === -1 ? 'Creating...' : 'Create admin'}
                </button>
              </div>
            </form>

            <div className="mt-6 space-y-4 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-4 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Branch status</p>
                  <h3 className="mt-2 text-lg font-black text-stone-900">Active branches</h3>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">
                  {allBranches.filter((branch: any) => Number(branch.is_active ?? 1) !== 0 && branch.is_active !== false).length}
                </span>
              </div>
              <div className="space-y-3">
                {allBranches.filter((branch: any) => Number(branch.is_active ?? 1) !== 0 && branch.is_active !== false).length === 0 ? (
                  <div className="rounded-xl border border-dashed border-emerald-200 bg-emerald-50/60 p-3 text-sm text-stone-600">No active branches.</div>
                ) : (
                  allBranches
                    .filter((branch: any) => Number(branch.is_active ?? 1) !== 0 && branch.is_active !== false)
                    .map((branch: any) => (
                      <div key={branch.id} className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-white p-3 shadow-sm">
                        <div>
                          <p className="font-semibold text-stone-900">{branch.name}</p>
                          <p className="text-xs text-stone-500">{branch.location || branch.address || 'No location set'}</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleBranchStatus(branch, false)}
                            disabled={busyId === branch.id}
                            className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700 transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {busyId === branch.id ? 'Working...' : 'Deactivate'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteBranch(branch)}
                            disabled={busyId === branch.id}
                            className="rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))
                )}
              </div>
            </div>

            <div className="mt-6 space-y-4 rounded-2xl border border-stone-200 bg-gradient-to-br from-stone-50 to-white p-4 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">Inactive</p>
                  <h3 className="mt-2 text-lg font-black text-stone-900">Deactivated branches</h3>
                </div>
                <span className="rounded-full bg-stone-200 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-stone-700">
                  {allBranches.filter((branch: any) => Number(branch.is_active ?? 1) === 0 || branch.is_active === false).length}
                </span>
              </div>
              <div className="space-y-3">
                {allBranches.filter((branch: any) => Number(branch.is_active ?? 1) === 0 || branch.is_active === false).length === 0 ? (
                  <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50 p-3 text-sm text-stone-500">No deactivated branches.</div>
                ) : (
                  allBranches
                    .filter((branch: any) => Number(branch.is_active ?? 1) === 0 || branch.is_active === false)
                    .map((branch: any) => (
                      <div key={branch.id} className="flex items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-stone-100/70 p-3 shadow-sm">
                        <div>
                          <p className="font-semibold text-stone-700">{branch.name}</p>
                          <p className="text-xs text-stone-500">Deactivated • not accepting orders</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleBranchStatus(branch, true)}
                            disabled={busyId === branch.id}
                            className="rounded-xl bg-emerald-600 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {busyId === branch.id ? 'Working...' : 'Reactivate'}
                          </button>
                        </div>
                      </div>
                    ))
                )}
              </div>
            </div>

            {admins.map((admin: any) => {
              const isSelected = selectedAdmin?.user_id === admin.user_id;
              return (
                <div
                  key={admin.user_id}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    setSelectedId(admin.user_id);
                    setEditMode(false);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedId(admin.user_id);
                      setEditMode(false);
                    }
                  }}
                  className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? 'border-amber-400 bg-amber-50 shadow-md shadow-amber-100'
                      : 'border-stone-200 bg-stone-50 hover:border-stone-300 hover:bg-white'
                  }`}
                >
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-lg font-bold text-stone-900">{admin.first_name} {admin.last_name}</p>
                      <p className="text-sm text-stone-600">{admin.email}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-stone-600">
                      <span>{admin.phone || 'No phone'}</span>
                      <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-stone-700">{admin.role}</span>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${admin.is_active !== false ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-200 text-stone-700'}`}>
                        {admin.is_active !== false ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5">
            {selectedAdmin ? (
              <>
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">Selected admin</p>
                    <h3 className="mt-2 text-xl font-black text-stone-900">{selectedAdmin.first_name} {selectedAdmin.last_name}</h3>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${selectedAdmin.status === 'fired' ? 'bg-red-100 text-red-700' : selectedAdmin.status === 'suspended' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                    {selectedAdmin.status === 'fired' ? 'Fired' : selectedAdmin.status === 'suspended' ? 'Suspended' : selectedAdmin.is_active !== false ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <div className="space-y-2 text-sm text-stone-600">
                  <p><strong className="text-stone-900">Email:</strong> {selectedAdmin.email}</p>
                  <p><strong className="text-stone-900">Phone:</strong> {selectedAdmin.phone || 'Not provided'}</p>
                  <p><strong className="text-stone-900">Role:</strong> {selectedAdmin.role}</p>
                  <p><strong className="text-stone-900">Status:</strong> {selectedAdmin.status === 'fired' ? 'Fired' : selectedAdmin.status === 'suspended' ? 'Suspended' : 'Active'}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleRemoteAccess(selectedAdmin);
                    }}
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
                  >
                    Remote access
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setEditMode((value) => !value);
                    }}
                    className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600"
                  >
                    {editMode ? 'Close edit' : 'Edit'}
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleStaffStatusChange(selectedAdmin, selectedAdmin.status === 'suspended' || selectedAdmin.status === 'fired' ? 'active' : 'suspended');
                    }}
                    disabled={busyId === selectedAdmin.user_id}
                    className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700 transition hover:bg-amber-100"
                  >
                    {busyId === selectedAdmin.user_id ? 'Updating...' : selectedAdmin.status === 'suspended' || selectedAdmin.status === 'fired' ? 'Reactivate' : 'Suspend'}
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleStaffStatusChange(selectedAdmin, 'fired');
                    }}
                    disabled={busyId === selectedAdmin.user_id}
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                  >
                    {busyId === selectedAdmin.user_id ? 'Working...' : 'Fire'}
                  </button>
                </div>

                {editMode && (
                  <div className="mt-5 rounded-2xl border border-stone-200 bg-white p-4">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-500">Quick edit</p>
                    <div className="space-y-3">
                      <input
                        value={selectedAdmin.first_name || ''}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          const value = e.target.value;
                          setDraftAdmin((prev: any) => prev ? { ...prev, first_name: value } : prev);
                        }}
                        className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-800 outline-none focus:border-amber-400"
                        placeholder="First name"
                      />
                      <input
                        value={selectedAdmin.last_name || ''}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          const value = e.target.value;
                          setDraftAdmin((prev: any) => prev ? { ...prev, last_name: value } : prev);
                        }}
                        className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-800 outline-none focus:border-amber-400"
                        placeholder="Last name"
                      />
                      <input
                        value={selectedAdmin.phone || ''}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          const value = e.target.value;
                          setDraftAdmin((prev: any) => prev ? { ...prev, phone: value } : prev);
                        }}
                        className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-800 outline-none focus:border-amber-400"
                        placeholder="Phone number"
                      />
                      <button
                        type="button"
                        onClick={async () => {
                          setBusyId(selectedAdmin.user_id);
                          try {
                            await apiClient.put('/staff.php', {
                              user_id: selectedAdmin.user_id,
                              role: selectedAdmin.role,
                              email: selectedAdmin.email,
                              first_name: selectedAdmin.first_name,
                              last_name: selectedAdmin.last_name,
                              phone: selectedAdmin.phone,
                              is_active: selectedAdmin.is_active,
                            });
                            window.location.reload();
                          } catch (error: any) {
                            showAppDialog('Save failed', error?.response?.data?.message || 'Unable to save admin changes');
                          } finally {
                            setBusyId(null);
                          }
                        }}
                        className="w-full rounded-xl bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-700"
                      >
                        {busyId === selectedAdmin.user_id ? 'Saving...' : 'Save changes'}
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-stone-500">Select an admin to manage.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function LogsPage({ logs, isLoading, search, setSearch }: { logs: LogEntry[]; isLoading: boolean; search: string; setSearch: (value: string) => void; }) {
  return (
    <div className="space-y-6">
      <div className="panel-surface p-6">
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-stone-500">Monitoring</p>
            <h2 className="mt-2 text-2xl font-black text-stone-900">System logs</h2>
          </div>
          <label className="relative block w-full max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by user, action, IP..."
              className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-3 text-sm text-stone-900 outline-none transition focus:border-amber-400 focus:bg-white"
            />
          </label>
        </div>

        {isLoading ? (
          <div className="text-stone-700">Loading activity logs...</div>
        ) : (
          <div className="space-y-3">
            {logs.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 px-6 py-16 text-center text-stone-500">
                No logs found for the current filter.
              </div>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-sm font-bold text-stone-900">{log.action}</p>
                      <p className="mt-1 text-sm text-stone-600">{log.description || 'System event'}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-600">
                      <span className="rounded-full bg-white px-2 py-1">{log.user_type}</span>
                      <span className="rounded-full bg-white px-2 py-1">{log.ip_address || 'N/A'}</span>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-stone-500">
                    <span>{log.email || 'Unknown user'}</span>
                    <span>{log.first_name || ''} {log.last_name || ''}</span>
                    <span>{new Date(log.created_at).toLocaleString()}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function StaffPage({ employees }: { employees: any[] }) {
  const { token, user } = useAuthStore();
  const [busyId, setBusyId] = useState<number | null>(null);
  const [staffList, setStaffList] = useState<any[]>(employees);

  useEffect(() => {
    setStaffList(employees);
  }, [employees]);

  const handleStaffStatusChange = async (employee: any, nextStatus: 'active' | 'suspended' | 'fired') => {
    const normalizedRole = String(employee.role || employee.role_label || 'rider').trim().toLowerCase();
    const updatedEmployee = {
      ...employee,
      status: nextStatus,
      is_active: nextStatus === 'active' ? 1 : 0,
    };

    setBusyId(employee.user_id);
    setStaffList((prev) => prev.map((item) => item.user_id === employee.user_id ? updatedEmployee : item));

    try {
      await apiClient.put('/staff.php', {
        user_id: employee.user_id,
        role: normalizedRole,
        email: employee.email,
        first_name: employee.first_name,
        last_name: employee.last_name,
        phone: employee.phone,
        branch_id: employee.branch_id,
        is_active: nextStatus === 'active' ? 1 : 0,
        status: nextStatus,
      });
      window.location.reload();
    } catch (error: any) {
      setStaffList((prev) => prev.map((item) => item.user_id === employee.user_id ? employee : item));
      showAppDialog('Staff status update failed', error?.response?.data?.message || 'Unable to update staff status');
    } finally {
      setBusyId(null);
    }
  };

  const buildResumeUrl = (resumeFile?: string) => {
    if (!resumeFile) return null;
    if (resumeFile.startsWith('http')) return resumeFile;

    const normalized = resumeFile.trim().replace(/\\/g, '/');
    const fileName = normalized.split('/').pop() || normalized;
    return `${window.location.origin}/api/resume.php?file=${encodeURIComponent(fileName)}`;
  };

  const handleResumeUpload = async (employee: any, file: File | null) => {
    if (!file) return;

    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!ext || !['pdf', 'doc', 'docx'].includes(ext)) {
      showAppDialog('Unsupported file', 'Please upload a PDF, DOC, or DOCX resume file.');
      return;
    }

    const formData = new FormData();
    formData.append('resume', file);
    formData.append('user_id', String(employee.user_id));
    formData.append('role', String(employee.role || 'rider'));

    try {
      const response = await fetch('/api/resume-upload.php', {
        method: 'POST',
        headers: {
          Authorization: token ? `Bearer ${token}` : '',
        },
        body: formData,
      });

      const result = await response.json();
      if (!response.ok || !result?.success) {
        throw new Error(result?.message || 'Resume upload failed');
      }

      const resumePath = result?.data?.path ?? null;
      const resumeName = result?.data?.name ?? file.name;

      await apiClient.put('/staff.php', {
        user_id: employee.user_id,
        role: employee.role,
        email: employee.email,
        first_name: employee.first_name,
        last_name: employee.last_name,
        phone: employee.phone,
        branch_id: employee.branch_id,
        is_active: employee.is_active !== false ? 1 : 0,
        resume_file: resumePath,
        resume_name: resumeName,
      });

      window.location.reload();
    } catch (error: any) {
      showAppDialog('Resume upload failed', error?.message || 'Unable to upload resume document.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="panel-surface p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-stone-500">Workforce</p>
            <h2 className="mt-2 text-2xl font-black text-stone-900">All employees</h2>
          </div>
          <div className="rounded-full bg-stone-900 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.24em] text-stone-100 shadow-sm">
            {employees.length} STAFF
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {staffList.map((employee: any) => {
            const resumeUrl = buildResumeUrl(employee.resume_file);
            return (
              <div key={employee.user_id} className="rounded-2xl border border-stone-200 bg-stone-50 p-4 shadow-sm transition hover:border-stone-300 hover:bg-white">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-lg font-bold text-stone-900">{employee.first_name || 'Unknown'} {employee.last_name || ''}</p>
                    <p className="text-sm text-stone-600">{employee.email || 'No email'}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${employee.status === 'fired' ? 'bg-red-100 text-red-700' : employee.status === 'suspended' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                    {employee.status === 'fired' ? 'Fired' : employee.status === 'suspended' ? 'Suspended' : employee.is_active !== false ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <div className="mt-4 space-y-2 text-sm text-stone-600">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-stone-200 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-stone-700">{employee.role_label || employee.role}</span>
                    {employee.branch_name && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-700">{employee.branch_name}</span>
                    )}
                  </div>

                  <div className="grid gap-1 md:grid-cols-2">
                    <p><span className="font-semibold text-stone-800">Phone:</span> {employee.phone || 'N/A'}</p>
                    <p><span className="font-semibold text-stone-800">Role:</span> {employee.role_label || employee.role}</p>
                    {employee.employee_id && <p><span className="font-semibold text-stone-800">Employee ID:</span> {employee.employee_id}</p>}
                    {employee.branch_name && <p><span className="font-semibold text-stone-800">Branch:</span> {employee.branch_name}</p>}
                    {employee.is_online !== undefined && (
                      <p><span className="font-semibold text-stone-800">Status:</span> {employee.is_online ? 'Online' : 'Offline'}</p>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2 pt-2 border-t border-stone-200">
                    {employee.status !== 'fired' && (
                      <button
                        type="button"
                        onClick={(event) => {
                          event.preventDefault();
                          event.stopPropagation();
                          handleStaffStatusChange(employee, 'suspended');
                        }}
                        disabled={busyId === employee.user_id}
                        className="pointer-events-auto rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700 transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {busyId === employee.user_id ? 'Working...' : 'Suspend'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        handleStaffStatusChange(employee, employee.status === 'fired' ? 'active' : 'fired');
                      }}
                      disabled={busyId === employee.user_id}
                      className="pointer-events-auto rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {busyId === employee.user_id ? 'Working...' : employee.status === 'fired' ? 'Rehire' : 'Fire'}
                    </button>
                    {resumeUrl ? (
                      <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl bg-sky-600 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-sky-700"
                      >
                        View resume
                      </a>
                    ) : (
                      <span className="rounded-xl border border-dashed border-stone-300 bg-stone-100 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-stone-500">
                        No resume
                      </span>
                    )}

                    <label className="cursor-pointer rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-stone-700 transition hover:border-stone-400 hover:bg-stone-50">
                      Upload resume
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(event) => {
                          const file = event.target.files?.[0] ?? null;
                          if (file) {
                            handleResumeUpload(employee, file);
                          }
                          event.target.value = '';
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
