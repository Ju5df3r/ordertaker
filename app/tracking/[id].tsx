import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { trackingService } from '../../services/trackingService';
import { useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import CustomMapView from '../../components/MapView';

export default function TrackingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [polling, setPolling] = useState(true);

  const { data: trackingData, isLoading } = useQuery({
    queryKey: ['tracking', params.id],
    queryFn: () => trackingService.getDeliveryTracking(parseInt(params.id as string)),
    enabled: !!params.id && polling,
    refetchInterval: 5000, // Poll every 5 seconds
  });

  useEffect(() => {
    return () => {
      setPolling(false);
    };
  }, []);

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
    trackingCard: {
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
    statusContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 15,
    },
    statusIcon: {
      marginRight: 10,
    },
    statusText: {
      fontSize: 18,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
    },
    riderInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 15,
    },
    riderAvatar: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: isDark ? '#3D3D3D' : '#F5F5F5',
      marginRight: 15,
      justifyContent: 'center',
      alignItems: 'center',
    },
    riderDetails: {
      flex: 1,
    },
    riderName: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#FFFFFF' : '#2C1810',
      marginBottom: 2,
    },
    riderPhone: {
      fontSize: 14,
      color: isDark ? '#AAAAAA' : '#666666',
    },
    callButton: {
      backgroundColor: isDark ? '#8B6914' : '#6F4E37',
      borderRadius: 25,
      width: 50,
      height: 50,
      justifyContent: 'center',
      alignItems: 'center',
    },
    timeline: {
      marginTop: 20,
    },
    timelineItem: {
      flexDirection: 'row',
      marginBottom: 20,
    },
    timelineDot: {
      width: 12,
      height: 12,
      borderRadius: 6,
      backgroundColor: isDark ? '#3D3D3D' : '#E0E0E0',
      marginRight: 15,
      marginTop: 3,
    },
    timelineDotActive: {
      backgroundColor: isDark ? '#8B6914' : '#6F4E37',
    },
    timelineContent: {
      flex: 1,
    },
    timelineTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: isDark ? '#FFFFFF' : '#2C1810',
      marginBottom: 2,
    },
    timelineTime: {
      fontSize: 12,
      color: isDark ? '#AAAAAA' : '#666666',
    },
    mapPlaceholder: {
      height: 200,
      backgroundColor: isDark ? '#3D3D3D' : '#E0E0E0',
      borderRadius: 15,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 15,
    },
    mapPlaceholderText: {
      fontSize: 14,
      color: isDark ? '#AAAAAA' : '#666666',
    },
    infoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 10,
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
    sectionTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
      marginBottom: 15,
    },
  });

  const getStatusSteps = () => {
    const steps = [
      { key: 'assigned', label: 'Order Assigned' },
      { key: 'accepted', label: 'Rider Accepted' },
      { key: 'en_route_to_shop', label: 'En Route to Shop' },
      { key: 'at_shop', label: 'At Shop' },
      { key: 'picked_up', label: 'Order Picked Up' },
      { key: 'en_route_to_customer', label: 'En Route to Customer' },
      { key: 'nearby', label: 'Nearby' },
      { key: 'delivered', label: 'Delivered' },
    ];

    const currentStatus = trackingData?.data?.status || 'assigned';
    const currentIndex = steps.findIndex((step) => step.key === currentStatus);

    return steps.map((step, index) => ({
      ...step,
      active: index <= currentIndex,
    }));
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={isDark ? '#8B6914' : '#6F4E37'} />
      </View>
    );
  }

  if (!trackingData?.data) {
    return (
      <View style={styles.loadingContainer}>
        <MaterialIcons name="error-outline" size={40} color={isDark ? '#AAAAAA' : '#666666'} />
      </View>
    );
  }

  const data = trackingData.data;
  const statusSteps = getStatusSteps();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color={isDark ? '#FFFFFF' : '#2C1810'} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Track Order</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.trackingCard}>
          <View style={styles.statusContainer}>
            <MaterialIcons name="local-shipping" size={24} color={isDark ? '#8B6914' : '#6F4E37'} style={styles.statusIcon} />
            <Text style={styles.statusText}>
              {data.status.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
            </Text>
          </View>

          {data.rider_first_name && (
            <View style={styles.riderInfo}>
              <View style={styles.riderAvatar}>
                <MaterialIcons name="person" size={24} color={isDark ? '#AAAAAA' : '#666666'} />
              </View>
              <View style={styles.riderDetails}>
                <Text style={styles.riderName}>
                  {data.rider_first_name} {data.rider_last_name}
                </Text>
                <Text style={styles.riderPhone}>{data.rider_phone}</Text>
              </View>
              <TouchableOpacity style={styles.callButton}>
                <MaterialIcons name="call" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          )}

          {data.estimated_arrival && (
            <View style={styles.infoRow}>
              <MaterialIcons name="schedule" size={20} style={styles.infoIcon} />
              <Text style={styles.infoText}>
                ETA: {new Date(data.estimated_arrival).toLocaleTimeString()}
              </Text>
            </View>
          )}

          {data.distance_km && (
            <View style={styles.infoRow}>
              <MaterialIcons name="straighten" size={20} style={styles.infoIcon} />
              <Text style={styles.infoText}>Distance: {data.distance_km.toFixed(1)} km</Text>
            </View>
          )}
        </View>

        { (data.delivery_latitude || data.delivery_longitude || data.rider_current_latitude || data.rider_current_longitude) ? (
          <CustomMapView
            shopLocation={{ latitude: data.pickup_latitude ?? data.delivery_latitude ?? 0, longitude: data.pickup_longitude ?? data.delivery_longitude ?? 0 }}
            riderLocation={ data.rider_current_latitude && data.rider_current_longitude ? { latitude: Number(data.rider_current_latitude), longitude: Number(data.rider_current_longitude) } : undefined }
            customerLocation={ data.delivery_latitude && data.delivery_longitude ? { latitude: Number(data.delivery_latitude), longitude: Number(data.delivery_longitude) } : undefined }
            route={ (data.gps_history || []).map((g: any) => ({ latitude: Number(g.latitude), longitude: Number(g.longitude) })) }
            showShopMarker={true}
            showRiderMarker={true}
            showCustomerMarker={true}
          />
        ) : (
          <View style={styles.mapPlaceholder}>
            <MaterialIcons name="map" size={40} color={isDark ? '#AAAAAA' : '#666666'} />
            <Text style={styles.mapPlaceholderText}>
              Waiting for location data...
            </Text>
          </View>
        )}

        <View style={styles.trackingCard}>
          <Text style={styles.sectionTitle}>Delivery Progress</Text>
          <View style={styles.timeline}>
            {statusSteps.map((step, index) => (
              <View key={step.key} style={styles.timelineItem}>
                <View
                  style={[
                    styles.timelineDot,
                    step.active && styles.timelineDotActive,
                  ]}
                />
                <View style={styles.timelineContent}>
                  <Text style={styles.timelineTitle}>{step.label}</Text>
                  {step.active && index === statusSteps.findIndex((s) => s.active) && (
                    <Text style={styles.timelineTime}>In Progress</Text>
                  )}
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}
