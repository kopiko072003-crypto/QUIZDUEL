// src/stores/settingsStore.ts
// Zustand store for user preferences (sound, username, vibration, theme, etc.)

import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ThemeMode } from '../contexts/ThemeContext';

const SOUND_STORAGE_KEY = 'quizduel_sound_enabled';
const USERNAME_STORAGE_KEY = 'quizduel_last_username';
const VIBRATION_STORAGE_KEY = 'quizduel_vibration_enabled';
const THEME_STORAGE_KEY = 'quizduel_theme_mode';
const ONBOARDING_STORAGE_KEY = 'quizduel_onboarding_completed';

interface SettingsStore {
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  themeMode: ThemeMode;
  lastUsername: string;
  onboardingCompleted: boolean;
  setSoundEnabled: (enabled: boolean) => Promise<void>;
  setVibrationEnabled: (enabled: boolean) => Promise<void>;
  setThemeMode: (mode: ThemeMode) => Promise<void>;
  setLastUsername: (username: string) => Promise<void>;
  setOnboardingCompleted: (completed: boolean) => Promise<void>;
  loadSettings: () => Promise<void>;
  reset: () => Promise<void>;
  resetStats: () => Promise<void>;
}

export const useSettingsStore = create<SettingsStore>((set) => ({
  soundEnabled: true,
  vibrationEnabled: true,
  themeMode: 'system',
  lastUsername: '',
  onboardingCompleted: false,
  setSoundEnabled: async (enabled) => {
    set({ soundEnabled: enabled });
    await AsyncStorage.setItem(SOUND_STORAGE_KEY, JSON.stringify(enabled));
  },
  setVibrationEnabled: async (enabled) => {
    set({ vibrationEnabled: enabled });
    await AsyncStorage.setItem(VIBRATION_STORAGE_KEY, JSON.stringify(enabled));
  },
  setThemeMode: async (mode) => {
    set({ themeMode: mode });
    await AsyncStorage.setItem(THEME_STORAGE_KEY, mode);
  },
  setLastUsername: async (username) => {
    set({ lastUsername: username });
    await AsyncStorage.setItem(USERNAME_STORAGE_KEY, username);
  },
  setOnboardingCompleted: async (completed) => {
    set({ onboardingCompleted: completed });
    await AsyncStorage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify(completed));
  },
  loadSettings: async () => {
    const soundStored = await AsyncStorage.getItem(SOUND_STORAGE_KEY);
    const usernameStored = await AsyncStorage.getItem(USERNAME_STORAGE_KEY);
    const vibrationStored = await AsyncStorage.getItem(VIBRATION_STORAGE_KEY);
    const themeStored = await AsyncStorage.getItem(THEME_STORAGE_KEY);
    const onboardingStored = await AsyncStorage.getItem(ONBOARDING_STORAGE_KEY);

    set({
      soundEnabled: soundStored ? JSON.parse(soundStored) : true,
      vibrationEnabled: vibrationStored ? JSON.parse(vibrationStored) : true,
      themeMode: (themeStored as ThemeMode) || 'system',
      lastUsername: usernameStored ?? '',
      onboardingCompleted: onboardingStored ? JSON.parse(onboardingStored) : false,
    });
  },
  reset: async () => {
    set({
      soundEnabled: true,
      vibrationEnabled: true,
      themeMode: 'system',
      lastUsername: '',
      onboardingCompleted: false
    });
    await AsyncStorage.multiRemove([
      SOUND_STORAGE_KEY,
      USERNAME_STORAGE_KEY,
      VIBRATION_STORAGE_KEY,
      THEME_STORAGE_KEY,
      ONBOARDING_STORAGE_KEY,
    ]);
  },
  resetStats: async () => {
    // This will be handled by the player store
    // For now, just reset username and onboarding
    set({ lastUsername: '', onboardingCompleted: false });
    await AsyncStorage.removeItem(USERNAME_STORAGE_KEY);
    await AsyncStorage.removeItem(ONBOARDING_STORAGE_KEY);
  },
}));
