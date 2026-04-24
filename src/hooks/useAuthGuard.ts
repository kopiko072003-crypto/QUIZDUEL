import { useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'expo-router';
import { useAuthStore } from '../stores/authStore';

const PUBLIC_ROUTES = ['/login', '/signup', '/onboarding'];

export function useAuthGuard() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, initialized } = useAuthStore();
  const checked = useRef(false);

  useEffect(() => {
    if (!initialized || checked.current) return;
    checked.current = true;

    const isPublicRoute = PUBLIC_ROUTES.some(route => pathname.startsWith(route));
    
    if (!user && !isPublicRoute) {
      router.replace('/(auth)/login');
    } else if (user && (pathname === '/login' || pathname === '/signup')) {
      router.replace('/(tabs)/home');
    }
  }, [user, initialized, pathname]);
}