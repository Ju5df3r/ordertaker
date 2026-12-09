import React, { useEffect, useState } from 'react';
import * as Location from 'expo-location';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useMutation } from '@tanstack/react-query';
import { authService, LoginCredentials, RegisterData } from '../../services/authService';
import { useAuthStore } from '../../store/authStore';
import { useColorScheme } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function AuthScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const isPhone = Dimensions.get('window').width < 768;
  const { isAuthenticated, user, setAuth, branch_id } = useAuthStore();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    phone: '',
    role: 'customer' as 'customer',
    latitude: undefined as number | undefined,
    longitude: undefined as number | undefined,
    location: '' as string,
  });

  useEffect(() => {
    if (!isAuthenticated || !user) {
      return;
    }

    if (user.role === 'customer' || user.role === 'rider') {
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, user, router]);

  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
    onSuccess: (response) => {
      if (response.success) {
        // Check if running in web mode
        const isWeb = Platform.OS === 'web';

        // Restrict admin roles in web mode (mobile browser)
        if (isWeb && ['super_admin', 'admin'].includes(response.data.role)) {
          Alert.alert(
            'Access restricted',
            'Admin access is restricted to PC web browsers only. Please use a desktop computer for admin access.'
          );
          return;
        }

        const nextUser = {
          id: response.data.user_id,
          email: response.data.email,
          role: response.data.role as any,
          branch_id: response.data.branch_id,
          ...response.data.profile,
        };

        console.log('Setting auth with:', {
          user: nextUser,
          token: response.data.token ? 'Token present' : 'No token',
          branch_id: response.data.branch_id
        });

        setAuth(nextUser, response.data.token, response.data.branch_id);

        switch (response.data.role) {
          case 'customer':
          case 'rider':
            router.replace('/(tabs)');
            break;
          case 'cashier':
            // Cashiers can now access the mobile app to view orders from their branch
            router.replace('/(tabs)');
            break;
          default:
            Alert.alert(
              'Access restricted',
              'This mobile app is currently available for customer, rider, and cashier accounts only. Please use the web admin panel on a PC for admin access.'
            );
            useAuthStore.getState().logout();
        }
      }
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        'Unable to reach the backend. Make sure the PHP backend is running and the device is on the same network.';

      Alert.alert('Login Failed', message);
    },
  });

  const registerMutation = useMutation({
    mutationFn: (data: RegisterData) => authService.register(data),
    onSuccess: (response) => {
      if (response.success) {
        Alert.alert(
          'Registration Successful',
          `Your account has been created. You have been assigned to branch ${response.data.branch_id || 'default'}. Please log in.`,
          [
            {
              text: 'OK',
              onPress: () => {
                setIsLogin(true);
                setShowPassword(false);
                setFormData({
                  email: '',
                  password: '',
                  first_name: '',
                  last_name: '',
                  phone: '',
                  role: 'customer',
                  latitude: undefined,
                  longitude: undefined,
                  location: '',
                });
              },
            },
          ]
        );
      }
    },
    onError: (error: any) => {
      Alert.alert('Registration Failed', error.response?.data?.message || 'An error occurred');
    },
  });

  const handleLogin = () => {
    if (!formData.email || !formData.password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    loginMutation.mutate({
      email: formData.email,
      password: formData.password,
    });
  };

  const handleRegister = async () => {
    if (!formData.email || !formData.password || !formData.first_name || !formData.last_name || !formData.phone) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    // Request location permission and get current location
    setLocationLoading(true);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Location Permission Required',
          'We need your location to assign you to the nearest coffee branch. You can still register without location.',
          [
            {
              text: 'Continue without location',
              onPress: () => {
                setLocationLoading(false);
                registerMutation.mutate({
                  ...formData,
                  role: 'customer',
                  latitude: undefined,
                  longitude: undefined,
                  location: '',
                });
              },
            },
            {
              text: 'Cancel',
              onPress: () => setLocationLoading(false),
            },
          ]
        );
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      // Reverse geocode to get address
      const addressResults = await Location.reverseGeocodeAsync({ latitude, longitude });
      const address = addressResults[0];
      const locationString = `${address?.street || ''}, ${address?.city || ''}, ${address?.region || ''}`.trim();

      setFormData({
        ...formData,
        latitude,
        longitude,
        location: locationString,
      });

      registerMutation.mutate({
        ...formData,
        role: 'customer',
        latitude,
        longitude,
        location: locationString,
      });
    } catch (error) {
      console.log('Location error:', error);
      Alert.alert(
        'Location Error',
        'Could not get your location. You can still register without location.',
        [
          {
            text: 'Continue without location',
            onPress: () => {
              setLocationLoading(false);
              registerMutation.mutate({
                ...formData,
                role: 'customer',
                latitude: undefined,
                longitude: undefined,
                location: '',
              });
            },
          },
          {
            text: 'Cancel',
            onPress: () => setLocationLoading(false),
          },
        ]
      );
    } finally {
      setLocationLoading(false);
    }
  };

  const styles = StyleSheet.create({
    page: {
      flex: 1,
      backgroundColor: '#f2eee8',
      justifyContent: 'center',
      paddingHorizontal: 16,
      paddingVertical: 20,
    },
    shell: {
      width: '100%',
      maxWidth: 1180,
      minHeight: 640,
      alignSelf: 'center',
      flexDirection: 'row',
      borderRadius: 30,
      overflow: 'hidden',
      backgroundColor: '#f8f6f3',
      shadowColor: '#000',
      shadowOpacity: 0.14,
      shadowRadius: 30,
      shadowOffset: { width: 0, height: 18 },
      elevation: 8,
    },
    mobileShell: {
      flex: 1,
      width: '100%',
      minHeight: '100%',
      flexDirection: 'column',
      borderRadius: 0,
      shadowOpacity: 0,
      shadowRadius: 0,
      shadowOffset: { width: 0, height: 0 },
      backgroundColor: '#f2eee8',
      overflow: 'visible',
    },
    mobileTopBar: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingTop: 18,
      paddingBottom: 12,
    },
    settingsButton: {
      width: 42,
      height: 42,
      borderRadius: 21,
      backgroundColor: '#d5d0cb',
      justifyContent: 'center',
      alignItems: 'center',
    },
    leftPanel: {
      flex: 1.08,
      backgroundColor: '#2b201b',
      paddingHorizontal: 28,
      paddingTop: 26,
      paddingBottom: 28,
      justifyContent: 'space-between',
    },
    leftGlow: {
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      backgroundColor: 'rgba(255,255,255,0.02)',
    },
    badge: {
      alignSelf: 'flex-start',
      borderRadius: 999,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.15)',
      backgroundColor: 'rgba(255,255,255,0.06)',
      paddingHorizontal: 16,
      paddingVertical: 10,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      zIndex: 1,
    },
    badgeText: {
      color: '#eee4de',
      fontSize: 14,
      fontWeight: '500',
    },
    logoWrap: {
      zIndex: 1,
    },
    iconBox: {
      width: 58,
      height: 58,
      borderRadius: 18,
      backgroundColor: '#f4a81a',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 26,
      shadowColor: '#f9b74d',
      shadowOpacity: 0.4,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 10 },
      elevation: 5,
    },
    logo: {
      color: '#2a1913',
      fontWeight: '900',
      fontSize: 42,
      letterSpacing: -1.5,
      lineHeight: 42,
      marginBottom: 12,
    },
    tagline: {
      color: '#e6d9d1',
      fontSize: 17,
      lineHeight: 26,
      maxWidth: 460,
      fontWeight: '400',
    },
    featureList: {
      zIndex: 1,
      gap: 14,
    },
    featureItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.05)',
      borderRadius: 18,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.12)',
      paddingHorizontal: 18,
      paddingVertical: 16,
      gap: 14,
    },
    featureIcon: {
      width: 30,
      height: 30,
      borderRadius: 15,
      backgroundColor: 'rgba(244,168,26,0.16)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    featureText: {
      color: '#f3ece7',
      fontSize: 15,
      fontWeight: '500',
    },
    rightPanel: {
      flex: 0.96,
      backgroundColor: '#f5f2ef',
      justifyContent: 'center',
      paddingHorizontal: 54,
      paddingVertical: 36,
    },
    mobileRightPanel: {
      flex: 1,
      paddingHorizontal: 24,
      paddingTop: 8,
      paddingBottom: 18,
      justifyContent: 'flex-start',
      backgroundColor: '#f2eee8',
    },
    mobileLeftPanel: {
      display: 'none',
    },
    mobileHeroSpace: {
      height: 52,
    },
    mobileScrollContent: {
      paddingBottom: 16,
    },
    intro: {
      color: '#6e5d50',
      fontSize: 15,
      letterSpacing: 5,
      textTransform: 'uppercase',
      fontWeight: '700',
      marginBottom: 12,
    },
    signInTitle: {
      color: '#241812',
      fontSize: 42,
      fontWeight: '900',
      letterSpacing: -1.8,
      marginBottom: 26,
    },
    mobileSignInTitle: {
      fontSize: 34,
      letterSpacing: -1.2,
      marginBottom: 18,
    },
    form: {
      gap: 18,
    },
    field: {
      gap: 8,
    },
    label: {
      color: '#574b43',
      fontSize: 15,
      fontWeight: '600',
      marginBottom: 2,
    },
    inputWrap: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#f5f4f2',
      borderWidth: 1,
      borderColor: '#d0c5bc',
      borderRadius: 14,
      paddingHorizontal: 14,
      minHeight: 54,
    },
    inputIcon: {
      marginRight: 10,
    },
    input: {
      flex: 1,
      fontSize: 16,
      color: '#2d211b',
      paddingVertical: 15,
      minHeight: 52,
    },
    passwordToggle: {
      paddingLeft: 8,
    },
    primaryButton: {
      marginTop: 10,
      backgroundColor: '#4d342b',
      borderRadius: 14,
      height: 58,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      gap: 8,
      shadowColor: '#3f2b23',
      shadowOpacity: 0.16,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 12 },
      elevation: 4,
    },
    mobilePrimaryButton: {
      height: 52,
      borderRadius: 12,
      marginTop: 8,
    },
    primaryButtonText: {
      color: '#fff8f3',
      fontSize: 18,
      fontWeight: '700',
    },
    footer: {
      marginTop: 28,
      fontSize: 12,
      color: '#736660',
      textAlign: 'center',
      fontWeight: '500',
    },
    switchLabel: {
      color: '#72665f',
      fontSize: 12,
      textAlign: 'center',
      marginTop: 18,
      fontWeight: '500',
    },
    switchLink: {
      color: '#4d342b',
      fontWeight: '700',
    },
    divider: {
      height: 1,
      width: '100%',
      backgroundColor: 'transparent',
    },
  });

  const shellStyle = [styles.shell, isPhone && styles.mobileShell];
  const leftPanelStyle = [styles.leftPanel, isPhone && styles.mobileLeftPanel];
  const rightPanelStyle = [styles.rightPanel, isPhone && styles.mobileRightPanel];
  const signInTitleStyle = [styles.signInTitle, isPhone && styles.mobileSignInTitle];
  const primaryButtonStyle = [styles.primaryButton, isPhone && styles.mobilePrimaryButton];
  const authTitle = isLogin ? 'Sign in' : 'Create account';
  const authIntro = isLogin ? 'Welcome back' : 'New here';
  const submitLabel = loginMutation.isPending || registerMutation.isPending || locationLoading
    ? isLogin
      ? 'Signing in...'
      : 'Creating account...'
    : isLogin
      ? 'Sign in'
      : 'Create account';

  return (
    <KeyboardAvoidingView
      style={[styles.page, isPhone && { paddingHorizontal: 0, paddingVertical: 0 }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {isPhone && (
        <View style={styles.mobileTopBar}>
          <TouchableOpacity style={styles.settingsButton} activeOpacity={0.8}>
            <MaterialIcons name="settings" size={20} color="#5b4d46" />
          </TouchableOpacity>
        </View>
      )}

      <View style={shellStyle}>
        <View style={leftPanelStyle}>
          <View style={styles.leftGlow} />

          <View style={{ zIndex: 1 }}>
            <View style={styles.badge}>
              <MaterialIcons name="auto-awesome" size={17} color="#f4c667" />
              <Text style={styles.badgeText}>Premium operations hub</Text>
            </View>
          </View>

          <View style={styles.logoWrap}>
            <View style={styles.iconBox}>
              <MaterialIcons name="local-cafe" size={30} color="#fff7f2" />
            </View>

            <Text style={styles.logo}>COFFEE LANG</Text>
            <Text style={styles.tagline}>
              Manage orders, staff, riders, and store performance from a single elegant workspace.
            </Text>
          </View>

          <View style={styles.featureList}>
            {['Live order visibility', 'Staff and rider oversight', 'Smart inventory monitoring'].map((label) => (
              <View key={label} style={styles.featureItem}>
                <View style={styles.featureIcon}>
                  <MaterialIcons name="check" size={15} color="#ffd97a" />
                </View>
                <Text style={styles.featureText}>{label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={rightPanelStyle}>
          {isPhone ? (
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.mobileScrollContent}
              keyboardShouldPersistTaps="handled"
            >
              <View style={styles.mobileHeroSpace} />
              <Text style={styles.intro}>{authIntro}</Text>
              <Text style={signInTitleStyle}>{authTitle}</Text>

              <View style={styles.form}>
                {!isLogin && (
                  <>
                    <View style={styles.field}>
                      <Text style={styles.label}>First name</Text>
                      <View style={styles.inputWrap}>
                        <MaterialIcons name="person-outline" size={20} color="#7b685d" style={styles.inputIcon} />
                        <TextInput
                          style={styles.input}
                          value={formData.first_name}
                          onChangeText={(text) => setFormData({ ...formData, first_name: text })}
                          placeholder="John"
                          placeholderTextColor="#9a9088"
                          autoCapitalize="words"
                        />
                      </View>
                    </View>

                    <View style={styles.field}>
                      <Text style={styles.label}>Last name</Text>
                      <View style={styles.inputWrap}>
                        <MaterialIcons name="person-outline" size={20} color="#7b685d" style={styles.inputIcon} />
                        <TextInput
                          style={styles.input}
                          value={formData.last_name}
                          onChangeText={(text) => setFormData({ ...formData, last_name: text })}
                          placeholder="Doe"
                          placeholderTextColor="#9a9088"
                          autoCapitalize="words"
                        />
                      </View>
                    </View>

                    <View style={styles.field}>
                      <Text style={styles.label}>Phone number</Text>
                      <View style={styles.inputWrap}>
                        <MaterialIcons name="phone" size={20} color="#7b685d" style={styles.inputIcon} />
                        <TextInput
                          style={styles.input}
                          value={formData.phone}
                          onChangeText={(text) => setFormData({ ...formData, phone: text })}
                          placeholder="09171234567"
                          placeholderTextColor="#9a9088"
                          keyboardType="phone-pad"
                        />
                      </View>
                    </View>
                  </>
                )}

                <View style={styles.field}>
                  <Text style={styles.label}>Email address</Text>
                  <View style={styles.inputWrap}>
                    <MaterialIcons name="alternate-email" size={20} color="#7b685d" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      value={formData.email}
                      onChangeText={(text) => setFormData({ ...formData, email: text })}
                      placeholder={isLogin ? 'you@example.com' : 'newcustomer@email.com'}
                      placeholderTextColor="#9a9088"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                    />
                  </View>
                </View>

                <View style={styles.field}>
                  <Text style={styles.label}>Password</Text>
                  <View style={styles.inputWrap}>
                    <MaterialIcons name="lock-outline" size={20} color="#7b685d" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      value={formData.password}
                      onChangeText={(text) => setFormData({ ...formData, password: text })}
                      placeholder="••••••••••"
                      placeholderTextColor="#9a9088"
                      secureTextEntry={!showPassword}
                      autoCapitalize="none"
                      autoCorrect={false}
                    />
                    <TouchableOpacity
                      onPress={() => setShowPassword((prev) => !prev)}
                      style={styles.passwordToggle}
                      activeOpacity={0.8}
                    >
                      <MaterialIcons name={showPassword ? 'visibility-off' : 'visibility'} size={20} color="#756b61" />
                    </TouchableOpacity>
                  </View>
                </View>

                <TouchableOpacity
                  style={primaryButtonStyle}
                  onPress={isLogin ? handleLogin : handleRegister}
                  disabled={loginMutation.isPending || registerMutation.isPending}
                  activeOpacity={0.9}
                >
                  <Text style={styles.primaryButtonText}>{submitLabel}</Text>
                  <MaterialIcons name="arrow-forward" size={22} color="#fff8f3" />
                </TouchableOpacity>
              </View>

              <Text style={styles.switchLabel}>
                {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
                <Text style={styles.switchLink} onPress={() => {
                  setIsLogin((prev) => !prev);
                  setShowPassword(false);
                }}>
                  {isLogin ? 'Create one' : 'Sign in'}
                </Text>
              </Text>

              <Text style={styles.footer}>© 2024 COFFEE LANG. All rights reserved.</Text>
            </ScrollView>
          ) : (
            <>
              <Text style={styles.intro}>{authIntro}</Text>
              <Text style={signInTitleStyle}>{authTitle}</Text>

              <View style={styles.form}>
                {!isLogin && (
                  <>
                    <View style={styles.field}>
                      <Text style={styles.label}>First name</Text>
                      <View style={styles.inputWrap}>
                        <MaterialIcons name="person-outline" size={20} color="#7b685d" style={styles.inputIcon} />
                        <TextInput
                          style={styles.input}
                          value={formData.first_name}
                          onChangeText={(text) => setFormData({ ...formData, first_name: text })}
                          placeholder="John"
                          placeholderTextColor="#9a9088"
                          autoCapitalize="words"
                        />
                      </View>
                    </View>

                    <View style={styles.field}>
                      <Text style={styles.label}>Last name</Text>
                      <View style={styles.inputWrap}>
                        <MaterialIcons name="person-outline" size={20} color="#7b685d" style={styles.inputIcon} />
                        <TextInput
                          style={styles.input}
                          value={formData.last_name}
                          onChangeText={(text) => setFormData({ ...formData, last_name: text })}
                          placeholder="Doe"
                          placeholderTextColor="#9a9088"
                          autoCapitalize="words"
                        />
                      </View>
                    </View>

                    <View style={styles.field}>
                      <Text style={styles.label}>Phone number</Text>
                      <View style={styles.inputWrap}>
                        <MaterialIcons name="phone" size={20} color="#7b685d" style={styles.inputIcon} />
                        <TextInput
                          style={styles.input}
                          value={formData.phone}
                          onChangeText={(text) => setFormData({ ...formData, phone: text })}
                          placeholder="09171234567"
                          placeholderTextColor="#9a9088"
                          keyboardType="phone-pad"
                        />
                      </View>
                    </View>
                  </>
                )}

                <View style={styles.field}>
                  <Text style={styles.label}>Email address</Text>
                  <View style={styles.inputWrap}>
                    <MaterialIcons name="alternate-email" size={20} color="#7b685d" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      value={formData.email}
                      onChangeText={(text) => setFormData({ ...formData, email: text })}
                      placeholder={isLogin ? 'you@example.com' : 'newcustomer@email.com'}
                      placeholderTextColor="#9a9088"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                    />
                  </View>
                </View>

                <View style={styles.field}>
                  <Text style={styles.label}>Password</Text>
                  <View style={styles.inputWrap}>
                    <MaterialIcons name="lock-outline" size={20} color="#7b685d" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      value={formData.password}
                      onChangeText={(text) => setFormData({ ...formData, password: text })}
                      placeholder="••••••••••"
                      placeholderTextColor="#9a9088"
                      secureTextEntry={!showPassword}
                      autoCapitalize="none"
                      autoCorrect={false}
                    />
                    <TouchableOpacity
                      onPress={() => setShowPassword((prev) => !prev)}
                      style={styles.passwordToggle}
                      activeOpacity={0.8}
                    >
                      <MaterialIcons name={showPassword ? 'visibility-off' : 'visibility'} size={20} color="#756b61" />
                    </TouchableOpacity>
                  </View>
                </View>

                <TouchableOpacity
                  style={primaryButtonStyle}
                  onPress={isLogin ? handleLogin : handleRegister}
                  disabled={loginMutation.isPending || registerMutation.isPending}
                  activeOpacity={0.9}
                >
                  <Text style={styles.primaryButtonText}>{submitLabel}</Text>
                  <MaterialIcons name="arrow-forward" size={22} color="#fff8f3" />
                </TouchableOpacity>
              </View>

              <Text style={styles.switchLabel}>
                {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
                <Text style={styles.switchLink} onPress={() => {
                  setIsLogin((prev) => !prev);
                  setShowPassword(false);
                }}>
                  {isLogin ? 'Create one' : 'Sign in'}
                </Text>
              </Text>

              <Text style={styles.footer}>© 2024 COFFEE LANG. All rights reserved.</Text>
            </>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
