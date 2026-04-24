// app/(tabs)/home.tsx
// Home screen - entry point to the app

import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, StatusBar, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePlayerStore } from '../../src/stores/playerStore';
import { useSettingsStore } from '../../src/stores/settingsStore';
import { useRouter } from 'expo-router';
import { useTheme } from '../../src/contexts/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const { username, elo, setUsername } = usePlayerStore();
  const { setLastUsername, onboardingCompleted, loadSettings } = useSettingsStore();
  const [usernameDraft, setUsernameDraft] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const { colors } = useTheme();

  useEffect(() => {
    async function init() {
      try {
        await loadSettings();
      } catch (e) {
        console.warn('Load settings error:', e);
      }
      setIsLoading(false);
    }
    init();
  }, []);

  useEffect(() => {
    if (!isLoading && !onboardingCompleted) {
      router.push('/modal/onboarding');
    }
  }, [isLoading, onboardingCompleted, router]);

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color="#C9A84C" />
      </SafeAreaView>
    );
  }

  const handleSaveUsername = async () => {
    const trimmed = usernameDraft.trim();
    if (!trimmed) {
      alert('Please enter a valid username');
      return;
    }

    setUsername(trimmed);
    await setLastUsername(trimmed);
  };

  const handleCreateMatch = () => {
    router.push('/(stack)/lobby?mode=online');
  };

  const handlePlayVsBot = () => {
    router.push('/(stack)/lobby?mode=bot');
  };

  const handleLeaderboard = () => {
    router.push('/(tabs)/leaderboard');
  };

  const handleProfile = () => {
    router.push('/(tabs)/profile');
  };

  const handleSettings = () => {
    router.push('/(tabs)/settings');
  };

  if (!username) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.welcomeContainer}>
          <Ionicons name="game-controller" size={80} color={colors.primary} />
          <Text style={[styles.title, { color: colors.text }]}>QuizDuel</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Enter your username to start
          </Text>
          <TextInput
            placeholder="Enter username"
            style={[
              styles.input,
              {
                backgroundColor: colors.surfaceSecondary,
                color: colors.text,
                borderColor: colors.border,
              },
            ]}
            value={usernameDraft}
            onChangeText={setUsernameDraft}
            autoCapitalize="words"
            placeholderTextColor={colors.textSecondary}
          />
          <TouchableOpacity
            style={[styles.saveButton, { backgroundColor: colors.primary }]}
            onPress={handleSaveUsername}
          >
            <Text style={[styles.saveButtonText, { color: colors.surface }]}>
              Save Username
            </Text>
          </TouchableOpacity>
          <Text style={[styles.hint, { color: colors.textSecondary }]}>
            Welcome to QuizDuel! Challenge your friends to real-time quiz battles.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={[styles.appTitle, { color: colors.text }]}>QuizDuel</Text>
        <Text style={[styles.userInfo, { color: colors.textSecondary }]}>
          Welcome, {username}!
        </Text>
        <View style={styles.eloBadge}>
          <Text style={styles.eloText}>ELO {elo}</Text>
        </View>
      </View>

      <View style={styles.primaryButtons}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handleCreateMatch}
        >
          <Ionicons name="add-circle" size={24} color="#FFFFFF" />
          <Text style={styles.primaryButtonText}>Create Match</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.primaryButton, styles.primaryButtonGold]}
          onPress={handlePlayVsBot}
        >
          <Ionicons name="game-controller" size={24} color="#0B1F45" />
          <Text style={[styles.primaryButtonText, { color: '#0B1F45' }]}>Play vs Bot</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.secondaryButtons}>
        <TouchableOpacity style={styles.secondaryButton} onPress={handleLeaderboard}>
          <View style={styles.secondaryButtonContent}>
            <Ionicons name="trophy" size={24} color="#0B1F45" />
            <Text style={styles.secondaryButtonText}>Leaderboard</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#0B1F45" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={handleProfile}>
          <View style={styles.secondaryButtonContent}>
            <Ionicons name="person" size={24} color="#0B1F45" />
            <Text style={styles.secondaryButtonText}>Profile</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#0B1F45" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={handleSettings}>
          <View style={styles.secondaryButtonContent}>
            <Ionicons name="settings" size={24} color="#0B1F45" />
            <Text style={styles.secondaryButtonText}>Settings</Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color="#0B1F45" />
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Real-time quiz battles for DOrSU students
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  welcomeContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 12,
    marginTop: 24,
    color: '#0B1F45',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    marginBottom: 24,
    textAlign: 'center',
    color: '#6B6357',
  },
  input: {
    width: '100%',
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: 16,
    fontSize: 14,
    marginBottom: 24,
    color: '#0B1F45',
  },
  saveButton: {
    width: '100%',
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#0B1F45',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  hint: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    color: '#8A8A9A',
  },
  header: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 24,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0B1F45',
  },
  userInfo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B6357',
    marginTop: 8,
  },
  eloBadge: {
    backgroundColor: '#C9A84C',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 12,
  },
  eloText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0B1F45',
  },
  primaryButtons: {
    gap: 12,
    marginBottom: 24,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: '#0B1F45',
  },
  primaryButtonGold: {
    backgroundColor: '#C9A84C',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  secondaryButtons: {
    gap: 12,
    flex: 1,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 0,
  },
  secondaryButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0B1F45',
  },
  footer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  footerText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8A8A9A',
  },
});