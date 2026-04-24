// app/modal/rules.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../../src/contexts/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

export default function RulesModal() {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <View style={[styles.overlay, { backgroundColor: colors.background + 'E6' }]}>
      <View style={[styles.modal, { backgroundColor: colors.surface }]}>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Ionicons name="book-outline" size={80} color={colors.primary} />
          </View>
          
          <Text style={[styles.title, { color: colors.text }]}>QuizDuel Rules</Text>
          <Text style={[styles.ruleText, { color: colors.text }]}>Correct answer: 100 base points.</Text>
          <Text style={[styles.ruleText, { color: colors.text }]}>Time bonus: up to 50 points based on speed.</Text>
          <Text style={[styles.ruleText, { color: colors.text }]}>Streak bonus: 25 points per consecutive correct answer.</Text>
          <Text style={[styles.ruleText, { color: colors.text }]}>Lifeline: removes 2 wrong options, halves the question score.</Text>
          <Text style={[styles.ruleText, { color: colors.text }]}>Match has 10 questions per session with one lifeline per player.</Text>
        </View>
        
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.back()}
          >
            <Text style={styles.buttonText}>Got it!</Text>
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
    width: '90%',
    maxWidth: 400,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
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
    marginBottom: 24,
    color: '#1A1A2E',
  },
  ruleText: {
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'center',
    marginBottom: 16,
    color: '#1A1A2E',
    paddingHorizontal: 20,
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