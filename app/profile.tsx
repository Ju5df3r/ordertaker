import React, { useState } from 'react';
import * as Location from 'expo-location';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useMutation } from '@tanstack/react-query';
import { apiClient } from '../services/api';
import { useAuthStore } from '../store/authStore';

export default function ProfileScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { user, updateUser } = useAuthStore();
  const [isUpdatingLocation, setIsUpdatingLocation] = useState(false);
  const [locationCoords, setLocationCoords] = useState<{ latitude?: number; longitude?: number }>({
    latitude: user?.latitude,
    longitude: user?.longitude,
  });
  const [formData, setFormData] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    phone: user?.phone || '',
    address: user?.location || '',
  });

  const updateProfileMutation = useMutation({
    mutationFn: async (payload: any) => apiClient.put('/profile.php', payload),
    onSuccess: (response: any) => {
      if (response?.success) {
        updateUser({
          first_name: formData.first_name,
          last_name: formData.last_name,
          phone: formData.phone,
          location: formData.address,
        });
        Alert.alert('Profile updated', 'Your profile and location have been saved.');
        router.back();
      } else {
        Alert.alert('Update failed', response?.message || 'Could not save your profile.');
      }
    },
    onError: (error: any) => {
      Alert.alert('Update failed', error?.response?.data?.message || 'Could not save your profile.');
    },
  });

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
      padding: 20,
    },
    section: {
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
    sectionTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
      marginBottom: 15,
    },
    inputContainer: {
      marginBottom: 15,
    },
    inputLabel: {
      fontSize: 14,
      color: isDark ? '#AAAAAA' : '#666666',
      marginBottom: 5,
    },
    input: {
      backgroundColor: isDark ? '#3D3D3D' : '#F5F5F5',
      borderRadius: 10,
      padding: 12,
      fontSize: 14,
      color: isDark ? '#FFFFFF' : '#2C1810',
      borderWidth: 1,
      borderColor: isDark ? '#3D3D3D' : '#E0E0E0',
    },
    saveButton: {
      backgroundColor: isDark ? '#8B6914' : '#6F4E37',
      borderRadius: 10,
      padding: 15,
      alignItems: 'center',
      marginTop: 10,
    },
    saveButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '600',
    },
  });

  const handleUseCurrentLocation = async () => {
    setIsUpdatingLocation(true);

    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== 'granted') {
        Alert.alert('Location permission required', 'Please allow location access to use your current GPS location.');
        setIsUpdatingLocation(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      const addressResults = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      const address = addressResults[0];
      const formattedLocation = `${address?.street || ''}, ${address?.city || ''}, ${address?.region || ''}`.trim();

      setFormData((current) => ({
        ...current,
        address: formattedLocation || current.address,
      }));
      setLocationCoords({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      Alert.alert('Location updated', 'Your current GPS location has been filled in automatically.');
    } catch (error) {
      Alert.alert('Location error', 'Unable to get your current location right now.');
    } finally {
      setIsUpdatingLocation(false);
    }
  };

  const handleSave = () => {
    const payload = {
      email: user?.email,
      first_name: formData.first_name.trim(),
      last_name: formData.last_name.trim(),
      phone: formData.phone.trim(),
      location: formData.address.trim(),
      latitude: locationCoords.latitude,
      longitude: locationCoords.longitude,
    };

    if (user?.role === 'customer') {
      const hasLocation = !!formData.address.trim();
      if (hasLocation) {
        // We keep the saved address as the customer location; nearest-branch matching is resolved by the backend when the account is used.
        payload.location = formData.address.trim();
      }
    }

    updateProfileMutation.mutate(payload);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color={isDark ? '#FFFFFF' : '#2C1810'} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>First Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your first name"
              placeholderTextColor={isDark ? '#666666' : '#999999'}
              value={formData.first_name}
              onChangeText={(text) => setFormData({ ...formData, first_name: text })}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Last Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your last name"
              placeholderTextColor={isDark ? '#666666' : '#999999'}
              value={formData.last_name}
              onChangeText={(text) => setFormData({ ...formData, last_name: text })}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Phone Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your phone number"
              placeholderTextColor={isDark ? '#666666' : '#999999'}
              value={formData.phone}
              onChangeText={(text) => setFormData({ ...formData, phone: text })}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Location / Address</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your address or use GPS"
              placeholderTextColor={isDark ? '#666666' : '#999999'}
              value={formData.address}
              onChangeText={(text) => setFormData({ ...formData, address: text })}
            />
          </View>

          <TouchableOpacity
            style={[styles.saveButton, { marginBottom: 12, backgroundColor: isDark ? '#3C2F2A' : '#E7D9C7' }]}
            onPress={handleUseCurrentLocation}
            disabled={isUpdatingLocation}
          >
            <Text style={[styles.saveButtonText, { color: isDark ? '#F5E4C8' : '#2C1810' }]}>
              {isUpdatingLocation ? 'Getting GPS location...' : 'Use My Current Location'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave} disabled={updateProfileMutation.isPending}>
            <Text style={styles.saveButtonText}>
              {updateProfileMutation.isPending ? 'Saving...' : 'Save Changes'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
