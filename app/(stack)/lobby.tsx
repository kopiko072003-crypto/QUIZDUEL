import { useRouter } from 'expo-router';
import { transition } from '../../src/engine/fsm';
import { useGameStore } from '../../src/stores/gameStore';
import { usePlayerStore } from '../../src/stores/playerStore';
import { useEffect, useRef, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { Animated, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BOT_NAMES = ['QuizBot', 'TriviaMaster', 'BrainStorm', 'KnowledgeKing', 'SmartBot'];

export default function LobbyScreen() {
  const router = useRouter();
  const { mode = 'online' } = useLocalSearchParams<{ mode?: string }>();
  const { state: fsmState, setState, setRound, setRoomCode, reset } = useGameStore();
  const { username } = usePlayerStore();

  const [matchCode, setMatchCode] = useState('');
  const [isPlayer2Ready, setIsPlayer2Ready] = useState(false);
  const [player2Name, setPlayer2Name] = useState('Waiting...');
  const [countdownValue, setCountdownValue] = useState<number | 'GO' | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const pulseAnim = useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    reset();
    
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setMatchCode(code);
    setRoomCode(code);

    if (mode === 'bot') {
      setIsPlayer2Ready(true);
      setPlayer2Name('QuizBot');
    } else {
      setIsSearching(true);
      setTimeout(() => {
        setIsSearching(false);
        const randomName = BOT_NAMES[Math.floor(Math.random() * BOT_NAMES.length)];
        setPlayer2Name(randomName);
        setIsPlayer2Ready(true);
      }, 3000);
    }
  }, [mode, reset, setRoomCode]);

  useEffect(() => {
    if (isPlayer2Ready) {
      pulseAnim.stopAnimation();
      pulseAnim.setValue(1);
      return;
    }

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 0.4, duration: 700, useNativeDriver: true }),
      ])
    ).start();
  }, [isPlayer2Ready, pulseAnim]);

  const startCountdown = () => {
    setCountdownValue(3);

    setTimeout(() => setCountdownValue(2), 1000);
    setTimeout(() => setCountdownValue(1), 2000);
    setTimeout(() => setCountdownValue('GO'), 3000);
    setTimeout(() => {
      setCountdownValue(null);
      router.push('/(stack)/match');
    }, 4000);
  };

  const handleStartMatch = () => {
    if (!isPlayer2Ready) return;

    try {
      const nextState = transition('IDLE', { type: 'CREATE_MATCH' });
      setState(nextState);
      setRound(1);
    } catch (error) {
      console.warn(error);
    }

    startCountdown();
  };

  const handleCancel = () => {
    router.replace('/(tabs)/home');
  };

  return (
    <SafeAreaView style={styles.container}>
      {!!countdownValue && (
        <View style={styles.overlay}>
          <Text style={styles.overlayText}>{countdownValue}</Text>
        </View>
      )}

      <Text style={styles.heading}>Match Code</Text>
      <Text style={styles.code}>{matchCode}</Text>

      <View style={styles.slotsRow}>
        <View style={[styles.playerCard, styles.playerCardReady]}>
          <Text style={styles.playerLabel}>Player 1</Text>
          <Text style={styles.playerName}>{username || 'Player 1'}</Text>
          <Text style={styles.readyTrue}>Ready</Text>
        </View>

        <Animated.View style={[styles.playerCard, !isPlayer2Ready && { opacity: pulseAnim }, !isPlayer2Ready ? styles.playerCardWaiting : styles.playerCardReady]}>
          <Text style={styles.playerLabel}>Player 2</Text>
          <Text style={styles.playerName}>{isSearching ? 'Finding...' : player2Name}</Text>
          {isSearching ? (
            <ActivityIndicator size="small" color="#8A76FF" />
          ) : (
            <Text style={isPlayer2Ready ? styles.readyTrue : styles.readyFalse}>
              {isPlayer2Ready ? 'Ready' : 'Connecting...'}
            </Text>
          )}
        </Animated.View>
      </View>

      <TouchableOpacity style={[styles.startButton, !isPlayer2Ready && styles.startButtonDisabled]} disabled={!isPlayer2Ready} onPress={handleStartMatch}>
        <Text style={styles.startButtonText}>Start Match</Text>
      </TouchableOpacity>

      {isSearching && (
        <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1F45',
    padding: 20,
  },
  heading: {
    color: '#F5F8FF',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 20,
  },
  code: {
    color: '#C9A84C',
    fontSize: 42,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 24,
    fontFamily: 'monospace',
    letterSpacing: 2,
  },
  slotsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 26,
  },
  playerCard: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 2,
    backgroundColor: '#F5F8FF',
    padding: 14,
    minHeight: 130,
    justifyContent: 'space-between',
  },
  playerCardReady: {
    borderColor: '#2CD18A',
  },
  playerCardWaiting: {
    borderColor: '#8A76FF',
  },
  playerLabel: {
    color: '#0B1F45',
    fontSize: 15,
    fontWeight: '700',
  },
  playerName: {
    color: '#132F67',
    fontSize: 17,
    fontWeight: '700',
  },
  readyTrue: {
    color: '#179C64',
    fontSize: 14,
    fontWeight: '700',
  },
  readyFalse: {
    color: '#8A76FF',
    fontSize: 14,
    fontWeight: '700',
  },
  startButton: {
    backgroundColor: '#C9A84C',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  startButtonDisabled: {
    opacity: 0.45,
  },
  startButtonText: {
    color: '#0B1F45',
    fontSize: 17,
    fontWeight: '800',
  },
  cancelButton: {
    marginTop: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#A9B9E8',
    fontSize: 16,
    fontWeight: '600',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(11,31,69,0.88)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 99,
  },
  overlayText: {
    color: '#F5F8FF',
    fontSize: 104,
    fontWeight: '900',
  },
});