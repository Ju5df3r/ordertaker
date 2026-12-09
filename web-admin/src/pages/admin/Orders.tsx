import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { ShoppingBag, Search, Filter, Eye, CheckCircle, Clock, XCircle, Truck, ChevronDown, Calendar, User, MapPin } from 'lucide-react';

export default function Orders() {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  const currentBranchId = Number(user?.branch_id ?? 1) || 1;

  const { data, isLoading } = useQuery({
    queryKey: ['orders', statusFilter],
    queryFn: async () => apiClient.get('/orders.php', statusFilter !== 'all' ? { status: statusFilter } : undefined),
  });

  const { data: ridersData, isLoading: isLoadingRiders } = useQuery({
    queryKey: ['riders-by-branch', currentBranchId],
    queryFn: async () => {
      if (!currentBranchId) {
        return { success: true, data: [] };
      }
      return apiClient.get('/staff.php?role=rider');
    },
    enabled: !!currentBranchId,
  });

  const { data: cashiersData, isLoading: isLoadingCashiers } = useQuery({
    queryKey: ['cashiers-by-branch', currentBranchId],
    queryFn: async () => {
      if (!currentBranchId) {
        return { success: true, data: [] };
      }
      return apiClient.get('/staff.php?role=cashier');
    },
    enabled: !!currentBranchId,
  });

  const branchRiders = Array.isArray(ridersData?.data) ? ridersData.data : [];
  const branchCashiers = Array.isArray(cashiersData?.data) ? cashiersData.data : [];

  const updateStatusMutation = useMutation({
    mutationFn: ({ orderId, status }: { orderId: number; status: string }) =>
      apiClient.put('/orders.php', { order_id: orderId, status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      setSelectedOrder(null);
    },
  });

  const assignRiderMutation = useMutation({
    mutationFn: ({ orderId, riderId, status }: { orderId: number; riderId: number; status?: string }) =>
      apiClient.put('/orders.php', {
        order_id: orderId,
        rider_id: riderId,
        status: status || 'on_the_way',
      }),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      setSelectedOrder((prev) => prev && prev.id === variables.orderId ? { ...prev, rider_id: variables.riderId, status: variables.status || prev.status } : prev);
    },
  });

  const assignCashierMutation = useMutation({
    mutationFn: ({ orderId, cashierId, status }: { orderId: number; cashierId: number; status?: string }) =>
      apiClient.put('/orders.php', {
        order_id: orderId,
        cashier_id: cashierId,
        status: status || 'ready',
      }),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      setSelectedOrder((prev) => prev && prev.id === variables.orderId ? { ...prev, cashier_id: variables.cashierId, status: variables.status || prev.status } : prev);
    },
  });

  const orders = Array.isArray(data?.data) ? data.data : [];

  const filteredOrders = orders.filter((order: any) => {
    const matchesSearch = !searchQuery || 
      order.order_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer_name?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'confirmed': return 'bg-sky-100 text-sky-800 border-sky-200';
      case 'preparing': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'ready': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'on_the_way': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'picked_up': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'delivered': return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'confirmed': return <CheckCircle className="h-4 w-4" />;
      case 'preparing': return <CheckCircle className="h-4 w-4" />;
      case 'ready': return <CheckCircle className="h-4 w-4" />;
      case 'on_the_way': return <Truck className="h-4 w-4" />;
      case 'picked_up': return <Truck className="h-4 w-4" />;
      case 'delivered': return <CheckCircle className="h-4 w-4" />;
      case 'cancelled': return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-stone-900">Orders</h2>
          <p className="text-sm text-stone-500 mt-1">Manage and track customer orders</p>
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
        <div className="text-center py-12 bg-white rounded-xl border border-stone-200">
          <ShoppingBag className="h-12 w-12 text-stone-300 mx-auto mb-4" />
          <p className="text-stone-500">No orders found</p>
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
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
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

      {/* Order Details Modal */}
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
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border mt-1 ${getStatusColor(selectedOrder.status)}`}>
                    {getStatusIcon(selectedOrder.status)}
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
                <div>
                  <p className="text-xs font-semibold text-stone-500 uppercase">Payment Method</p>
                  <p className="text-sm text-stone-900 mt-1 capitalize">{selectedOrder.payment_method || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-stone-500 uppercase">Created</p>
                  <p className="text-sm text-stone-900 mt-1">{new Date(selectedOrder.created_at).toLocaleString()}</p>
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

              {selectedOrder.order_type === 'delivery' ? (
                <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
                  <p className="text-xs font-semibold text-stone-500 uppercase mb-2">Assign rider after preparing</p>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <select
                      value={selectedOrder.rider_id ?? ''}
                      onChange={(e) => {
                        const riderId = Number(e.target.value);
                        if (!riderId) return;
                        assignRiderMutation.mutate({
                          orderId: selectedOrder.id,
                          riderId,
                          status: selectedOrder.status === 'preparing' || selectedOrder.status === 'ready' ? 'on_the_way' : selectedOrder.status,
                        });
                      }}
                      disabled={isLoadingRiders || assignRiderMutation.isPending}
                      className="flex-1 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <option value="">Select a rider</option>
                      {branchRiders.map((rider: any) => (
                        <option key={rider.rider_id ?? rider.id ?? rider.user_id} value={rider.rider_id ?? rider.id ?? rider.user_id}>
                          {rider.first_name} {rider.last_name}
                        </option>
                      ))}
                    </select>
                  </div>
                  {branchRiders.length === 0 && (
                    <p className="mt-2 text-xs text-stone-500">No riders available for this branch yet.</p>
                  )}
                </div>
              ) : (
                <div className="rounded-xl border border-stone-200 bg-stone-50 p-4">
                  <p className="text-xs font-semibold text-stone-500 uppercase mb-2">Assign cashier for pickup</p>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <select
                      value={selectedOrder.cashier_id ?? ''}
                      onChange={(e) => {
                        const cashierId = Number(e.target.value);
                        if (!cashierId) return;
                        assignCashierMutation.mutate({
                          orderId: selectedOrder.id,
                          cashierId,
                          status: selectedOrder.status === 'preparing' || selectedOrder.status === 'ready' ? 'ready' : selectedOrder.status,
                        });
                      }}
                      disabled={isLoadingCashiers || assignCashierMutation.isPending}
                      className="flex-1 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <option value="">Select a cashier</option>
                      {branchCashiers.map((cashier: any) => (
                        <option key={cashier.cashier_id ?? cashier.id ?? cashier.user_id} value={cashier.cashier_id ?? cashier.id ?? cashier.user_id}>
                          {cashier.first_name} {cashier.last_name}
                        </option>
                      ))}
                    </select>
                  </div>
                  {branchCashiers.length === 0 && (
                    <p className="mt-2 text-xs text-stone-500">No cashiers available for this branch yet.</p>
                  )}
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

              {selectedOrder.notes && (
                <div>
                  <p className="text-xs font-semibold text-stone-500 uppercase mb-1">Notes</p>
                  <p className="text-sm text-stone-900">{selectedOrder.notes}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
