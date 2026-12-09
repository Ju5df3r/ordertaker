import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  ActivityIndicator,
  Image,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { productService, Category, Product } from '../../services/productService';
import { useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function MenuScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number | null>(
    params.category ? parseInt(params.category as string) : null
  );

  const { data: categories, isLoading: categoriesLoading, error: categoriesError } = useQuery({
    queryKey: ['categories'],
    queryFn: () => productService.getCategories(),
    retry: false,
  });

  const { data: products, isLoading: productsLoading, error: productsError } = useQuery({
    queryKey: ['products', selectedCategory, searchQuery],
    queryFn: () =>
      productService.getProducts({
        category_id: selectedCategory || undefined,
        search: searchQuery || undefined,
        featured: params.featured === 'true' ? true : undefined,
        best_seller: params.best_seller === 'true' ? true : undefined,
      }),
    retry: false,
    enabled: true,
  });

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? '#11110F' : '#F5F0EA',
    },
    header: {
      paddingHorizontal: 20,
      paddingTop: 58,
      paddingBottom: 18,
      backgroundColor: isDark ? '#1F1A17' : '#FFFDFB',
      borderBottomLeftRadius: 24,
      borderBottomRightRadius: 24,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.08,
      shadowRadius: 14,
      elevation: 4,
    },
    eyebrow: {
      fontSize: 12,
      fontWeight: '700',
      letterSpacing: 1.2,
      color: '#A67C52',
      textTransform: 'uppercase',
      marginBottom: 6,
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: '800',
      color: isDark ? '#F5E7D8' : '#2C1810',
      marginBottom: 14,
      letterSpacing: -0.8,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#211C1A' : '#F2E8DF',
      borderRadius: 16,
      paddingHorizontal: 14,
      paddingVertical: 12,
      borderWidth: 1,
      borderColor: isDark ? '#382E2A' : '#E7D7C8',
    },
    searchIcon: {
      marginRight: 10,
      color: '#8B5E3C',
    },
    searchInput: {
      flex: 1,
      fontSize: 15,
      color: isDark ? '#F8EDE2' : '#2C1810',
      fontWeight: '600',
    },
    categoriesScrollView: {
      paddingHorizontal: 20,
      paddingVertical: 18,
      backgroundColor: 'transparent',
    },
    categoryChip: {
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 999,
      marginRight: 10,
      backgroundColor: isDark ? '#241F1D' : '#F7F2EE',
      borderWidth: 1,
      borderColor: isDark ? '#382E2A' : '#E7D7C8',
    },
    categoryChipActive: {
      backgroundColor: '#8B5E3C',
      borderColor: '#8B5E3C',
    },
    categoryChipText: {
      fontSize: 13,
      color: isDark ? '#D7C9C0' : '#5B463B',
      fontWeight: '700',
    },
    categoryChipTextActive: {
      color: '#FFFFFF',
    },
    productsContainer: {
      paddingHorizontal: 20,
      paddingBottom: 20,
    },
    productsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    productCard: {
      width: (width - 56) / 2,
      backgroundColor: isDark ? '#1E1A18' : '#FFFFFF',
      borderRadius: 20,
      overflow: 'hidden',
      marginBottom: 16,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.08,
      shadowRadius: 18,
      elevation: 3,
    },
    productImage: {
      width: '100%',
      height: 138,
      resizeMode: 'cover',
      backgroundColor: isDark ? '#2F2A28' : '#F7F2ED',
    },
    productInfo: {
      padding: 12,
    },
    productName: {
      fontSize: 14,
      fontWeight: '700',
      color: isDark ? '#F8EDE2' : '#2C1810',
      marginBottom: 5,
    },
    productDescription: {
      fontSize: 12,
      color: isDark ? '#B7ABA4' : '#6A554A',
      marginBottom: 8,
      lineHeight: 16,
    },
    productPrice: {
      fontSize: 16,
      fontWeight: '800',
      color: '#8B5E3C',
    },
    ratingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
    },
    ratingStar: {
      color: '#F4B942',
      marginRight: 3,
    },
    ratingText: {
      fontSize: 12,
      color: isDark ? '#B7ABA4' : '#6A554A',
      fontWeight: '600',
    },
    threeDBadge: {
      position: 'absolute',
      top: 10,
      right: 10,
      backgroundColor: 'rgba(139, 94, 60, 0.92)',
      paddingHorizontal: 8,
      paddingVertical: 5,
      borderRadius: 999,
    },
    threeDBadgeText: {
      color: '#FFFFFF',
      fontSize: 10,
      fontWeight: '800',
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 50,
    },
    emptyText: {
      fontSize: 16,
      color: isDark ? '#CDBCB3' : '#5B463B',
      marginTop: 12,
      fontWeight: '600',
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 50,
    },
    errorContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 50,
    },
    errorText: {
      fontSize: 14,
      color: isDark ? '#CDBCB3' : '#5B463B',
      textAlign: 'center',
      marginHorizontal: 20,
      marginTop: 16,
    },
    retryButton: {
      backgroundColor: '#8B5E3C',
      borderRadius: 12,
      paddingVertical: 10,
      paddingHorizontal: 20,
      marginTop: 14,
    },
    retryButtonText: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '700',
    },
  });

  const isLoading = categoriesLoading || productsLoading;
  const hasError = categoriesError || productsError;

  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Menu</Text>
          <Text style={styles.headerTitle}>Explore</Text>
          <View style={styles.searchContainer}>
            <MaterialIcons name="search" size={20} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search products..."
              placeholderTextColor={isDark ? '#8A7D78' : '#847267'}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#8B5E3C" />
        </View>
      </View>
    );
  }

  if (hasError) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Menu</Text>
          <Text style={styles.headerTitle}>Explore</Text>
          <View style={styles.searchContainer}>
            <MaterialIcons name="search" size={20} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search products..."
              placeholderTextColor={isDark ? '#8A7D78' : '#847267'}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>
        <View style={styles.errorContainer}>
          <MaterialIcons name="error-outline" size={40} color="#8B5E3C" />
          <Text style={styles.errorText}>Unable to load menu. Please make sure the backend server is running.</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => router.replace('/(tabs)')}
          >
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>Menu</Text>
        <Text style={styles.headerTitle}>Explore</Text>
        <View style={styles.searchContainer}>
          <MaterialIcons name="search" size={20} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            placeholderTextColor={isDark ? '#8A7D78' : '#847267'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScrollView}>
        <TouchableOpacity
          style={[styles.categoryChip, selectedCategory === null && styles.categoryChipActive]}
          onPress={() => setSelectedCategory(null)}
        >
          <Text style={[styles.categoryChipText, selectedCategory === null && styles.categoryChipTextActive]}>All</Text>
        </TouchableOpacity>
        {categories?.data?.map((category: Category) => (
          <TouchableOpacity
            key={category.id}
            style={[styles.categoryChip, selectedCategory === category.id && styles.categoryChipActive]}
            onPress={() => setSelectedCategory(category.id)}
          >
            <Text
              style={[
                styles.categoryChipText,
                selectedCategory === category.id && styles.categoryChipTextActive,
              ]}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.productsContainer} showsVerticalScrollIndicator={false}>
        {products?.data && Array.isArray(products.data) && products.data.length > 0 ? (
          <View style={styles.productsGrid}>
            {products.data.map((product: Product, index: number) => {
              const productName = product.name || 'Product';
              const productDesc = product.description || 'No description';
              const minPrice = product.min_price || product.price || '0';
              const maxPrice = product.max_price || product.price || '0';
              const rating = product.rating?.toFixed(1) || '0.0';
              const reviews = product.total_reviews || 0;
              const imageUrl = product.primary_image || product.image || '';
              const priceText = `₱${minPrice} - ₱${maxPrice}`;
              const ratingText = `${rating} (${reviews})`;

              return (
                <TouchableOpacity
                  key={product.id || index}
                  style={styles.productCard}
                  onPress={() => router.push(`/product/${product.id}`)}
                >
                  <View>
                    {imageUrl ? (
                      <Image source={{ uri: imageUrl }} style={styles.productImage} />
                    ) : (
                      <View style={[styles.productImage, styles.productImageFallback]}>
                        <MaterialIcons name="fastfood" size={32} color="#8B5E3C" />
                      </View>
                    )}
                    {product.is_3d_model ? (
                      <View style={styles.threeDBadge}>
                        <Text style={styles.threeDBadgeText}>3D</Text>
                      </View>
                    ) : null}
                  </View>

                  <View style={styles.productInfo}>
                    <Text style={styles.productName} numberOfLines={1}>{productName}</Text>
                    <Text style={styles.productDescription} numberOfLines={2}>{productDesc}</Text>
                    <Text style={styles.productPrice}>{priceText}</Text>
                    <View style={styles.ratingContainer}>
                      <MaterialIcons name="star" size={14} style={styles.ratingStar} />
                      <Text style={styles.ratingText}>{ratingText}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="search-off" size={40} color="#8B5E3C" />
            <Text style={styles.emptyText}>No products found</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
