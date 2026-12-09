import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useMutation } from '@tanstack/react-query';
import { orderService } from '../services/orderService';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { useColorScheme } from 'react-native';
import * as Location from 'expo-location';
import { socketService } from '../services/socketService';
import { MaterialIcons } from '@expo/vector-icons';

export default function CheckoutScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { items, subtotal, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const [formData, setFormData] = useState({
    order_type: 'delivery' as 'delivery' | 'pickup' | 'walk_in',
    payment_method: 'cash' as 'cash' | 'gcash' | 'maya' | 'card',
    payment_reference: '',
    payment_proof_url: '',
    delivery_address: '',
    delivery_latitude: null as number | null,
    delivery_longitude: null as number | null,
    delivery_instructions: '',
    pickup_location: 'Main Coffee Counter',
    coupon_code: '',
    notes: '',
  });

  const deliveryFee = formData.order_type === 'pickup' ? 0 : 50;
  const tax = subtotal * 0.12;
  const total = subtotal + deliveryFee + tax;

  const createOrderMutation = useMutation({
    mutationFn: (data: any) => orderService.createOrder(data),
    onSuccess: (response) => {
      console.log('Order success:', response);
      if (response.success) {
        clearCart();
        // ensure socket is connected and notify server/admins/riders
        try {
          socketService.connect();
          socketService.emit('customer:order_placed', { order: response.data, customerId: user?.id ?? null });
        } catch (e) {
          console.warn('Socket emit failed', e);
        }
        Alert.alert(
          'Order Placed Successfully',
          `Order #${response.data.order_number} has been placed. You earned ${response.data.earned_points} loyalty points!`,
          [
            {
              text: 'OK',
              onPress: () => router.push(`/order/${response.data.order_id}`),
            },
          ]
        );
      } else {
        Alert.alert('Order Failed', response.message || 'An error occurred');
      }
    },
    onError: (error: any) => {
      console.error('Order error:', error);
      console.error('Order error response:', error?.response?.data);

      // Distinguish network / unreachable backend from server errors
      let serverMessage = 'An error occurred';

      if (!error?.response) {
        // No response from server (network error, CORS, or unreachable host)
        serverMessage = 'Unable to reach server. Check your device network or API_BASE_URL configuration.';
        // Include the configured API base for easier debugging in dev
        try {
          // eslint-disable-next-line @typescript-eslint/no-var-requires
          const { API_BASE_URL } = require('../services/config');
          serverMessage += `\nAPI: ${API_BASE_URL}`;
        } catch (e) {
          // ignore
        }
      } else {
        serverMessage =
          error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          serverMessage;
      }

      Alert.alert('Order Failed', serverMessage);
    },
  });

  const handlePlaceOrder = () => {
    console.log('Place order called with items:', items);
    console.log('Form data:', formData);

    if (formData.order_type === 'delivery') {
      if (!formData.delivery_address) {
        Alert.alert('Error', 'Please enter your delivery address');
        return;
      }
      // Require GPS coordinates for delivery
      if (formData.delivery_latitude === null || formData.delivery_longitude === null) {
        Alert.alert('Error', 'Please enable location services and tap "Use your delivery address" to capture GPS location.');
        return;
      }
    }

    if (items.length === 0) {
      Alert.alert('Error', 'Your cart is empty');
      return;
    }

    const orderData = {
      items: items.map((item) => ({
        product_id: item.product_id,
        product_name: item.product_name,
        size: item.size,
        quantity: item.quantity,
        price: item.price,
        notes: item.notes,
      })),
      order_type: formData.order_type,
      payment_method: formData.payment_method,
      payment_reference: formData.payment_reference || undefined,
      payment_proof_url: formData.payment_proof_url || undefined,
      delivery_address: formData.order_type === 'delivery' ? formData.delivery_address : undefined,
      delivery_latitude: formData.order_type === 'delivery' ? formData.delivery_latitude : undefined,
      delivery_longitude: formData.order_type === 'delivery' ? formData.delivery_longitude : undefined,
      delivery_instructions: formData.delivery_instructions,
      pickup_location: formData.order_type === 'pickup' ? formData.pickup_location : undefined,
      coupon_code: formData.coupon_code || undefined,
      notes: formData.notes,
    };

    console.log('Sending order data:', orderData);
    createOrderMutation.mutate(orderData);
  };

  const handleUseMyLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission required', 'Please enable location permissions in your device settings.');
        return;
      }

      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Highest });
      const { latitude, longitude } = pos.coords;

      // Try reverse geocoding to fill address if possible
      let address = formData.delivery_address;
      try {
        const [geo] = await Location.reverseGeocodeAsync({ latitude, longitude });
        if (geo) {
          const parts = [geo.name, geo.street, geo.city, geo.region, geo.country].filter(Boolean);
          address = parts.join(', ');
        }
      } catch (e) {
        // ignore reverse geocode failures
      }

      setFormData({ ...formData, delivery_latitude: latitude, delivery_longitude: longitude, delivery_address: address });
      Alert.alert('Location captured', 'Your GPS coordinates were captured successfully.');
    } catch (e) {
      console.error('Location error:', e);
      Alert.alert('Location failed', 'Unable to capture your location.');
    }
  };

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
      flex: 1,
      padding: 20,
    },
    section: {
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
    sectionTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
      marginBottom: 15,
    },
    orderTypeSelector: {
      flexDirection: 'row',
      marginBottom: 15,
    },
    orderTypeButton: {
      flex: 1,
      padding: 12,
      borderRadius: 10,
      alignItems: 'center',
      backgroundColor: isDark ? '#3D3D3D' : '#F5F5F5',
      borderWidth: 1,
      borderColor: isDark ? '#3D3D3D' : '#E0E0E0',
      marginHorizontal: 5,
    },
    orderTypeButtonActive: {
      backgroundColor: isDark ? '#8B6914' : '#6F4E37',
      borderColor: isDark ? '#8B6914' : '#6F4E37',
    },
    orderTypeButtonText: {
      fontSize: 14,
      color: isDark ? '#AAAAAA' : '#666666',
      fontWeight: '600',
    },
    orderTypeButtonTextActive: {
      color: '#FFFFFF',
    },
    inputContainer: {
      marginBottom: 15,
    },
    inputLabel: {
      fontSize: 14,
      color: isDark ? '#AAAAAA' : '#666666',
      marginBottom: 5,
    },
    input: {
      backgroundColor: isDark ? '#3D3D3D' : '#F5F5F5',
      borderRadius: 10,
      padding: 12,
      fontSize: 14,
      color: isDark ? '#FFFFFF' : '#2C1810',
      borderWidth: 1,
      borderColor: isDark ? '#3D3D3D' : '#E0E0E0',
    },
    textArea: {
      minHeight: 80,
      textAlignVertical: 'top',
    },
    paymentMethodSelector: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    paymentMethodButton: {
      width: '48%',
      padding: 12,
      borderRadius: 10,
      alignItems: 'center',
      backgroundColor: isDark ? '#3D3D3D' : '#F5F5F5',
      borderWidth: 1,
      borderColor: isDark ? '#3D3D3D' : '#E0E0E0',
      margin: '1%',
    },
    paymentMethodButtonActive: {
      backgroundColor: isDark ? '#8B6914' : '#6F4E37',
      borderColor: isDark ? '#8B6914' : '#6F4E37',
    },
    paymentMethodButtonText: {
      fontSize: 14,
      color: isDark ? '#AAAAAA' : '#666666',
      fontWeight: '600',
    },
    paymentMethodButtonTextActive: {
      color: '#FFFFFF',
    },
    orderSummary: {
      marginBottom: 10,
    },
    summaryItem: {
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
      fontSize: 18,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
    },
    totalValue: {
      fontSize: 18,
      fontWeight: 'bold',
      color: isDark ? '#8B6914' : '#6F4E37',
    },
    placeOrderButton: {
      backgroundColor: isDark ? '#8B6914' : '#6F4E37',
      borderRadius: 10,
      padding: 15,
      alignItems: 'center',
      marginTop: 15,
    },
    placeOrderButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '600',
    },
    locationButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#3D3D3D' : '#F5F5F5',
      borderRadius: 10,
      padding: 12,
      marginBottom: 15,
    },
    locationButtonText: {
      color: isDark ? '#8B6914' : '#6F4E37',
      fontSize: 14,
      fontWeight: '600',
      marginLeft: 10,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color={isDark ? '#FFFFFF' : '#2C1810'} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Type</Text>
          <View style={styles.orderTypeSelector}>
            {(['delivery', 'pickup'] as const).map((type) => {
              const typeLabel = type.charAt(0).toUpperCase() + type.slice(1);
              return (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.orderTypeButton,
                    formData.order_type === type && styles.orderTypeButtonActive,
                  ]}
                  onPress={() => setFormData({ ...formData, order_type: type })}
                >
                  <Text
                    style={[
                      styles.orderTypeButtonText,
                      formData.order_type === type && styles.orderTypeButtonTextActive,
                    ]}
                  >
                    {typeLabel}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {formData.order_type === 'delivery' && (
            <>
              <TouchableOpacity style={styles.locationButton} onPress={handleUseMyLocation}>
                <MaterialIcons name="location-on" size={20} color={isDark ? '#8B6914' : '#6F4E37'} />
                <Text style={styles.locationButtonText}>Use your delivery address below</Text>
              </TouchableOpacity>

              {formData.delivery_latitude !== null && formData.delivery_longitude !== null && (
                <View style={{ marginBottom: 12 }}>
                  <Text style={{ color: isDark ? '#AAAAAA' : '#666666', marginBottom: 4 }}>Location captured:</Text>
                  <Text style={{ color: isDark ? '#FFFFFF' : '#2C1810' }}>{formData.delivery_address || `${formData.delivery_latitude}, ${formData.delivery_longitude}`}</Text>
                </View>
              )}

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Delivery Address</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your delivery address"
                  placeholderTextColor={isDark ? '#666666' : '#999999'}
                  value={formData.delivery_address}
                  onChangeText={(text) => setFormData({ ...formData, delivery_address: text })}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Delivery Instructions</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="Any special delivery instructions?"
                  placeholderTextColor={isDark ? '#666666' : '#999999'}
                  value={formData.delivery_instructions}
                  onChangeText={(text) => setFormData({ ...formData, delivery_instructions: text })}
                  multiline
                />
              </View>
            </>
          )}

          {formData.order_type === 'pickup' && (
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Pickup Location</Text>
              <TextInput
                style={styles.input}
                placeholder="Main Coffee Counter"
                placeholderTextColor={isDark ? '#666666' : '#999999'}
                value={formData.pickup_location}
                onChangeText={(text) => setFormData({ ...formData, pickup_location: text })}
              />
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.paymentMethodSelector}>
            {(['cash', 'gcash', 'maya', 'card'] as const).map((method) => {
              const methodLabel = method.charAt(0).toUpperCase() + method.slice(1);
              return (
                <TouchableOpacity
                  key={method}
                  style={[
                    styles.paymentMethodButton,
                    formData.payment_method === method && styles.paymentMethodButtonActive,
                  ]}
                  onPress={() => setFormData({ ...formData, payment_method: method })}
                >
                  <Text
                    style={[
                      styles.paymentMethodButtonText,
                      formData.payment_method === method && styles.paymentMethodButtonTextActive,
                    ]}
                  >
                    {methodLabel}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {formData.payment_method !== 'cash' && (
            <>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Payment Reference / Transaction ID</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter reference code or screenshot note"
                  placeholderTextColor={isDark ? '#666666' : '#999999'}
                  value={formData.payment_reference}
                  onChangeText={(text) => setFormData({ ...formData, payment_reference: text })}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Payment Proof URL or Notes</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Optional proof screenshot URL or note"
                  placeholderTextColor={isDark ? '#666666' : '#999999'}
                  value={formData.payment_proof_url}
                  onChangeText={(text) => setFormData({ ...formData, payment_proof_url: text })}
                />
              </View>
            </>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <View style={styles.orderSummary}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>
                {`₱${subtotal.toFixed(2)}`}
              </Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Delivery Fee</Text>
              <Text style={styles.summaryValue}>
                {`₱${deliveryFee.toFixed(2)}`}
              </Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Tax (12%)</Text>
              <Text style={styles.summaryValue}>
                {`₱${tax.toFixed(2)}`}
              </Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>
                {`₱${total.toFixed(2)}`}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Additional Notes</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Any additional notes for your order?"
            placeholderTextColor={isDark ? '#666666' : '#999999'}
            value={formData.notes}
            onChangeText={(text) => setFormData({ ...formData, notes: text })}
            multiline
          />
        </View>

        <TouchableOpacity
          style={styles.placeOrderButton}
          onPress={handlePlaceOrder}
          disabled={createOrderMutation.isPending}
        >
          <Text style={styles.placeOrderButtonText}>
            {createOrderMutation.isPending ? 'Processing...' : 'Place Order'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
