// app/modal/onboarding.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Dimensions, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useSettingsStore } from '../../src/stores/settingsStore';
import { useTheme } from '../../src/contexts/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const slides = [
  {
    title: 'Welcome to QuizDuel!',
    description: 'Test your knowledge in exciting trivia battles. Answer questions quickly to earn points and climb the leaderboard!',
    icon: 'game-controller-outline' as const,
  },
  {
    title: 'How to Play',
    description: 'Choose the correct answer before time runs out. Use lifelines wisely and build streaks for bonus points!',
    icon: 'bulb-outline' as const,
  },
  {
    title: 'Ready to Duel?',
    description: 'Create your profile, challenge opponents, and become the ultimate quiz champion!',
    icon: 'trophy-outline' as const,
  },
];

export default function OnboardingModal() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();
  const { setOnboardingCompleted } = useSettingsStore();
  const { colors } = useTheme();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = async () => {
    await setOnboardingCompleted(true);
    router.back();
  };

  const slide = slides[currentSlide];

  return (
    <View style={[styles.overlay, { backgroundColor: colors.background + 'E6' }]}>
      <View style={[styles.modal, { backgroundColor: colors.surface }]}>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Ionicons name={slide.icon} size={80} color={colors.primary} />
          </View>

          <Text style={[styles.title, { color: colors.text }]}>{slide.title}</Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            {slide.description}
          </Text>

          <View style={styles.indicators}>
            {slides.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  {
                    backgroundColor: index === currentSlide ? colors.primary : colors.border,
                  },
                ]}
              />
            ))}
          </View>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.button}
            onPress={handleNext}
          >
            <Text style={styles.buttonText}>
              {currentSlide === slides.length - 1 ? 'Get Started!' : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#00000080',
  },
  modal: {
    width: width * 0.9,
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: 450,
  },
  content: {
    padding: 24,
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  iconContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
    color: '#1A1A2E',
  },
  description: {
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
    color: '#8A8A9A',
  },
  indicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 24,
  },
  indicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#EAE8FD',
  },
  footer: {
    padding: 16,
    marginTop: 'auto',
  },
  button: {
    width: '100%',
    height: 52,
    backgroundColor: '#0B1F45',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});