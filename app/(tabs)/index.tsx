import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useMutation, useQuery } from '@tanstack/react-query';
import { productService, Category, Product } from '../../services/productService';
import { trackingService } from '../../services/trackingService';
import { useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuthStore } from '../../store/authStore';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { user, updateUser } = useAuthStore();
  const isRider = user?.role === 'rider';

  const riderOnlineMutation = useMutation({
    mutationFn: (isOnline: boolean) => trackingService.setRiderOnlineStatus(isOnline),
    onSuccess: (_response, isOnline) => {
      updateUser({ is_online: isOnline });
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || 'Unable to update rider status.';
      Alert.alert('Status update failed', message);
    },
  });

  const { data: categories, isLoading: categoriesLoading, error: categoriesError } = useQuery({
    queryKey: ['categories'],
    queryFn: () => productService.getCategories(),
    retry: false,
  });

  const { data: featuredProducts, isLoading: featuredLoading, error: featuredError } = useQuery({
    queryKey: ['featured-products'],
    queryFn: () => productService.getProducts({ featured: true, limit: 6 }),
    retry: false,
  });

  const { data: bestSellers, isLoading: bestSellersLoading, error: bestSellersError } = useQuery({
    queryKey: ['best-sellers'],
    queryFn: () => productService.getProducts({ best_seller: true, limit: 6 }),
    retry: false,
  });

  const quickActions = [
    { label: 'Coffee', icon: 'local-cafe', screen: '/menu?category=1' },
    { label: 'Offers', icon: 'local-offer', screen: '/menu?featured=true' },
    { label: 'Best', icon: 'whatshot', screen: '/menu?best_seller=true' },
  ];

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
    greeting: {
      fontSize: 13,
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: 1.2,
      color: '#A67C52',
      marginBottom: 4,
    },
    headerTitle: {
      fontSize: 30,
      fontWeight: '800',
      color: isDark ? '#F5E7D8' : '#2C1810',
      marginBottom: 4,
      letterSpacing: -0.8,
    },
    headerSubtitle: {
      fontSize: 15,
      color: isDark ? '#CBBFB7' : '#6B584C',
    },
    heroSection: {
      marginHorizontal: 20,
      marginTop: 18,
      borderRadius: 28,
      overflow: 'hidden',
      height: 220,
      backgroundColor: '#000',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.18,
      shadowRadius: 20,
      elevation: 6,
    },
    heroImage: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },
    heroOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(18, 11, 8, 0.38)',
      justifyContent: 'flex-end',
      padding: 20,
    },
    heroBadge: {
      alignSelf: 'flex-start',
      backgroundColor: 'rgba(255,255,255,0.18)',
      borderRadius: 999,
      paddingHorizontal: 10,
      paddingVertical: 6,
      color: '#F9F1EA',
      fontSize: 11,
      fontWeight: '700',
      marginBottom: 8,
      letterSpacing: 0.8,
      textTransform: 'uppercase',
    },
    heroText: {
      color: '#FFFFFF',
      fontSize: 28,
      fontWeight: '800',
      letterSpacing: -0.7,
      marginBottom: 6,
    },
    heroSubText: {
      color: '#F2E6DC',
      fontSize: 14,
      marginBottom: 16,
      maxWidth: 220,
    },
    heroButton: {
      alignSelf: 'flex-start',
      backgroundColor: '#F4A833',
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 12,
    },
    heroButtonText: {
      color: '#2A190C',
      fontWeight: '800',
      fontSize: 13,
    },
    quickActionRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      marginTop: 18,
      marginBottom: 10,
    },
    quickAction: {
      flex: 1,
      backgroundColor: isDark ? '#1D1A18' : '#FFF',
      borderRadius: 16,
      paddingVertical: 14,
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.06,
      shadowRadius: 10,
      elevation: 2,
    },
    quickActionText: {
      marginTop: 6,
      color: isDark ? '#F4E7D8' : '#3A2A22',
      fontSize: 11,
      fontWeight: '700',
    },
    section: {
      marginTop: 22,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      marginBottom: 14,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: '800',
      color: isDark ? '#F5E7D8' : '#2C1810',
      letterSpacing: -0.4,
    },
    seeAllButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 4,
    },
    seeAllText: {
      color: '#8B5E3C',
      fontSize: 13,
      fontWeight: '700',
      marginRight: 4,
    },
    categoriesScrollView: {
      paddingHorizontal: 20,
      paddingBottom: 8,
    },
    categoryItem: {
      marginRight: 12,
      alignItems: 'center',
    },
    categoryImage: {
      width: 72,
      height: 72,
      borderRadius: 24,
      marginBottom: 8,
      backgroundColor: isDark ? '#2A241F' : '#F1E4D6',
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: isDark ? '#3A3029' : '#E6D8C5',
      overflow: 'hidden',
    },
    categoryName: {
      fontSize: 12,
      color: isDark ? '#CDBCB3' : '#5B463B',
      textAlign: 'center',
      fontWeight: '600',
    },
    productsScrollView: {
      paddingHorizontal: 20,
      paddingBottom: 12,
    },
    productCard: {
      width: (width - 60) / 2,
      backgroundColor: isDark ? '#1E1A18' : '#FFFFFF',
      borderRadius: 20,
      overflow: 'hidden',
      marginRight: 14,
      marginBottom: 18,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.08,
      shadowRadius: 18,
      elevation: 3,
    },
    productImage: {
      width: '100%',
      height: 136,
      resizeMode: 'cover',
      backgroundColor: isDark ? '#2F2A28' : '#F7F2ED',
    },
    productImageFallback: {
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: isDark ? '#2A241F' : '#F1E4D6',
    },
    productInfo: {
      padding: 12,
    },
    productName: {
      fontSize: 14,
      fontWeight: '700',
      color: isDark ? '#F8EDE2' : '#2C1810',
      marginBottom: 6,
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
      color: isDark ? '#BCB0A8' : '#6E5C52',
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
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 20,
    },
    errorContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 20,
    },
    errorText: {
      fontSize: 14,
      color: isDark ? '#CDBCB3' : '#5B463B',
      textAlign: 'center',
      marginHorizontal: 30,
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

  const isLoading = categoriesLoading || featuredLoading || bestSellersLoading;
  const hasError = categoriesError || featuredError || bestSellersError;
  const riderIsOnline = !!user?.is_online;

  if (isRider) {
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Rider Mode</Text>
          <Text style={styles.headerTitle}>Delivery Ready</Text>
          <Text style={styles.headerSubtitle}>Clock in when you are available to accept delivery orders.</Text>
        </View>

        <View style={{ marginHorizontal: 20, marginTop: 22 }}>
          <View style={{
            backgroundColor: isDark ? '#1D1A18' : '#FFF',
            borderRadius: 24,
            padding: 20,
            borderWidth: 1,
            borderColor: isDark ? '#352D2A' : '#EFE2D5',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.08,
            shadowRadius: 16,
            elevation: 3,
          }}>
            <Text style={{
              fontSize: 12,
              fontWeight: '800',
              letterSpacing: 1.2,
              textTransform: 'uppercase',
              color: '#8B5E3C',
              marginBottom: 8,
            }}>
              Delivery status
            </Text>
            <Text style={{
              fontSize: 28,
              fontWeight: '800',
              color: isDark ? '#F5E7D8' : '#2C1810',
              marginBottom: 10,
            }}>
              {riderIsOnline ? 'Clocked In' : 'Clocked Out'}
            </Text>
            <Text style={{
              fontSize: 15,
              color: isDark ? '#CDBCB3' : '#5B463B',
              marginBottom: 18,
            }}>
              {riderIsOnline
                ? 'You are online and available for delivery jobs.'
                : 'You are offline and will not receive delivery assignments.'}
            </Text>

            <TouchableOpacity
              style={{
                backgroundColor: riderIsOnline ? '#D9534F' : '#8B5E3C',
                borderRadius: 16,
                paddingVertical: 14,
                alignItems: 'center',
              }}
              onPress={() => riderOnlineMutation.mutate(!riderIsOnline)}
              disabled={riderOnlineMutation.isPending}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '800' }}>
                {riderOnlineMutation.isPending ? 'Updating...' : riderIsOnline ? 'Clock Out' : 'Clock In'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Delivery Queue</Text>
          </View>
          <View style={{ marginHorizontal: 20, marginBottom: 20, padding: 18, borderRadius: 18, backgroundColor: isDark ? '#1D1A18' : '#FFF' }}>
            <Text style={{ color: isDark ? '#F5E7D8' : '#2C1810', fontSize: 18, fontWeight: '700', marginBottom: 8 }}>
              Assigned deliveries
            </Text>
            <Text style={{ color: isDark ? '#CDBCB3' : '#5B463B', fontSize: 14, lineHeight: 22 }}>
              {riderIsOnline
                ? 'Your active delivery assignments will appear in the Orders tab once they are assigned by the admin.'
                : 'Clock in to become available for incoming delivery assignments from the branch admin.'}
            </Text>
            <TouchableOpacity
              style={{
                marginTop: 18,
                backgroundColor: isDark ? '#2B2523' : '#F8F1EC',
                borderRadius: 12,
                paddingVertical: 12,
                alignItems: 'center',
              }}
              onPress={() => router.push('/orders')}
            >
              <Text style={{ color: isDark ? '#F5E7D8' : '#2C1810', fontWeight: '700' }}>View delivery orders</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    );
  }

  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Brewed daily</Text>
          <Text style={styles.headerTitle}>COFFEE LANG</Text>
          <Text style={styles.headerSubtitle}>Premium Coffee Experience</Text>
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
          <Text style={styles.greeting}>Brewed daily</Text>
          <Text style={styles.headerTitle}>COFFEE LANG</Text>
          <Text style={styles.headerSubtitle}>Premium Coffee Experience</Text>
        </View>
        <View style={styles.errorContainer}>
          <MaterialIcons name="error-outline" size={40} color="#8B5E3C" />
          <Text style={styles.errorText}>
            Unable to load data. Please make sure the backend server is running.
          </Text>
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
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Brewed daily</Text>
        <Text style={styles.headerTitle}>COFFEE LANG</Text>
        <Text style={styles.headerSubtitle}>Premium coffee for your everyday rituals.</Text>
      </View>

      <View style={styles.heroSection}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800' }}
          style={styles.heroImage}
        />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroBadge}>Today's special</Text>
          <Text style={styles.heroText}>Start your day right</Text>
          <Text style={styles.heroSubText}>Warm espresso, silky lattes, and cozy moments.</Text>
          <TouchableOpacity style={styles.heroButton} onPress={() => router.push('/menu')}>
            <Text style={styles.heroButtonText}>Order now</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.quickActionRow}>
        {quickActions.map((action) => (
          <TouchableOpacity
            key={action.label}
            style={styles.quickAction}
            onPress={() => router.push(action.screen)}
          >
            <MaterialIcons name={action.icon as any} size={22} color="#8B5E3C" />
            <Text style={styles.quickActionText}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity style={styles.seeAllButton} onPress={() => router.push('/menu')}>
            <Text style={styles.seeAllText}>See all</Text>
            <MaterialIcons name="arrow-forward" size={16} color="#8B5E3C" />
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScrollView}>
          {categories?.data?.map((category: Category) => (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryItem}
              onPress={() => router.push(`/menu?category=${category.id}`)}
            >
              <View style={styles.categoryImage}>
                {category.image ? (
                  <Image source={{ uri: category.image }} style={styles.categoryImage} />
                ) : (
                  <MaterialIcons name="category" size={32} color="#8B5E3C" />
                )}
              </View>
              <Text style={styles.categoryName}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured</Text>
          <TouchableOpacity style={styles.seeAllButton} onPress={() => router.push('/menu?featured=true')}>
            <Text style={styles.seeAllText}>See all</Text>
            <MaterialIcons name="arrow-forward" size={16} color="#8B5E3C" />
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.productsScrollView}>
          {featuredProducts?.data?.map((product: Product) => {
            const productImageUrl = product.primary_image || '';

            return (
              <TouchableOpacity
                key={product.id}
                style={styles.productCard}
                onPress={() => router.push(`/product/${product.id}`)}
              >
                <View>
                  {productImageUrl ? (
                    <Image source={{ uri: productImageUrl }} style={styles.productImage} />
                  ) : (
                    <View style={[styles.productImage, styles.productImageFallback]}>
                      <MaterialIcons name="fastfood" size={32} color="#8B5E3C" />
                    </View>
                  )}
                  {product.is_3d_model && (
                    <View style={styles.threeDBadge}>
                      <Text style={styles.threeDBadgeText}>3D</Text>
                    </View>
                  )}
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
                  <Text style={styles.productPrice}>₱{product.min_price} - ₱{product.max_price}</Text>
                  <View style={styles.ratingContainer}>
                    <MaterialIcons name="star" size={14} style={styles.ratingStar} />
                    <Text style={styles.ratingText}>{product.rating?.toFixed(1) || '0.0'} ({product.total_reviews || 0})</Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Best sellers</Text>
          <TouchableOpacity style={styles.seeAllButton} onPress={() => router.push('/menu?best_seller=true')}>
            <Text style={styles.seeAllText}>See all</Text>
            <MaterialIcons name="arrow-forward" size={16} color="#8B5E3C" />
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.productsScrollView}>
          {bestSellers?.data?.map((product: Product) => {
            const productImageUrl = product.primary_image || '';

            return (
              <TouchableOpacity
                key={product.id}
                style={styles.productCard}
                onPress={() => router.push(`/product/${product.id}`)}
              >
                <View>
                  {productImageUrl ? (
                    <Image source={{ uri: productImageUrl }} style={styles.productImage} />
                  ) : (
                    <View style={[styles.productImage, styles.productImageFallback]}>
                      <MaterialIcons name="fastfood" size={32} color="#8B5E3C" />
                    </View>
                  )}
                  {product.is_3d_model && (
                    <View style={styles.threeDBadge}>
                      <Text style={styles.threeDBadgeText}>3D</Text>
                    </View>
                  )}
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
                  <Text style={styles.productPrice}>₱{product.min_price} - ₱{product.max_price}</Text>
                  <View style={styles.ratingContainer}>
                    <MaterialIcons name="star" size={14} style={styles.ratingStar} />
                    <Text style={styles.ratingText}>{product.rating?.toFixed(1) || '0.0'} ({product.total_reviews || 0})</Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </ScrollView>
  );
}
