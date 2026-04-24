// src/hooks/useVibration.ts
import * as Haptics from 'expo-haptics';
import { useSettingsStore } from '../stores/settingsStore';

export type VibrationType = 'light' | 'medium' | 'heavy' | 'success' | 'error';

export function useVibration() {
  const { vibrationEnabled } = useSettingsStore();

  const vibrate = (type: VibrationType = 'light') => {
    if (!vibrationEnabled) return;

    switch (type) {
      case 'light':
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        break;
      case 'medium':
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        break;
      case 'heavy':
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        break;
      case 'success':
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        break;
      case 'error':
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        break;
    }
  };

  return { vibrate };
}