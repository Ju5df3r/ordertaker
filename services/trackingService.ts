import { apiClient } from './api';

export interface GPSCoordinates {
  latitude: number;
  longitude: number;
  accuracy?: number;
  speed?: number;
  heading?: number;
}

export interface DeliveryTracking {
  id: number;
  order_id: number;
  rider_id: number;
  status: string;
  pickup_latitude?: number;
  pickup_longitude?: number;
  delivery_latitude?: number;
  delivery_longitude?: number;
  distance_km?: number;
  estimated_arrival?: string;
  actual_arrival?: string;
  rider_first_name?: string;
  rider_last_name?: string;
  rider_phone?: string;
  rider_current_latitude?: number;
  rider_current_longitude?: number;
  order_number?: string;
  order_status?: string;
  delivery_address?: string;
  gps_history?: Array<{
    latitude: number;
    longitude: number;
    recorded_at: string;
  }>;
}

export const trackingService = {
  async updateRiderLocation(data: {
    latitude: number;
    longitude: number;
    delivery_id?: number;
    accuracy?: number;
    speed?: number;
    heading?: number;
  }): Promise<{ success: boolean; message: string }> {
    return apiClient.post('/tracking.php', data);
  },

  async setRiderOnlineStatus(isOnline: boolean): Promise<{ success: boolean; message: string }> {
    return apiClient.post('/tracking.php', { is_online: isOnline });
  },

  async getDeliveryTracking(orderId: number): Promise<{
    success: boolean;
    data: DeliveryTracking;
  }> {
    return apiClient.get('/tracking.php', { order_id: orderId });
  },

  async getRiderLocation(riderId: number): Promise<{
    success: boolean;
    data: {
      id: number;
      first_name: string;
      last_name: string;
      current_latitude?: number;
      current_longitude?: number;
      last_location_update?: string;
      is_online: boolean;
    };
  }> {
    return apiClient.get('/tracking.php', { rider_id: riderId });
  },

  async getAllActiveRiders(): Promise<{
    success: boolean;
    data: Array<{
      id: number;
      first_name: string;
      last_name: string;
      current_latitude?: number;
      current_longitude?: number;
      last_location_update?: string;
      is_online: boolean;
    }>;
  }> {
    return apiClient.get('/tracking.php');
  },
};
