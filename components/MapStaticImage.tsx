import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity, Linking } from 'react-native';

interface Props {
  center: { latitude: number; longitude: number };
  marker?: { latitude: number; longitude: number } | null;
  width?: number | string;
  height?: number | string;
}

export default function MapStaticImage({ center, marker, width = '100%', height = 300 }: Props) {
  const lat = center.latitude;
  const lon = center.longitude;
  const zoom = 15;
  const sizeW = 800; // static server size, scaled by Image style
  const sizeH = 600;

  const markerParam = marker ? `&markers=${marker.latitude},${marker.longitude},lightblue1` : '';
  const url = `https://staticmap.openstreetmap.de/staticmap.php?center=${lat},${lon}&zoom=${zoom}&size=${sizeW}x${sizeH}${markerParam}`;

  const openExternal = () => {
    const google = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;
    Linking.openURL(google).catch(() => {});
  };

  return (
    <TouchableOpacity onPress={openExternal} activeOpacity={0.9}>
      <View style={[styles.container, { width: width, height: height }]}>
        <Image source={{ uri: url }} style={styles.image} resizeMode="cover" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { overflow: 'hidden', borderRadius: 12 },
  image: { width: '100%', height: '100%' },
});
