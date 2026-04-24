// app/_layout.tsx
// Root layout for Expo Router - show app immediately

import { Stack } from 'expo-router';
import { useAppInit } from '../src/hooks/useAppInit';
import { ThemeProvider } from '../src/contexts/ThemeContext';

export default function RootLayout() {
  useAppInit();
  
  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(stack)" />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
    </ThemeProvider>
  );
}