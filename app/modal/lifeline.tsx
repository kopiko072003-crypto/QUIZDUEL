// app/modal/lifeline.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { useGameStore } from '../../src/stores/gameStore';
import { transition, validateTransition, USE_LIFELINE } from '../../src/engine/fsm';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/contexts/ThemeContext';

export default function LifelineModal() {
  const router = useRouter();
  const { colors } = useTheme();
  const {
    state,
    player1LifelineUsed,
    setPlayer1LifelineUsed,
    setLifelineActive,
    setState,
  } = useGameStore();

  const handleConfirm = () => {
    if (player1LifelineUsed) {
      Alert.alert('Lifeline already used', 'You can only use the lifeline once per match.');
      return;
    }

    if (!validateTransition(state, USE_LIFELINE)) {
      Alert.alert('Cannot use lifeline', 'The lifeline can only be used during an active round.');
      return;
    }

    setPlayer1LifelineUsed(true);
    setLifelineActive(true);
    setState(transition(state, USE_LIFELINE));
    router.back();
  };

  return (
    <View style={styles.modalContainer}>
      <Text style={styles.title}>Use 50/50 Lifeline</Text>
      <Text style={styles.bodyText}>
        This lifeline eliminates two wrong choices and will halve the question score. Confirm to use it now.
      </Text>
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.borderLight }]}
          onPress={() => router.back()}
        >
          <Text style={[styles.buttonText, { color: colors.text }]}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#0B1F45' }]}
          onPress={handleConfirm}
        >
          <Text style={[styles.buttonText, { color: colors.surface }]}>Use Lifeline</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#00000080',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
    textAlign: 'center',
    color: '#1A1A2E',
  },
  bodyText: {
    fontSize: 16,
    fontWeight: '400',
    marginBottom: 24,
    textAlign: 'center',
    color: '#8A8A9A',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
  },
  button: {
    flex: 1,
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    borderWidth: 0,
    minHeight: 48,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
  },
});