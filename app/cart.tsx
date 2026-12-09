import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useCartStore } from '../store/cartStore';
import { useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function CartScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { items, subtotal, removeItem, updateItem, clearCart } = useCartStore();

  const handleRemoveItem = (itemId: number) => {
    removeItem(itemId);
  };

  const handleUpdateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity > 0) {
      updateItem(itemId, { quantity: newQuantity });
    }
  };

  const handleCheckout = () => {
    router.push('/checkout');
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
      justifyContent: 'space-between',
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
    },
    clearButton: {
      color: '#D32F2F',
      fontSize: 14,
      fontWeight: '600',
    },
    content: {
      flex: 1,
      padding: 20,
    },
    cartItem: {
      backgroundColor: isDark ? '#2D2D2D' : '#FFFFFF',
      borderRadius: 15,
      padding: 15,
      marginBottom: 15,
      flexDirection: 'row',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    itemImage: {
      width: 80,
      height: 80,
      borderRadius: 10,
      backgroundColor: isDark ? '#3D3D3D' : '#F5F5F5',
      marginRight: 15,
    },
    itemImageFallback: {
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: isDark ? '#3A3029' : '#F1E4D6',
    },
    itemDetails: {
      flex: 1,
      justifyContent: 'space-between',
    },
    itemName: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#FFFFFF' : '#2C1810',
      marginBottom: 5,
    },
    itemSize: {
      fontSize: 12,
      color: isDark ? '#AAAAAA' : '#666666',
      marginBottom: 5,
    },
    itemPrice: {
      fontSize: 16,
      fontWeight: 'bold',
      color: isDark ? '#8B6914' : '#6F4E37',
    },
    itemActions: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 10,
    },
    quantityControl: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#3D3D3D' : '#F5F5F5',
      borderRadius: 8,
      padding: 5,
    },
    quantityButton: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: isDark ? '#8B6914' : '#6F4E37',
      justifyContent: 'center',
      alignItems: 'center',
    },
    quantityText: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#FFFFFF' : '#2C1810',
      marginHorizontal: 10,
    },
    removeButton: {
      padding: 8,
    },
    footer: {
      padding: 20,
      backgroundColor: isDark ? '#2D2D2D' : '#FFFFFF',
      borderTopWidth: 1,
      borderTopColor: isDark ? '#3D3D3D' : '#E0E0E0',
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 10,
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
      marginTop: 15,
      paddingTop: 15,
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
    checkoutButton: {
      backgroundColor: isDark ? '#8B6914' : '#6F4E37',
      borderRadius: 10,
      padding: 15,
      alignItems: 'center',
      marginTop: 15,
    },
    checkoutButtonText: {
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
    continueButton: {
      backgroundColor: isDark ? '#8B6914' : '#6F4E37',
      borderRadius: 10,
      padding: 15,
      alignItems: 'center',
      marginTop: 20,
    },
    continueButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '600',
    },
  });

  const cartItems = items;
  const cartSubtotal = subtotal;

  if (cartItems.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Cart</Text>
        </View>
        <View style={styles.emptyContainer}>
          <MaterialIcons name="shopping-cart" size={60} color={isDark ? '#AAAAAA' : '#666666'} />
          <Text style={styles.emptyText}>Your cart is empty</Text>
          <TouchableOpacity
            style={styles.continueButton}
            onPress={() => router.push('/(tabs)/menu')}
          >
            <Text style={styles.continueButtonText}>Continue Shopping</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
        <TouchableOpacity onPress={() => clearCart()}>
          <Text style={styles.clearButton}>Clear Cart</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {cartItems.map((item: any) => (
          <View key={item.id} style={styles.cartItem}>
            {item.product_image ? (
              <Image source={{ uri: item.product_image }} style={styles.itemImage} />
            ) : (
              <View style={[styles.itemImage, styles.itemImageFallback]}>
                <MaterialIcons name="fastfood" size={20} color="#6F4E37" />
              </View>
            )}
            <View style={styles.itemDetails}>
              <View>
                <Text style={styles.itemName} numberOfLines={1}>
                  {item.product_name}
                </Text>
                <Text style={styles.itemSize}>
                  Size: {item.size.charAt(0).toUpperCase() + item.size.slice(1)}
                </Text>
                <Text style={styles.itemPrice}>₱{item.price.toFixed(2)}</Text>
              </View>
              <View style={styles.itemActions}>
                <View style={styles.quantityControl}>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                  >
                    <MaterialIcons name="remove" size={16} color="#FFFFFF" />
                  </TouchableOpacity>
                  <Text style={styles.quantityText}>{item.quantity}</Text>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                  >
                    <MaterialIcons name="add" size={16} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => handleRemoveItem(item.id)}
                >
                  <MaterialIcons name="delete" size={20} color="#D32F2F" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>₱{cartSubtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery Fee</Text>
          <Text style={styles.summaryValue}>₱50.00</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Tax (12%)</Text>
          <Text style={styles.summaryValue}>₱{(cartSubtotal * 0.12).toFixed(2)}</Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>
            ₱{(cartSubtotal + 50 + cartSubtotal * 0.12).toFixed(2)}
          </Text>
        </View>
        <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
          <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
