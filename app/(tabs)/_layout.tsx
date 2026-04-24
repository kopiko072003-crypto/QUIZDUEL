// app/(tabs)/_layout.tsx
// Tab navigator containing Home, Leaderboard, Profile, and Settings screens

import { Tabs } from 'expo-router';
import { useSettingsStore } from '../../src/stores/settingsStore';
import { usePlayerStore } from '../../src/stores/playerStore';
import { useAuthGuard } from '../../src/hooks/useAuthGuard';
import { ReactNode } from 'react';

export default function TabsLayout() {
  const { soundEnabled } = useSettingsStore();
  const { username } = usePlayerStore();

  useAuthGuard();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#7C6FF7', // Active tab icon: #7C6FF7
        tabBarInactiveTintColor: '#C0C0CC', // Inactive tab icon: #C0C0CC
        tabBarStyle: {
          backgroundColor: '#FFFFFF', // Background white
          height: 60, // Tab bar height 60px
          shadowColor: '#000',
          shadowOpacity: 0.06,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: -4 },
          elevation: 3,
          borderTopWidth: 0, // No top border
        },
        tabBarShowLabel: false, // No tab labels — icon only
      }}
    >
      <Tabs.Screen name="home" options={{ title: 'Home' }} />
      <Tabs.Screen name="leaderboard" options={{ title: 'Leaderboard' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
    </Tabs>
  );
}