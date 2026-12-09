import { Redirect } from 'expo-router';
import { useAuthStore } from '../store/authStore';

export default function AppIndex() {
  const { isAuthenticated, user, token } = useAuthStore();
  const hasHydrated = useAuthStore.persist.hasHydrated();

  if (!hasHydrated) {
    return null;
  }

  if (!isAuthenticated || !user || !token) {
    return <Redirect href="/auth" />;
  }

  if (user?.role === 'customer') {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/auth" />;
}
