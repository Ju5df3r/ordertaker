import { io, Socket } from 'socket.io-client';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

const runtimeEnv = (globalThis as any)?.process?.env ?? {};

const getSocketHost = (): string => {
  const envHost = runtimeEnv.EXPO_PUBLIC_SOCKET_URL;
  if (typeof envHost === 'string' && envHost.trim()) {
    try {
      return new URL(envHost).hostname;
    } catch {
      return envHost.replace(/^https?:\/\//i, '').split(':')[0];
    }
  }

  try {
    const hostUri =
      (Constants as any)?.expoConfig?.hostUri ??
      (Constants as any)?.manifest?.debuggerHost ??
      (Constants as any)?.manifest2?.extra?.expoClient?.hostUri;

    if (typeof hostUri === 'string' && hostUri.trim()) {
      const host = hostUri.split(':')[0];
      if (host && host !== 'localhost') {
        return host;
      }
    }
  } catch {
    // ignore and use fallback
  }

  if (Platform.OS === 'android') {
    return '10.0.2.2';
  }

  return '192.168.254.181';
};

const SOCKET_URL = `http://${getSocketHost()}:3000`;

class SocketService {
  private socket: Socket | null = null;
  private listeners: Map<string, Array<(...args: any[]) => void>> = new Map();

  connect() {
    if (this.socket?.connected) {
      return this.socket;
    }

    this.socket = io(SOCKET_URL, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    this.socket.on('connect', () => {
      console.log('Socket connected:', this.socket?.id);
    });

    this.socket.on('disconnect', () => {
      console.log('Socket disconnected');
    });

    this.socket.on('error', (error) => {
      console.error('Socket error:', error);
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.listeners.clear();
    }
  }

  emit(event: string, data?: any) {
    if (this.socket?.connected) {
      this.socket.emit(event, data);
    } else {
      console.warn('Socket not connected, cannot emit:', event);
    }
  }

  on(event: string, callback: (...args: any[]) => void) {
    if (!this.socket) {
      this.connect();
    }

    this.socket?.on(event, callback);

    // Store listener for cleanup
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)?.push(callback);
  }

  off(event: string, callback?: (...args: any[]) => void) {
    if (this.socket) {
      if (callback) {
        this.socket.off(event, callback);
        // Remove from stored listeners
        const listeners = this.listeners.get(event);
        if (listeners) {
          const index = listeners.indexOf(callback);
          if (index > -1) {
            listeners.splice(index, 1);
          }
        }
      } else {
        this.socket.off(event);
        this.listeners.delete(event);
      }
    }
  }

  // Order-related events
  onOrderUpdate(callback: (order: any) => void) {
    this.on('order:update', callback);
  }

  onOrderStatusChange(callback: (data: { orderId: number; status: string }) => void) {
    this.on('order:status_change', callback);
  }

  // Rider-related events
  onRiderLocationUpdate(callback: (data: { riderId: number; location: any }) => void) {
    this.on('rider:location_update', callback);
  }

  onDeliveryAssigned(callback: (data: { orderId: number; riderId: number }) => void) {
    this.on('delivery:assigned', callback);
  }

  // Notification events
  onNotification(callback: (notification: any) => void) {
    this.on('notification', callback);
  }

  // Customer events
  onCustomerOrderPlaced(callback: (order: any) => void) {
    this.on('customer:order_placed', callback);
  }

  // Admin events
  onNewOrder(callback: (order: any) => void) {
    this.on('admin:new_order', callback);
  }

  onSystemAlert(callback: (alert: any) => void) {
    this.on('admin:system_alert', callback);
  }

  // Join rooms
  joinRoom(room: string) {
    this.emit('join_room', { room });
  }

  leaveRoom(room: string) {
    this.emit('leave_room', { room });
  }

  // Authentication
  authenticate(token: string) {
    this.emit('authenticate', { token });
  }

  isConnected(): boolean {
    return this.socket?.connected || false;
  }
}

export const socketService = new SocketService();
