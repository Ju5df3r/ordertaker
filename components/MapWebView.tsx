import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { WebView } from 'react-native-webview';

interface Props {
  shopLocation: { latitude: number; longitude: number };
  riderLocation?: { latitude: number; longitude: number } | undefined;
  customerLocation?: { latitude: number; longitude: number } | undefined;
  route?: Array<{ latitude: number; longitude: number }> | undefined;
}

export default function MapWebView({ shopLocation, riderLocation, customerLocation, route }: Props) {
  const webviewRef = useRef<any>(null);

  const initialData = {
    shopLocation,
    riderLocation: riderLocation || null,
    customerLocation: customerLocation || null,
    route: route || [],
  };

  const html = `
  <!doctype html>
  <html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <style>html,body,#map{height:100%;margin:0;padding:0}</style>
  </head>
  <body>
    <div id="map"></div>
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    <script>
      (function(){
        const data = ${JSON.stringify(initialData)};
        const map = L.map('map').setView([data.shopLocation.latitude, data.shopLocation.longitude], 15);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap contributors' }).addTo(map);

        const shop = L.circleMarker([data.shopLocation.latitude, data.shopLocation.longitude], { radius:8, color:'#6F4E37', fillColor:'#6F4E37', fillOpacity:1 }).addTo(map).bindPopup('Shop');

        let rider = null;
        let customer = null;
        let routeLine = null;

        if (data.riderLocation) {
          rider = L.circleMarker([data.riderLocation.latitude, data.riderLocation.longitude], { radius:8, color:'#4CAF50', fillColor:'#4CAF50', fillOpacity:1 }).addTo(map).bindPopup('Rider');
        }

        if (data.customerLocation) {
          customer = L.circleMarker([data.customerLocation.latitude, data.customerLocation.longitude], { radius:8, color:'#2196F3', fillColor:'#2196F3', fillOpacity:1 }).addTo(map).bindPopup('Customer');
        }

        if (data.route && data.route.length>1) {
          routeLine = L.polyline(data.route.map(p=>[p.latitude,p.longitude]), { color:'#6F4E37', weight:3 }).addTo(map);
        }

        function fit() {
          const bounds = [[data.shopLocation.latitude,data.shopLocation.longitude]];
          if (data.riderLocation) bounds.push([data.riderLocation.latitude,data.riderLocation.longitude]);
          if (data.customerLocation) bounds.push([data.customerLocation.latitude,data.customerLocation.longitude]);
          if (bounds.length>1) map.fitBounds(bounds,{padding:[40,40]});
        }

        fit();

        // listen for updates from React Native
        document.addEventListener('message', (ev) => {
          try {
            const msg = JSON.parse(ev.data);
            if (msg.type === 'update') {
              const d = msg.payload;
              data.riderLocation = d.riderLocation || null;
              data.customerLocation = d.customerLocation || null;
              data.shopLocation = d.shopLocation || data.shopLocation;

              if (rider && data.riderLocation) rider.setLatLng([data.riderLocation.latitude, data.riderLocation.longitude]);
              else if (data.riderLocation) { rider = L.circleMarker([data.riderLocation.latitude, data.riderLocation.longitude], { radius:8, color:'#4CAF50', fillColor:'#4CAF50', fillOpacity:1 }).addTo(map).bindPopup('Rider'); }

              if (customer && data.customerLocation) customer.setLatLng([data.customerLocation.latitude, data.customerLocation.longitude]);
              else if (data.customerLocation) { customer = L.circleMarker([data.customerLocation.latitude, data.customerLocation.longitude], { radius:8, color:'#2196F3', fillColor:'#2196F3', fillOpacity:1 }).addTo(map).bindPopup('Customer'); }

              if (routeLine) { map.removeLayer(routeLine); routeLine = null; }
              if (d.route && d.route.length>1) { routeLine = L.polyline(d.route.map(p=>[p.latitude,p.longitude]), { color:'#6F4E37', weight:3 }).addTo(map); }

              fit();
            }
          } catch (e) { /* ignore */ }
        });

        // expose ready
        setTimeout(()=>{
          if (window.ReactNativeWebView && window.ReactNativeWebView.postMessage) {
            window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'ready' }));
          }
        }, 250);
      })();
    </script>
  </body>
  </html>
  `;

  useEffect(() => {
    // send updates when props change
    const payload = { type: 'update', payload: { shopLocation, riderLocation, customerLocation, route } };
    const json = JSON.stringify(payload);
    if (webviewRef.current) {
      // on android use postMessage
      webviewRef.current.postMessage(json);
    }
  }, [shopLocation, riderLocation, customerLocation, route]);

  return (
    <View style={styles.container}>
      <WebView
        ref={webviewRef}
        originWhitelist={["*"]}
        source={{ html }}
        javaScriptEnabled
        domStorageEnabled
        style={styles.webview}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', height: 300, borderRadius: 15, overflow: 'hidden' },
  webview: { flex: 1, backgroundColor: 'transparent' },
});
