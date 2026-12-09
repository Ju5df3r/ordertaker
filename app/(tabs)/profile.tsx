import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../store/authStore';
import { useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { user, isAuthenticated, logout } = useAuthStore();
  const profileRole = user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Customer';
  const loyaltyPoints = user?.loyalty_points ?? 0;
  const totalOrders = user?.total_orders ?? 0;
  const totalSpent = user?.total_spent ?? 0;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? '#1A1A1A' : '#FAFAFA',
    },
    header: {
      padding: 20,
      paddingTop: 60,
      backgroundColor: isDark ? '#2D2D2D' : '#FFFFFF',
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
    },
    content: {
      padding: 20,
    },
    profileCard: {
      backgroundColor: isDark ? '#2D2D2D' : '#FFFFFF',
      borderRadius: 15,
      padding: 20,
      alignItems: 'center',
      marginBottom: 20,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    profileImage: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: isDark ? '#3D3D3D' : '#F5F5F5',
      marginBottom: 15,
      justifyContent: 'center',
      alignItems: 'center',
    },
    profileName: {
      fontSize: 20,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
      marginBottom: 5,
    },
    profileEmail: {
      fontSize: 14,
      color: isDark ? '#AAAAAA' : '#666666',
      marginBottom: 5,
    },
    profileRole: {
      fontSize: 12,
      color: isDark ? '#8B6914' : '#6F4E37',
      fontWeight: '600',
    },
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginTop: 15,
      paddingTop: 15,
      borderTopWidth: 1,
      borderTopColor: isDark ? '#3D3D3D' : '#E0E0E0',
    },
    statItem: {
      alignItems: 'center',
    },
    statValue: {
      fontSize: 18,
      fontWeight: 'bold',
      color: isDark ? '#FFFFFF' : '#2C1810',
    },
    statLabel: {
      fontSize: 12,
      color: isDark ? '#AAAAAA' : '#666666',
    },
    menuSection: {
      backgroundColor: isDark ? '#2D2D2D' : '#FFFFFF',
      borderRadius: 15,
      overflow: 'hidden',
      marginBottom: 20,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 15,
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#3D3D3D' : '#E0E0E0',
    },
    menuItemLast: {
      borderBottomWidth: 0,
    },
    menuIcon: {
      marginRight: 15,
      color: isDark ? '#8B6914' : '#6F4E37',
    },
    menuText: {
      flex: 1,
      fontSize: 16,
      color: isDark ? '#FFFFFF' : '#2C1810',
    },
    menuArrow: {
      color: isDark ? '#AAAAAA' : '#666666',
    },
    logoutButton: {
      backgroundColor: '#D32F2F',
      borderRadius: 10,
      paddingVertical: 15,
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'center',
    },
    logoutButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '600',
      marginLeft: 10,
    },
    loginPrompt: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    loginPromptText: {
      fontSize: 16,
      color: isDark ? '#AAAAAA' : '#666666',
      textAlign: 'center',
      marginBottom: 20,
    },
    loginButton: {
      backgroundColor: isDark ? '#8B6914' : '#6F4E37',
      borderRadius: 10,
      paddingVertical: 12,
      paddingHorizontal: 30,
    },
    loginButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '600',
    },
  });

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>
        <View style={styles.loginPrompt}>
          <MaterialIcons name="person-outline" size={60} color={isDark ? '#AAAAAA' : '#666666'} />
          <Text style={styles.loginPromptText}>
            Please log in to access your profile
          </Text>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.push('/auth')}
          >
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const handleLogout = () => {
    logout();
    router.replace('/auth');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.profileImage}>
            {user?.profile_image ? (
              <Image source={{ uri: user.profile_image }} style={styles.profileImage} />
            ) : (
              <MaterialIcons name="person" size={40} color={isDark ? '#AAAAAA' : '#666666'} />
            )}
          </View>
          <Text style={styles.profileName}>
            {user?.first_name} {user?.last_name}
          </Text>
          <Text style={styles.profileEmail}>{user?.email}</Text>
          <Text style={styles.profileRole}>{profileRole}</Text>

          {user?.role === 'customer' && (
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{loyaltyPoints}</Text>
                <Text style={styles.statLabel}>Points</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{totalOrders}</Text>
                <Text style={styles.statLabel}>Orders</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>₱{totalSpent}</Text>
                <Text style={styles.statLabel}>Spent</Text>
              </View>
            </View>
          )}
        </View>

        <View style={styles.menuSection}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => router.push('/profile')}
          >
            <MaterialIcons name="edit" size={24} style={styles.menuIcon} />
            <Text style={styles.menuText}>Edit Profile</Text>
            <MaterialIcons name="chevron-right" size={24} style={styles.menuArrow} />
          </TouchableOpacity>
          
          {user?.role === 'customer' && (
            <>
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {/* Favorites functionality */}}
              >
                <MaterialIcons name="favorite" size={24} style={styles.menuIcon} />
                <Text style={styles.menuText}>Favorites</Text>
                <MaterialIcons name="chevron-right" size={24} style={styles.menuArrow} />
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {/* Coupons functionality */}}
              >
                <MaterialIcons name="local-offer" size={24} style={styles.menuIcon} />
                <Text style={styles.menuText}>Coupons</Text>
                <MaterialIcons name="chevron-right" size={24} style={styles.menuArrow} />
              </TouchableOpacity>
            </>
          )}
          
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {/* Settings functionality */}}
          >
            <MaterialIcons name="settings" size={24} style={styles.menuIcon} />
            <Text style={styles.menuText}>Settings</Text>
            <MaterialIcons name="chevron-right" size={24} style={styles.menuArrow} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuItem, styles.menuItemLast]}
            onPress={() => {/* Help functionality */}}
          >
            <MaterialIcons name="help" size={24} style={styles.menuIcon} />
            <Text style={styles.menuText}>Help & Support</Text>
            <MaterialIcons name="chevron-right" size={24} style={styles.menuArrow} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <MaterialIcons name="logout" size={24} color="#FFFFFF" />
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
