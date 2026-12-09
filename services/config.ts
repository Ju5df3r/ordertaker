import Constants from 'expo-constants';
import { Platform } from 'react-native';

const FALLBACK_IP = '192.168.254.181';
const runtimeEnv = (globalThis as any)?.process?.env ?? {};

const getExpoHost = (): string => {
  const envHost = runtimeEnv.EXPO_PUBLIC_API_BASE_URL;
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
      if (host && host !== 'localhost' && host !== '127.0.0.1') {
        return host;
      }
    }
  } catch {
    // ignore and use fallback
  }

  if (Platform.OS === 'android') {
    return '10.0.2.2';
  }

  if (Platform.OS === 'ios') {
    return 'localhost';
  }

  return FALLBACK_IP;
};

const computeApiBase = (): string => {
  const envBaseUrl = runtimeEnv.EXPO_PUBLIC_API_BASE_URL;
  if (typeof envBaseUrl === 'string' && envBaseUrl.trim()) {
    return envBaseUrl.replace(/\/+$/, '');
  }

  if (Platform.OS === 'web') {
    try {
      if (typeof window !== 'undefined' && window.location) {
        const protocol = window.location.protocol || 'http:';
        const hostname = window.location.hostname || 'localhost';
        const port = window.location.port ? `:${window.location.port}` : '';
        return `${protocol}//${hostname}${port}/ordertaker/backend/api`;
      }
    } catch (e) {
      // fallthrough to localhost
    }
    return 'http://localhost/ordertaker/backend/api';
  }

  const host = getExpoHost();
  return `http://${host}/ordertaker/backend/api`;
};

export const API_BASE_URL = computeApiBase();

export default API_BASE_URL;
