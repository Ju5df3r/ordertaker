import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, Platform, ActivityIndicator } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import MapStaticImage from './MapStaticImage';
import { useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface MapViewProps {
  shopLocation: {
    latitude: number;
    longitude: number;
  };
  riderLocation?: {
    latitude: number;
    longitude: number;
  };
  customerLocation?: {
    latitude: number;
    longitude: number;
  };
  route?: Array<{
    latitude: number;
    longitude: number;
  }>;
  showShopMarker?: boolean;
  showRiderMarker?: boolean;
  showCustomerMarker?: boolean;
  onMarkerPress?: (type: string, location: any) => void;
}

export default function CustomMapView({
  shopLocation,
  riderLocation,
  customerLocation,
  route,
  showShopMarker = true,
  showRiderMarker = true,
  showCustomerMarker = true,
  onMarkerPress,
}: MapViewProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const mapRef = useRef<MapView>(null);
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);
  const [region, setRegion] = useState({
    latitude: shopLocation.latitude,
    longitude: shopLocation.longitude,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });

  useEffect(() => {
    if (riderLocation) {
      setRegion({
        latitude: riderLocation.latitude,
        longitude: riderLocation.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
      
      // Animate to rider location
      mapRef.current?.animateToRegion({
        latitude: riderLocation.latitude,
        longitude: riderLocation.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }, 1000);
    }
  }, [riderLocation]);

  const webMapRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<any>(null);
  const shopMarkerRef = useRef<any>(null);
  const riderMarkerRef = useRef<any>(null);
  const customerMarkerRef = useRef<any>(null);
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    let isMounted = true;
    (async () => {
        // Load Leaflet from CDN to avoid Metro bundler resolving the npm package on native platforms
        // inject leaflet css if not present
        if (!document.querySelector("link[data-injected='leaflet']")) {
          const link = document.createElement('link');
          link.rel = 'stylesheet';
          link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
          link.setAttribute('data-injected', 'leaflet');
          document.head.appendChild(link);
        }

        // inject leaflet script if not present
        const existingScript = document.querySelector("script[data-injected='leaflet']");
        if (!existingScript) {
          const script = document.createElement('script');
          script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
          script.setAttribute('data-injected', 'leaflet');
          script.async = true;
          document.body.appendChild(script);

          await new Promise<void>((resolve, reject) => {
            script.onload = () => resolve();
            script.onerror = () => reject(new Error('Failed to load Leaflet script'));
          });
        } else {
          // wait until window.L is available
          await new Promise<void>((resolve) => {
            const check = () => {
              if ((window as any).L) return resolve();
              setTimeout(check, 50);
            };
            check();
          });
        }

        const L = (window as any).L;

        if (!webMapRef.current || !isMounted || !L) return;

        // initialize map
        const map = L.map(webMapRef.current as HTMLElement, {
          center: [shopLocation.latitude, shopLocation.longitude],
          zoom: 15,
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors',
        }).addTo(map);

        leafletMapRef.current = map;

        // add markers
        shopMarkerRef.current = L.circleMarker([shopLocation.latitude, shopLocation.longitude], {
          radius: 8,
          color: '#6F4E37',
          fillColor: '#6F4E37',
          fillOpacity: 1,
        }).addTo(map).bindPopup('Shop');

        if (riderLocation) {
          riderMarkerRef.current = L.circleMarker([riderLocation.latitude, riderLocation.longitude], {
            radius: 8,
            color: '#4CAF50',
            fillColor: '#4CAF50',
            fillOpacity: 1,
          }).addTo(map).bindPopup('Rider');
        }

        if (customerLocation) {
          customerMarkerRef.current = L.circleMarker([customerLocation.latitude, customerLocation.longitude], {
            radius: 8,
            color: '#2196F3',
            fillColor: '#2196F3',
            fillOpacity: 1,
          }).addTo(map).bindPopup('Customer');
        }

        // fit bounds to available markers
        const bounds: any[] = [];
        bounds.push([shopLocation.latitude, shopLocation.longitude]);
        if (riderLocation) bounds.push([riderLocation.latitude, riderLocation.longitude]);
        if (customerLocation) bounds.push([customerLocation.latitude, customerLocation.longitude]);
        if (bounds.length > 1) {
          map.fitBounds(bounds as any, { padding: [40, 40] });
        }
    })();

    return () => {
      isMounted = false;
      if (leafletMapRef.current) {
        try {
          leafletMapRef.current.remove();
        } catch (_) {}
        leafletMapRef.current = null;
      }
    };
  }, []);

  // update marker positions when props change (web only)
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const L = (window as any).L;
    if (!leafletMapRef.current) return;

    if (shopMarkerRef.current) {
      shopMarkerRef.current.setLatLng([shopLocation.latitude, shopLocation.longitude]);
    }

    if (riderLocation) {
      if (riderMarkerRef.current) {
        riderMarkerRef.current.setLatLng([riderLocation.latitude, riderLocation.longitude]);
      } else if (L) {
        riderMarkerRef.current = L.circleMarker([riderLocation.latitude, riderLocation.longitude], {
          radius: 8,
          color: '#4CAF50',
          fillColor: '#4CAF50',
          fillOpacity: 1,
        }).addTo(leafletMapRef.current).bindPopup('Rider');
      }
    }

    if (customerLocation) {
      if (customerMarkerRef.current) {
        customerMarkerRef.current.setLatLng([customerLocation.latitude, customerLocation.longitude]);
      } else if (L) {
        customerMarkerRef.current = L.circleMarker([customerLocation.latitude, customerLocation.longitude], {
          radius: 8,
          color: '#2196F3',
          fillColor: '#2196F3',
          fillOpacity: 1,
        }).addTo(leafletMapRef.current).bindPopup('Customer');
      }
    }

    // optionally refit bounds
    const bounds: any[] = [];
    bounds.push([shopLocation.latitude, shopLocation.longitude]);
    if (riderLocation) bounds.push([riderLocation.latitude, riderLocation.longitude]);
    if (customerLocation) bounds.push([customerLocation.latitude, customerLocation.longitude]);
    if (bounds.length > 1 && leafletMapRef.current) {
      leafletMapRef.current.fitBounds(bounds as any, { padding: [40, 40] });
    }
  }, [shopLocation, riderLocation, customerLocation]);

  if (Platform.OS === 'web') {
    return (
      <View style={[styles.container, { backgroundColor: isDark ? '#2D2D2D' : '#E0E0E0' }]}> 
        <div ref={webMapRef as any} style={{ width: '100%', height: '100%' }} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Use WebView-based map fallback on native when react-native-maps tiles are black */}
      {Platform.OS !== 'web' && mapError ? (
        <MapStaticImage
          center={customerLocation || riderLocation || shopLocation}
          marker={customerLocation || riderLocation || shopLocation}
          height={300}
        />
      ) : (
        <MapView
        ref={mapRef}
        style={styles.map}
        provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
        initialRegion={region}
        region={region}
        showsUserLocation
        showsMyLocationButton
        followsUserLocation={!!riderLocation}
        onMapReady={() => { setMapReady(true); setMapError(null); }}
        onMapError={(e) => { setMapError(String(e.nativeEvent || e)); }}
      >
        {showShopMarker && (
          <Marker
            coordinate={shopLocation}
            onPress={() => onMarkerPress?.('shop', shopLocation)}
          >
            <View style={styles.markerContainer}>
              <View style={[styles.marker, styles.shopMarker]}>
                <MaterialIcons name="store" size={20} color="#FFFFFF" />
              </View>
            </View>
          </Marker>
        )}

        {showRiderMarker && riderLocation && (
          <Marker
            coordinate={riderLocation}
            onPress={() => onMarkerPress?.('rider', riderLocation)}
          >
            <View style={styles.markerContainer}>
              <View style={[styles.marker, styles.riderMarker]}>
                <MaterialIcons name="motorcycle" size={20} color="#FFFFFF" />
              </View>
            </View>
          </Marker>
        )}

        {showCustomerMarker && customerLocation && (
          <Marker
            coordinate={customerLocation}
            onPress={() => onMarkerPress?.('customer', customerLocation)}
          >
            <View style={styles.markerContainer}>
              <View style={[styles.marker, styles.customerMarker]}>
                <MaterialIcons name="home" size={20} color="#FFFFFF" />
              </View>
            </View>
          </Marker>
        )}

        {route && route.length > 1 && (
          <Polyline
            coordinates={route}
            strokeColor="#6F4E37"
            strokeWidth={3}
            lineDashPattern={[10, 5]}
          />
        )}
      </MapView>
      )}
      )}

      {!mapReady && !mapError && (
        <View style={styles.mapOverlay} pointerEvents="none">
          <ActivityIndicator size="small" color={isDark ? '#FFFFFF' : '#6F4E37'} />
        </View>
      )}

      {mapError && (
        <View style={styles.mapOverlay}>
          <Text style={{ color: isDark ? '#FFFFFF' : '#2C1810' }}>
            Map unavailable. Ensure Google Maps API key and device Play Services are configured.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 300,
    borderRadius: 15,
    overflow: 'hidden',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  markerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  marker: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  shopMarker: {
    backgroundColor: '#6F4E37',
  },
  riderMarker: {
    backgroundColor: '#4CAF50',
  },
  customerMarker: {
    backgroundColor: '#2196F3',
  },
  webPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  placeholderText: {
    fontSize: 14,
    color: '#666666',
    marginTop: 10,
    textAlign: 'center',
  },
  mapInfo: {
    marginTop: 20,
    width: '100%',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    padding: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
  },
  infoText: {
    marginLeft: 15,
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#999999',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
