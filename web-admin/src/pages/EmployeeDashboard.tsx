import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Routes, Route, Navigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../store/authStore';
import { apiClient } from '../services/api';
import { productsService } from '../services/productsService';
import {
  ShoppingBag,
  CheckCircle,
  Clock,
  LogOut,
  Menu,
  X,
  Coffee,
  PackageSearch,
  BellRing,
  Search,
  AlertTriangle,
  Eye,
  Calendar,
  User,
  MapPin,
  ChevronDown,
} from 'lucide-react';

export default function EmployeeDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = React.useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navigation = [
    { name: 'Menu', href: '/employee/menu', icon: PackageSearch },
    { name: 'Orders', href: '/employee/orders', icon: ShoppingBag },
    { name: 'Status', href: '/employee/status', icon: CheckCircle },
    { name: 'History', href: '/employee/history', icon: Clock },
  ];

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div className="app-shell min-h-screen bg-transparent text-stone-800">
      <aside className={`sidebar-panel fixed inset-y-0 left-0 z-50 w-72 transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-full flex-col">
          <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500 text-[#2a1712] shadow-lg shadow-orange-500/20">
                <Coffee className="h-5 w-5" />
              </div>
              <div>
                <div className="text-lg font-black tracking-tight text-white">COFFEE LANG</div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-stone-400">Crew</div>
              </div>
            </div>
          </div>

          <div className="px-4 py-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-stone-200">
              <p className="text-[10px] uppercase tracking-[0.24em] text-stone-400">Employee Portal</p>
              <p className="mt-1 font-semibold capitalize text-white">{user?.role}</p>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-2">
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
              <div className="text-[10px] uppercase tracking-[0.24em] text-stone-400">Workspace</div>
              <h1 className="text-xl font-bold text-stone-900">
                {navigation.find((item) => isActive(item.href))?.name || 'Menu'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-full border border-stone-200 bg-white/80 px-3 py-2">
            <div className={`h-2.5 w-2.5 rounded-full ${user?.role === 'rider' ? 'bg-green-500' : 'bg-blue-500'}`} />
            <span className="text-sm font-medium capitalize text-stone-600">{user?.role}</span>
          </div>
        </header>

        <main className="p-6 lg:p-8">
          <Routes>
            <Route path="/dashboard" element={<Navigate to="/employee/menu" replace />} />
            <Route path="/menu" element={<EmployeeMenu />} />
            <Route path="/orders" element={<EmployeeOrders />} />
            <Route path="/status" element={<EmployeeStatus />} />
            <Route path="/history" element={<EmployeeHistory />} />
            <Route path="*" element={<Navigate to="/employee/menu" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function EmployeeMenu() {
  const { user } = useAuthStore();
  const branchId = Number(user?.branch_id ?? 1);
  const lowStockThreshold = 10;
  const [search, setSearch] = useState('');
  const [reportedIds, setReportedIds] = useState<number[]>([]);

  const { data, isLoading } = useQuery({
    queryKey: ['cashier-menu', branchId],
    queryFn: () => productsService.getAll({ branch_id: branchId }),
  });

  const products = Array.isArray(data?.data) ? data.data : [];

  const reportMutation = useMutation({
    mutationFn: (payload: any) => apiClient.post('/announcements.php', payload),
    onSuccess: (_, variables) => {
      setReportedIds((prev) => (variables?.productId ? [...new Set([...prev, Number(variables.productId)])] : prev));
    },
  });

  const filteredProducts = products.filter((product: any) => {
    const term = search.trim().toLowerCase();
    if (!term) return true;
    return (product.name || '').toLowerCase().includes(term) || (product.description || '').toLowerCase().includes(term);
  });

  const handleReportLowStock = (product: any) => {
    const stock = Number(product.stock ?? product.quantity ?? 0);
    if (stock > lowStockThreshold) {
      return;
    }

    const payload = {
      branch_id: branchId,
      message: `Low stock alert: ${product.name} has only ${stock} units left in this branch. Please restock immediately.`,
      productId: Number(product.id),
    };

    reportMutation.mutate(payload);
  };

  return (
    <div className="space-y-6">
      <div className="panel-surface p-6">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-stone-400">Inventory</p>
            <h2 className="text-2xl font-bold text-stone-900">Product Menu</h2>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-600">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-amber-500" />
            Low stock threshold: {lowStockThreshold}
          </div>
        </div>

        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-stone-200 bg-stone-50 px-3 py-2">
          <Search className="h-4 w-4 text-stone-500" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products"
            className="w-full border-0 bg-transparent text-sm text-stone-700 outline-none placeholder:text-stone-400"
          />
        </div>

        {reportMutation.isError && (
          <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            Failed to send the low-stock alert.
          </div>
        )}

        {isLoading ? (
          <div className="rounded-3xl border border-dashed border-stone-200 bg-stone-50 px-6 py-16 text-center text-stone-500">
            Loading products...
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-stone-200 bg-stone-50 px-6 py-16 text-center text-stone-500">
            <PackageSearch className="mx-auto mb-4 h-16 w-16 text-stone-300" />
            <p>No products found in this branch.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product: any) => {
              const stock = Number(product.stock ?? product.quantity ?? 0);
              const isLowStock = stock <= lowStockThreshold;
              const isReported = reportedIds.includes(Number(product.id));

              return (
                <div key={product.id} className="rounded-3xl border border-stone-200 bg-stone-50 p-4 shadow-sm">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${
                      isLowStock ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {isLowStock ? 'Low stock' : 'In stock'}
                    </span>
                    <span className="text-sm font-semibold text-stone-700">{stock} left</span>
                  </div>

                  <h3 className="text-lg font-bold text-stone-900">{product.name}</h3>
                  <p className="mt-2 text-sm text-stone-600 line-clamp-3">
                    {product.description || 'No description available.'}
                  </p>

                  <div className="mt-4 flex items-center justify-between rounded-2xl bg-white px-3 py-2 text-sm text-stone-600">
                    <span>Branch</span>
                    <strong className="text-stone-900">#{branchId}</strong>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleReportLowStock(product)}
                    disabled={!isLowStock || isReported || reportMutation.isPending}
                    className={`mt-4 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                      isLowStock && !isReported
                        ? 'bg-amber-500 text-white hover:bg-amber-600'
                        : 'cursor-not-allowed bg-stone-200 text-stone-500'
                    }`}
                  >
                    <BellRing className="h-4 w-4" />
                    {isReported ? 'Alert sent' : 'Notify admin'}
                  </button>

                  {!isLowStock && (
                    <p className="mt-3 flex items-center gap-2 text-xs text-stone-500">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      No alert needed.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function EmployeeOrders() {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('all');
  const [selectedOrder, setSelectedOrder] = React.useState<any | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['employee-orders', statusFilter],
    queryFn: async () => {
      const branchId = Number(user?.branch_id ?? 0) || undefined;
      const params: any = {};
      if (statusFilter !== 'all') params.status = statusFilter;
      if (branchId) params.branch_id = branchId;
      return apiClient.get('/orders.php', Object.keys(params).length ? params : undefined);
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ orderId, status }: { orderId: number; status: string }) =>
      apiClient.put('/orders.php', { order_id: orderId, status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employee-orders'] });
      setSelectedOrder(null);
    },
  });

  const orders = Array.isArray(data?.data) ? data.data : [];

  const filteredOrders = orders.filter((order: any) => {
    const matchesSearch = !searchQuery ||
      order.order_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (order.customer_name || 'unknown').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="panel-surface p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-stone-900">Active Orders</h2>
            <p className="text-sm text-stone-500 mt-1">Orders assigned to your branch</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-stone-400" />
              <input
                type="text"
                placeholder="Search orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="preparing">Preparing</option>
              <option value="ready">Ready</option>
              <option value="picked_up">Picked Up</option>
              <option value="on_the_way">On the Way</option>
              <option value="delivered">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-stone-200 bg-stone-50 px-6 py-16 text-center text-stone-500">
            <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-stone-300" />
            <p>No active orders at the moment</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-stone-50 border-b border-stone-200">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider">Order ID</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider">Customer</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider">Total</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider">Date</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {filteredOrders.map((order: any) => (
                  <tr key={order.id} className="hover:bg-stone-50 transition">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-stone-900">{order.order_number}</div>
                      <div className="text-xs text-stone-500">#{order.id}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <User className="h-4 w-4 text-stone-400 mr-2" />
                        <div className="text-sm text-stone-700">{order.customer_name || 'Unknown'}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' : 'bg-gray-100 text-gray-800 border-gray-200'}`}>
                        <Clock className="h-4 w-4" />
                        <span className="ml-1.5 capitalize">{order.status}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-stone-900">₱{Number(order.total || 0).toFixed(2)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-stone-500">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(order.created_at).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="p-1.5 text-stone-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition"
                          title="View details"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <select
                          value={order.status}
                          onChange={(e) => updateStatusMutation.mutate({ orderId: order.id, status: e.target.value })}
                          className="text-xs border border-stone-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-amber-500"
                          disabled={updateStatusMutation.isPending}
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="preparing">Preparing</option>
                          <option value="ready">Ready</option>
                          <option value="picked_up">Picked Up</option>
                          <option value="on_the_way">On the Way</option>
                          <option value="delivered">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setSelectedOrder(null)}>
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto m-4" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-stone-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-stone-900">Order {selectedOrder.order_number}</h3>
                  <p className="text-sm text-stone-500">#{selectedOrder.id}</p>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 hover:bg-stone-100 rounded-lg transition"
                >
                  <ChevronDown className="h-5 w-5 text-stone-400" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-stone-500 uppercase">Customer</p>
                  <p className="text-sm text-stone-900 mt-1">{selectedOrder.customer_name || 'Unknown'}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-stone-500 uppercase">Status</p>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border mt-1 ${selectedOrder.status === 'pending' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' : 'bg-gray-100 text-gray-800 border-gray-200'}`}>
                    <Clock className="h-4 w-4" />
                    <span className="ml-1.5 capitalize">{selectedOrder.status}</span>
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-stone-500 uppercase">Total</p>
                  <p className="text-sm font-medium text-stone-900 mt-1">₱{Number(selectedOrder.total || 0).toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-stone-500 uppercase">Order Type</p>
                  <p className="text-sm text-stone-900 mt-1 capitalize">{selectedOrder.order_type || 'N/A'}</p>
                </div>
              </div>

              {selectedOrder.delivery_address && (
                <div>
                  <p className="text-xs font-semibold text-stone-500 uppercase mb-1">Delivery Address</p>
                  <div className="flex items-start text-sm text-stone-900">
                    <MapPin className="h-4 w-4 text-stone-400 mr-2 mt-0.5" />
                    <p>{selectedOrder.delivery_address}</p>
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold text-stone-500 uppercase mb-2">Order Items</p>
                <div className="space-y-2">
                  {selectedOrder.items?.map((item: any, index: number) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-stone-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-stone-900">{item.product_name}</p>
                        <p className="text-xs text-stone-500">{item.size} x {item.quantity}</p>
                      </div>
                      <p className="text-sm font-medium text-stone-900">₱{(Number(item.price || 0) * Number(item.quantity || 0)).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function EmployeeStatus() {
  return (
    <div className="space-y-6">
      <div className="panel-surface p-6">
        <h2 className="mb-4 text-2xl font-bold text-stone-900">Work Status</h2>
        <div className="rounded-3xl border border-dashed border-stone-200 bg-stone-50 px-6 py-16 text-center text-stone-500">
          <CheckCircle className="mx-auto mb-4 h-16 w-16 text-stone-300" />
          <p>Status management would be displayed here</p>
        </div>
      </div>
    </div>
  );
}

function EmployeeHistory() {
  return (
    <div className="space-y-6">
      <div className="panel-surface p-6">
        <h2 className="mb-4 text-2xl font-bold text-stone-900">Order History</h2>
        <div className="rounded-3xl border border-dashed border-stone-200 bg-stone-50 px-6 py-16 text-center text-stone-500">
          <Clock className="mx-auto mb-4 h-16 w-16 text-stone-300" />
          <p>Order history would be displayed here</p>
        </div>
      </div>
    </div>
  );
}

function EmployeeProfile() {
  return (
    <div className="space-y-6">
      <div className="panel-surface p-6">
        <h2 className="mb-4 text-2xl font-bold text-stone-900">Profile</h2>
        <div className="rounded-3xl border border-dashed border-stone-200 bg-stone-50 px-6 py-16 text-center text-stone-500">
          <Users className="mx-auto mb-4 h-16 w-16 text-stone-300" />
          <p>Profile information would be displayed here</p>
        </div>
      </div>
    </div>
  );
}

function EmployeeSettings() {
  return (
    <div className="space-y-6">
      <div className="panel-surface p-6">
        <h2 className="mb-4 text-2xl font-bold text-stone-900">Settings</h2>
        <div className="rounded-3xl border border-dashed border-stone-200 bg-stone-50 px-6 py-16 text-center text-stone-500">
          <Settings className="mx-auto mb-4 h-16 w-16 text-stone-300" />
          <p>Settings would be displayed here</p>
        </div>
      </div>
    </div>
  );
}
