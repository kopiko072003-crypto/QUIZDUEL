// app/(tabs)/settings.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../src/contexts/ThemeContext';
import { useSettingsStore } from '../../src/stores/settingsStore';
import { usePlayerStore } from '../../src/stores/playerStore';
import { Ionicons } from '@expo/vector-icons';
import { ThemeMode } from '../../src/contexts/ThemeContext';

export default function SettingsScreen() {
  const { colors, themeMode, setThemeMode } = useTheme();
  const {
    soundEnabled,
    vibrationEnabled,
    lastUsername,
    setSoundEnabled,
    setVibrationEnabled,
    setLastUsername,
    resetStats,
  } = useSettingsStore();
  const { resetPlayerStats } = usePlayerStore();

  const [username, setUsername] = useState(lastUsername);

  const handleThemeChange = (mode: ThemeMode) => {
    setThemeMode(mode);
  };

  const handleUsernameSave = async () => {
    if (username.trim()) {
      await setLastUsername(username.trim());
      Alert.alert('Success', 'Username updated!');
    }
  };

  const handleResetStats = () => {
    Alert.alert(
      'Reset Statistics',
      'This will permanently delete all your game statistics and match history. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await resetPlayerStats();
            await resetStats();
            Alert.alert('Success', 'Statistics have been reset.');
          },
        },
      ]
    );
  };

  const SettingRow = ({
    title,
    subtitle,
    children,
  }: {
    title: string;
    subtitle?: string;
    children: React.ReactNode;
  }) => (
    <View style={[styles.settingRow, { borderBottomColor: colors.borderLight }]}>
      <View style={styles.settingContent}>
        <Text style={[styles.settingTitle, { color: colors.text }]}>{title}</Text>
        {subtitle && (
          <Text style={[styles.settingSubtitle, { color: colors.textSecondary }]}>
            {subtitle}
          </Text>
        )}
      </View>
      {children}
    </View>
  );

  const ToggleSwitch = ({
    value,
    onValueChange,
  }: {
    value: boolean;
    onValueChange: (value: boolean) => void;
  }) => (
    <TouchableOpacity
      style={[
        styles.toggle,
        { backgroundColor: value ? colors.primary : colors.border },
      ]}
      onPress={() => onValueChange(!value)}
    >
      <View
        style={[
          styles.toggleKnob,
          {
            backgroundColor: colors.surface,
            transform: [{ translateX: value ? 20 : 0 }],
          },
        ]}
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Audio & Haptics</Text>

          <SettingRow title="Sound Effects" subtitle="Play sounds for game events">
            <ToggleSwitch value={soundEnabled} onValueChange={setSoundEnabled} />
          </SettingRow>

          <SettingRow title="Vibration" subtitle="Haptic feedback for interactions">
            <ToggleSwitch value={vibrationEnabled} onValueChange={setVibrationEnabled} />
          </SettingRow>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Appearance</Text>

          <SettingRow title="Theme" subtitle="Choose your preferred theme">
            <View style={styles.themeOptions}>
              {[
                { label: 'Light', value: 'light' as ThemeMode },
                { label: 'Dark', value: 'dark' as ThemeMode },
                { label: 'System', value: 'system' as ThemeMode },
              ].map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.themeOption,
                    {
                      backgroundColor:
                        themeMode === option.value ? colors.primary : colors.surfaceSecondary,
                      borderColor: colors.border,
                    },
                  ]}
                  onPress={() => handleThemeChange(option.value)}
                >
                  <Text
                    style={[
                      styles.themeOptionText,
                      {
                        color: themeMode === option.value ? colors.surface : colors.text,
                      },
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </SettingRow>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Profile</Text>

          <SettingRow title="Username" subtitle="Your display name in games">
            <View style={styles.usernameContainer}>
              <TextInput
                style={[
                  styles.usernameInput,
                  {
                    backgroundColor: colors.surfaceSecondary,
                    color: colors.text,
                    borderColor: colors.border,
                  },
                ]}
                value={username}
                onChangeText={setUsername}
                placeholder="Enter username"
                placeholderTextColor={colors.textSecondary}
                maxLength={20}
              />
              <TouchableOpacity
                style={[styles.saveButton, { backgroundColor: colors.primary }]}
                onPress={handleUsernameSave}
              >
                <Ionicons name="checkmark" size={16} color={colors.surface} />
              </TouchableOpacity>
            </View>
          </SettingRow>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Data Management</Text>

          <TouchableOpacity
            style={[styles.dangerButton, { borderColor: colors.error }]}
            onPress={handleResetStats}
          >
            <Ionicons name="warning-outline" size={20} color={colors.error} />
            <Text style={[styles.dangerButtonText, { color: colors.error }]}>
              Reset All Statistics
            </Text>
          </TouchableOpacity>
          <Text style={[styles.dangerNote, { color: colors.textSecondary }]}>
            This will permanently delete your game history, scores, and achievements.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0EEF8',
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    marginTop: 24,
    color: '#1A1A2E',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    borderWidth: 0,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  settingSubtitle: {
    fontSize: 14,
    fontWeight: '400',
    marginTop: 2,
    color: '#8A8A9A',
  },
  toggle: {
    width: 44,
    height: 24,
    borderRadius: 12,
    padding: 2,
    justifyContent: 'center',
  },
  toggleKnob: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  themeOptions: {
    flexDirection: 'row',
    gap: 8,
  },
  themeOption: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  themeOptionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  usernameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  usernameInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 14,
    color: '#1A1A2E',
  },
  saveButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#7C6FF7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderWidth: 0,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    marginBottom: 8,
  },
  dangerButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF4D4D',
  },
  dangerNote: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 32,
    color: '#8A8A9A',
  },
});