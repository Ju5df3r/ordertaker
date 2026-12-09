import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  useWindowDimensions,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { productService } from '../../services/productService';
import { useCartStore } from '../../store/cartStore';
import { useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function ProductScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { width, height } = useWindowDimensions();
  const isCompact = width < 420;
  const { addItem } = useCartStore();
  const [selectedSize, setSelectedSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', params.id],
    queryFn: () => productService.getProduct(Number(params.id ?? 0)),
    enabled: !!params.id,
  });

  const productData = product?.data ?? null;
  const sizes = Array.isArray(productData?.sizes) ? productData.sizes : [];
  const selectedSizeData = sizes.find((size) => size.size === selectedSize) ?? null;
  const hasSizes = sizes.length > 0;

  const handleAddToCart = () => {
    if (!productData) return;

    addItem({
      product_id: productData.id,
      product_name: productData.name,
      size: selectedSize,
      quantity,
      price: selectedSizeData?.price ?? 0,
      notes,
      product_image: productData.primary_image,
    });

    router.push('/cart');
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? '#1A1A1A' : '#FAFAFA',
    },
    scrollView: {
      flex: 1,
    },
    imageContainer: {
      width: '100%',
      height: Math.min(320, Math.max(220, height * 0.38)),
      backgroundColor: isDark ? '#2D2D2D' : '#FFFFFF',
    },
    productImage: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },
    productImageFallback: {
      backgroundColor: isDark ? '#2D2D2D' : '#F6F1ED',
      justifyContent: 'center',
      alignItems: 'center',
    },
    threeDBadge: {
      position: 'absolute',
      top: 20,
      right: 20,
      backgroundColor: 'rgba(111, 78, 55, 0.9)',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 15,
    },
    threeDBadgeText: {
      color: '#FFFFFF',
      fontSize: 12,
      fontWeight: 'bold',
    },
    backButton: {
      position: 'absolute',
      top: 20,
      left: 20,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      borderRadius: 20,
      padding: 10,
    },
    content: {
      padding: 20,
      backgroundColor: isDark ? '#1A1A1A' : '#FAFAFA',
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      marginTop: -30,
    },
    productName: {
      fontSize: 24,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
      marginBottom: 5,
    },
    productDescription: {
      fontSize: 14,
      color: isDark ? '#AAAAAA' : '#666666',
      marginBottom: 15,
      lineHeight: 20,
    },
    ratingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 15,
    },
    ratingStar: {
      color: '#FFD700',
      marginRight: 5,
    },
    ratingText: {
      fontSize: 14,
      color: isDark ? '#AAAAAA' : '#666666',
    },
    infoContainer: {
      backgroundColor: isDark ? '#2D2D2D' : '#FFFFFF',
      borderRadius: 15,
      padding: 15,
      marginBottom: 15,
    },
    infoLabel: {
      fontSize: 12,
      color: isDark ? '#AAAAAA' : '#666666',
      marginBottom: 5,
    },
    infoText: {
      fontSize: 14,
      color: isDark ? '#FFFFFF' : '#2C1810',
    },
    sizeSelector: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginHorizontal: -5,
      marginBottom: 15,
    },
    sizeButton: {
      flexBasis: isCompact ? '31%' : '32%',
      minWidth: 90,
      flexGrow: 1,
      paddingVertical: 12,
      paddingHorizontal: 8,
      borderRadius: 10,
      alignItems: 'center',
      backgroundColor: isDark ? '#2D2D2D' : '#FFFFFF',
      borderWidth: 1,
      borderColor: isDark ? '#3D3D3D' : '#E0E0E0',
      marginHorizontal: 5,
      marginBottom: 10,
    },
    sizeButtonActive: {
      backgroundColor: isDark ? '#8B6914' : '#6F4E37',
      borderColor: isDark ? '#8B6914' : '#6F4E37',
    },
    sizeButtonText: {
      fontSize: 14,
      color: isDark ? '#AAAAAA' : '#666666',
      fontWeight: '600',
    },
    sizeButtonTextActive: {
      color: '#FFFFFF',
    },
    sizePrice: {
      fontSize: 12,
      color: isDark ? '#AAAAAA' : '#666666',
      marginTop: 2,
    },
    sizePriceActive: {
      color: '#FFFFFF',
    },
    quantityContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: isDark ? '#2D2D2D' : '#FFFFFF',
      borderRadius: 10,
      padding: 15,
      marginBottom: 15,
    },
    quantityButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: isDark ? '#3D3D3D' : '#F5F5F5',
      justifyContent: 'center',
      alignItems: 'center',
    },
    quantityText: {
      fontSize: 18,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
    },
    notesInput: {
      backgroundColor: isDark ? '#2D2D2D' : '#FFFFFF',
      borderRadius: 10,
      padding: 15,
      fontSize: 14,
      color: isDark ? '#FFFFFF' : '#2C1810',
      borderWidth: 1,
      borderColor: isDark ? '#3D3D3D' : '#E0E0E0',
      marginBottom: 15,
      minHeight: 80,
    },
    footer: {
      padding: 20,
      backgroundColor: isDark ? '#2D2D2D' : '#FFFFFF',
      borderTopWidth: 1,
      borderTopColor: isDark ? '#3D3D3D' : '#E0E0E0',
    },
    priceContainer: {
      marginBottom: 15,
    },
    priceLabel: {
      fontSize: 14,
      color: isDark ? '#AAAAAA' : '#666666',
    },
    priceText: {
      fontSize: 28,
      fontWeight: 'bold',
      color: isDark ? '#8B6914' : '#6F4E37',
    },
    addToCartButton: {
      backgroundColor: isDark ? '#8B6914' : '#6F4E37',
      borderRadius: 10,
      padding: 15,
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'center',
    },
    addToCartButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '600',
      marginLeft: 10,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    errorContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    errorText: {
      fontSize: 16,
      color: isDark ? '#AAAAAA' : '#666666',
      textAlign: 'center',
    },
  });

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={isDark ? '#8B6914' : '#6F4E37'} />
      </View>
    );
  }

  if (!productData) {
    return (
      <View style={styles.errorContainer}>
        <MaterialIcons name="error-outline" size={60} color={isDark ? '#AAAAAA' : '#666666'} />
        <Text style={styles.errorText}>Product not found</Text>
      </View>
    );
  }

  const productName = String(productData.name ?? 'Product');
  const productDescription = String(productData.description ?? '');
  const ratingValue = Number(productData.rating ?? 0);
  const totalReviews = Number(productData.total_reviews ?? 0);
  const totalPrice = Number(selectedSizeData?.price ?? 0) * quantity;

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.imageContainer}>
          {productData?.primary_image ? (
            <Image source={{ uri: productData.primary_image }} style={styles.productImage} />
          ) : (
            <View style={[styles.productImage, styles.productImageFallback]}>
              <MaterialIcons name="fastfood" size={44} color={isDark ? '#F5D6A0' : '#6F4E37'} />
            </View>
          )}
          {productData.is_3d_model ? (
            <View style={styles.threeDBadge}>
              <Text style={styles.threeDBadgeText}>3D View Available</Text>
            </View>
          ) : null}
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <MaterialIcons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={styles.productName}>{productName}</Text>
          <Text style={styles.productDescription}>{productDescription}</Text>

          <View style={styles.ratingContainer}>
            <MaterialIcons name="star" size={20} style={styles.ratingStar} />
            <Text style={styles.ratingText}>
              {`${ratingValue.toFixed(1)} (${totalReviews} reviews)`}
            </Text>
          </View>

          {productData.ingredients ? (
            <View style={styles.infoContainer}>
              <Text style={styles.infoLabel}>Ingredients</Text>
              <Text style={styles.infoText}>{String(productData.ingredients)}</Text>
            </View>
          ) : null}

          {productData.calories ? (
            <View style={styles.infoContainer}>
              <Text style={styles.infoLabel}>Calories</Text>
              <Text style={styles.infoText}>{`${String(productData.calories)} kcal`}</Text>
            </View>
          ) : null}

          <Text style={styles.infoLabel}>Select Size</Text>
          {hasSizes ? (
            <View style={styles.sizeSelector}>
              {sizes.map((size) => {
                const sizeLabel = String(size.size ?? '').charAt(0).toUpperCase() + String(size.size ?? '').slice(1);
                const isSelected = selectedSize === size.size;
                 return (
                  <TouchableOpacity
                    key={String(size.size)}
                    style={[styles.sizeButton, isSelected && styles.sizeButtonActive]}
                    onPress={() => setSelectedSize(size.size)}
                  >
                    <Text style={[styles.sizeButtonText, isSelected && styles.sizeButtonTextActive]}>
                      {sizeLabel}
                    </Text>
                    <Text style={[styles.sizePrice, isSelected && styles.sizePriceActive]}>
                      {`₱${Number(size.price ?? 0)}`}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ) : (
            <Text style={styles.infoText}>No sizes available for this product.</Text>
          )}

          <View style={styles.quantityContainer}>
            <TouchableOpacity style={styles.quantityButton} onPress={() => setQuantity(Math.max(1, quantity - 1))}>
              <MaterialIcons name="remove" size={20} color={isDark ? '#FFFFFF' : '#2C1810'} />
            </TouchableOpacity>
            <Text style={styles.quantityText}>{String(quantity)}</Text>
            <TouchableOpacity style={styles.quantityButton} onPress={() => setQuantity(quantity + 1)}>
              <MaterialIcons name="add" size={20} color={isDark ? '#FFFFFF' : '#2C1810'} />
            </TouchableOpacity>
          </View>

          <Text style={styles.infoLabel}>Special Instructions</Text>
          <TextInput
            style={styles.notesInput}
            placeholder="Add any special requests..."
            placeholderTextColor={isDark ? '#666666' : '#999999'}
            value={notes}
            onChangeText={setNotes}
            multiline
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Total Price</Text>
          <Text style={styles.priceText}>{`₱${totalPrice.toFixed(2)}`}</Text>
        </View>
        <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
          <MaterialIcons name="shopping-cart" size={24} color="#FFFFFF" />
          <Text style={styles.addToCartButtonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
