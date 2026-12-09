import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { orderService, Order } from '../../services/orderService';
import { useAuthStore } from '../../store/authStore';
import { useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function OrdersScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { isAuthenticated, user } = useAuthStore();

  const { data: orders, isLoading } = useQuery({
    queryKey: ['orders', user?.role],
    queryFn: () => orderService.getOrders(),
    enabled: isAuthenticated,
  });

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? '#1A1A1A' : '#FAFAFA',
    },
    header: {
      padding: 20,
      paddingTop: 60,
      backgroundColor: isDark ? '#2D2D2D' : '#FFFFFF',
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
    },
    ordersContainer: {
      padding: 20,
    },
    orderCard: {
      backgroundColor: isDark ? '#2D2D2D' : '#FFFFFF',
      borderRadius: 15,
      padding: 15,
      marginBottom: 15,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    orderHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 10,
    },
    orderNumber: {
      fontSize: 16,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
    },
    orderStatus: {
      fontSize: 12,
      fontWeight: '600',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
    },
    statusPending: { backgroundColor: '#FFF3E0', color: '#E65100' },
    statusConfirmed: { backgroundColor: '#E3F2FD', color: '#1976D2' },
    statusPreparing: { backgroundColor: '#F3E5F5', color: '#7B1FA2' },
    statusReady: { backgroundColor: '#E8F5E9', color: '#388E3C' },
    statusOnTheWay: { backgroundColor: '#FFF8E1', color: '#FFA000' },
    statusDelivered: { backgroundColor: '#E8F5E9', color: '#388E3C' },
    statusCancelled: { backgroundColor: '#FFEBEE', color: '#D32F2F' },
    orderDetails: {
      marginBottom: 10,
    },
    orderDetail: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 5,
    },
    detailIcon: {
      marginRight: 8,
      color: isDark ? '#AAAAAA' : '#666666',
    },
    detailText: {
      fontSize: 14,
      color: isDark ? '#AAAAAA' : '#666666',
    },
    orderTotal: {
      fontSize: 18,
      fontWeight: 'bold',
      color: isDark ? '#8B6914' : '#6F4E37',
      marginTop: 10,
    },
    trackButton: {
      backgroundColor: isDark ? '#8B6914' : '#6F4E37',
      borderRadius: 10,
      paddingVertical: 12,
      alignItems: 'center',
      marginTop: 10,
    },
    trackButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '600',
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 50,
    },
    emptyText: {
      fontSize: 16,
      color: isDark ? '#AAAAAA' : '#666666',
      marginTop: 10,
    },
    loginPrompt: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    loginPromptText: {
      fontSize: 16,
      color: isDark ? '#AAAAAA' : '#666666',
      textAlign: 'center',
      marginBottom: 20,
    },
    loginButton: {
      backgroundColor: isDark ? '#8B6914' : '#6F4E37',
      borderRadius: 10,
      paddingVertical: 12,
      paddingHorizontal: 30,
    },
    loginButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '600',
    },
  });

  const getStatusStyle = (status: string) => {
    const statusStyles: any = {
      pending: styles.statusPending,
      confirmed: styles.statusConfirmed,
      preparing: styles.statusPreparing,
      ready: styles.statusReady,
      on_the_way: styles.statusOnTheWay,
      delivered: styles.statusDelivered,
      cancelled: styles.statusCancelled,
    };
    return statusStyles[status] || styles.statusPending;
  };

  const getStatusLabel = (status: string) => {
    const labels: any = {
      pending: 'Pending',
      confirmed: 'Confirmed',
      preparing: 'Preparing',
      ready: 'Ready',
      on_the_way: 'On the Way',
      delivered: 'Delivered',
      cancelled: 'Cancelled',
    };
    return labels[status] || status;
  };

  const getHeaderTitle = () => {
    if (user?.role === 'cashier') {
      return 'Branch Orders';
    }
    return 'My Orders';
  };

  const getEmptyMessage = () => {
    if (user?.role === 'cashier') {
      return 'No orders for your branch';
    }
    return 'No orders yet';
  };

  const getLoadingMessage = () => {
    if (user?.role === 'cashier') {
      return 'Loading branch orders...';
    }
    return 'Loading orders...';
  };

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{getHeaderTitle()}</Text>
        </View>
        <View style={styles.loginPrompt}>
          <MaterialIcons name="lock" size={60} color={isDark ? '#AAAAAA' : '#666666'} />
          <Text style={styles.loginPromptText}>
            Please log in to view orders
          </Text>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.push('/auth')}
          >
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{getHeaderTitle()}</Text>
      </View>

      <ScrollView style={styles.ordersContainer}>
        {isLoading ? (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="hourglass-empty" size={40} color={isDark ? '#AAAAAA' : '#666666'} />
            <Text style={styles.emptyText}>{getLoadingMessage()}</Text>
          </View>
        ) : orders?.data && orders.data.length > 0 ? (
          orders.data.map((order: Order) => {
            const safeTotal = Number(order?.total ?? 0);
            const safeStatus = order?.status ?? 'pending';

            return (
              <TouchableOpacity
                key={order.id}
                style={styles.orderCard}
                onPress={() => router.push(`/order/${order.id}`)}
              >
                <View style={styles.orderHeader}>
                  <Text style={styles.orderNumber}>{order.order_number}</Text>
                  <Text style={[styles.orderStatus, getStatusStyle(safeStatus)]}>
                    {getStatusLabel(safeStatus)}
                  </Text>
                </View>
                <View style={styles.orderDetails}>
                  <View style={styles.orderDetail}>
                    <MaterialIcons name="calendar-today" size={16} style={styles.detailIcon} />
                    <Text style={styles.detailText}>
                      {order.created_at ? new Date(order.created_at).toLocaleDateString() : 'N/A'}
                    </Text>
                  </View>
                  <View style={styles.orderDetail}>
                    <MaterialIcons name="restaurant" size={16} style={styles.detailIcon} />
                    <Text style={styles.detailText}>{Number(order?.item_count ?? order?.items?.length ?? 0)} items</Text>
                  </View>
                </View>
                <Text style={styles.orderTotal}>₱{safeTotal.toFixed(2)}</Text>
                {safeStatus === 'on_the_way' && (
                  <TouchableOpacity
                    style={styles.trackButton}
                    onPress={() => router.push(`/tracking/${order.id}`)}
                  >
                    <Text style={styles.trackButtonText}>Track Order</Text>
                  </TouchableOpacity>
                )}
              </TouchableOpacity>
            );
          })
        ) : (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="receipt-long" size={40} color={isDark ? '#AAAAAA' : '#666666'} />
            <Text style={styles.emptyText}>{getEmptyMessage()}</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
