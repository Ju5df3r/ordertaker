import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { orderService } from '../../services/orderService';
import { useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import CustomMapView from '../../components/MapView';

export default function OrderDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const { data: order, isLoading } = useQuery({
    queryKey: ['order', params.id],
    queryFn: () => orderService.getOrder(parseInt(params.id as string)),
    enabled: !!params.id,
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
      flexDirection: 'row',
      alignItems: 'center',
    },
    backButton: {
      marginRight: 15,
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
    },
    content: {
      padding: 20,
    },
    orderCard: {
      backgroundColor: isDark ? '#2D2D2D' : '#FFFFFF',
      borderRadius: 15,
      padding: 20,
      marginBottom: 15,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    orderNumber: {
      fontSize: 20,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
      marginBottom: 5,
    },
    orderDate: {
      fontSize: 14,
      color: isDark ? '#AAAAAA' : '#666666',
      marginBottom: 15,
    },
    statusBadge: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 15,
      alignSelf: 'flex-start',
      marginBottom: 15,
    },
    statusText: {
      fontSize: 12,
      fontWeight: '600',
      color: '#FFFFFF',
    },
    statusPending: { backgroundColor: '#FF9800' },
    statusConfirmed: { backgroundColor: '#2196F3' },
    statusPreparing: { backgroundColor: '#9C27B0' },
    statusReady: { backgroundColor: '#4CAF50' },
    statusOnTheWay: { backgroundColor: '#FFC107' },
    statusDelivered: { backgroundColor: '#4CAF50' },
    statusCancelled: { backgroundColor: '#F44336' },
    sectionTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
      marginBottom: 10,
    },
    orderItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#3D3D3D' : '#E0E0E0',
    },
    itemImage: {
      width: 50,
      height: 50,
      borderRadius: 8,
      backgroundColor: isDark ? '#3D3D3D' : '#F5F5F5',
      marginRight: 15,
    },
    itemImageFallback: {
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: isDark ? '#392F2A' : '#F1E4D6',
    },
    itemDetails: {
      flex: 1,
    },
    itemName: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#FFFFFF' : '#2C1810',
      marginBottom: 2,
    },
    itemSize: {
      fontSize: 12,
      color: isDark ? '#AAAAAA' : '#666666',
    },
    itemQuantity: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#8B6914' : '#6F4E37',
    },
    itemPrice: {
      fontSize: 14,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    summaryLabel: {
      fontSize: 14,
      color: isDark ? '#AAAAAA' : '#666666',
    },
    summaryValue: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#FFFFFF' : '#2C1810',
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 10,
      paddingTop: 10,
      borderTopWidth: 1,
      borderTopColor: isDark ? '#3D3D3D' : '#E0E0E0',
    },
    totalLabel: {
      fontSize: 16,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
    },
    totalValue: {
      fontSize: 16,
      fontWeight: 'bold',
      color: isDark ? '#8B6914' : '#6F4E37',
    },
    trackButton: {
      backgroundColor: isDark ? '#8B6914' : '#6F4E37',
      borderRadius: 10,
      padding: 15,
      alignItems: 'center',
      marginTop: 15,
    },
    trackButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '600',
    },
    infoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    infoIcon: {
      marginRight: 10,
      color: isDark ? '#AAAAAA' : '#666666',
    },
    infoText: {
      fontSize: 14,
      color: isDark ? '#AAAAAA' : '#666666',
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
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

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <MaterialIcons name="hourglass-empty" size={40} color={isDark ? '#AAAAAA' : '#666666'} />
      </View>
    );
  }

  if (!order?.data) {
    return (
      <View style={styles.loadingContainer}>
        <MaterialIcons name="error-outline" size={40} color={isDark ? '#AAAAAA' : '#666666'} />
      </View>
    );
  }

  const orderData = order.data;
  const safeNumber = (value: any, fallback = 0) => {
    const num = Number(value ?? fallback);
    return Number.isFinite(num) ? num : fallback;
  };

  const items = Array.isArray(orderData.items) ? orderData.items : [];
  const subtotal = safeNumber(orderData.subtotal);
  const deliveryFee = safeNumber(orderData.delivery_fee);
  const tax = safeNumber(orderData.tax);
  const discountAmount = safeNumber(orderData.discount_amount);
  const total = safeNumber(orderData.total);
  const paymentMethod = orderData.payment_method ? String(orderData.payment_method) : 'Cash';
  const paymentStatus = orderData.payment_status ? String(orderData.payment_status) : 'pending';

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color={isDark ? '#FFFFFF' : '#2C1810'} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Details</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.orderCard}>
          <Text style={styles.orderNumber}>{orderData.order_number}</Text>
          <Text style={styles.orderDate}>
            {new Date(orderData.created_at).toLocaleString()}
          </Text>
          <View style={[styles.statusBadge, getStatusStyle(orderData.status)]}>
            <Text style={styles.statusText}>{getStatusLabel(orderData.status)}</Text>
          </View>

          <Text style={styles.sectionTitle}>Order Items</Text>
          {items.map((item: any) => {
            const itemSubtotal = safeNumber(item?.subtotal);
            const itemQuantity = safeNumber(item?.quantity, 1);
            const itemSize = typeof item?.size === 'string' && item.size ? item.size : 'standard';
            const itemImage = item?.image_url || item?.product_image || item?.image || '';

            return (
              <View key={item?.id ?? `${item?.product_name ?? 'item'}-${itemQuantity}`} style={styles.orderItem}>
                {itemImage ? (
                  <Image source={{ uri: itemImage }} style={styles.itemImage} />
                ) : (
                  <View style={[styles.itemImage, styles.itemImageFallback]}>
                    <MaterialIcons name="fastfood" size={18} color="#6F4E37" />
                  </View>
                )}
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName}>{item?.product_name || 'Product'}</Text>
                  <Text style={styles.itemSize}>
                    Size: {itemSize.charAt(0).toUpperCase() + itemSize.slice(1)}
                  </Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.itemQuantity}>x{itemQuantity}</Text>
                  <Text style={styles.itemPrice}>₱{itemSubtotal.toFixed(2)}</Text>
                </View>
              </View>
            );
          })}

          <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>₱{subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text style={styles.summaryValue}>₱{deliveryFee.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax</Text>
            <Text style={styles.summaryValue}>₱{tax.toFixed(2)}</Text>
          </View>
          {discountAmount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Discount</Text>
              <Text style={styles.summaryValue}>-₱{discountAmount.toFixed(2)}</Text>
            </View>
          )}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₱{total.toFixed(2)}</Text>
          </View>
        </View>

        {orderData.order_type === 'delivery' && (
          <View style={styles.orderCard}>
            <Text style={styles.sectionTitle}>Delivery Information</Text>
            <View style={styles.infoRow}>
              <MaterialIcons name="location-on" size={20} style={styles.infoIcon} />
              <Text style={styles.infoText}>{orderData.delivery_address}</Text>
            </View>
            {orderData.delivery_instructions && (
              <View style={styles.infoRow}>
                <MaterialIcons name="note" size={20} style={styles.infoIcon} />
                <Text style={styles.infoText}>{orderData.delivery_instructions}</Text>
              </View>
            )}
            {(orderData.delivery_latitude !== null && orderData.delivery_longitude !== null) && (
              <View style={{ marginTop: 12 }}>
                <CustomMapView
                  shopLocation={{ latitude: orderData.branch_latitude ?? 0, longitude: orderData.branch_longitude ?? 0 }}
                  customerLocation={{ latitude: Number(orderData.delivery_latitude), longitude: Number(orderData.delivery_longitude) }}
                  showShopMarker={true}
                  showCustomerMarker={true}
                  showRiderMarker={false}
                />
              </View>
            )}
          </View>
        )}

        <View style={styles.orderCard}>
          <Text style={styles.sectionTitle}>Payment Information</Text>
          <View style={styles.infoRow}>
            <MaterialIcons name="payment" size={20} style={styles.infoIcon} />
            <Text style={styles.infoText}>
              Method: {paymentMethod.charAt(0).toUpperCase() + paymentMethod.slice(1)}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <MaterialIcons name="check-circle" size={20} style={styles.infoIcon} />
            <Text style={styles.infoText}>
              Status: {paymentStatus.charAt(0).toUpperCase() + paymentStatus.slice(1)}
            </Text>
          </View>
        </View>

        {orderData.status === 'on_the_way' && (
          <TouchableOpacity
            style={styles.trackButton}
            onPress={() => router.push(`/tracking/${orderData.id}`)}
          >
            <Text style={styles.trackButtonText}>Track Order</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}
