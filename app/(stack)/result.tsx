import { useRouter } from 'expo-router';
import { transition } from '../../src/engine/fsm';
import { useGameStore } from '../../src/stores/gameStore';
import { usePlayerStore } from '../../src/stores/playerStore';
import { useAuthStore } from '../../src/stores/authStore';
import { useQuestions } from '../../src/hooks/useQuestions';
import { scoreService } from '../../src/services/scoreService';
import { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ResultScreen() {
  const router = useRouter();
  const { round: currentRound, player1Score, player2Score, player1Streak, player2Streak, setState } = useGameStore();
  const { updateStats } = usePlayerStore();
  const { user } = useAuthStore();
  const { questions } = useQuestions();
  const [gameId] = useState(() => `game_${Date.now()}`);
  const scoreSaved = useRef(false);
  const [locked, setLocked] = useState(false);

  const previousRound = (currentRound || 1);
  const questionIndex = Math.max(0, previousRound - 1);
  const question = questions[questionIndex];

  const p1Anim = useRef(new Animated.Value(0)).current;
  const p2Anim = useRef(new Animated.Value(0)).current;
  const [p1Display, setP1Display] = useState(0);
  const [p2Display, setP2Display] = useState(0);

  useEffect(() => {
    const p1Listener = p1Anim.addListener(({ value }) => setP1Display(Math.floor(value)));
    const p2Listener = p2Anim.addListener(({ value }) => setP2Display(Math.floor(value)));

    Animated.timing(p1Anim, { toValue: player1Score, duration: 1000, useNativeDriver: false }).start();
    Animated.timing(p2Anim, { toValue: player2Score, duration: 1000, useNativeDriver: false }).start();

    const nextTimer = setTimeout(() => {
      handleNext();
    }, 4000);

    return () => {
      clearTimeout(nextTimer);
      p1Anim.removeListener(p1Listener);
      p2Anim.removeListener(p2Listener);
    };
  }, []);

  const handleNext = async () => {
    if (locked) return;
    setLocked(true);

    if (previousRound >= 10) {
      if (user && !scoreSaved.current) {
        scoreSaved.current = true;
        await scoreService.createScore({
          userId: user.id,
          gameId,
          score: player1Score,
        });
        updateStats({
          id: gameId,
          opponent: 'QuizBot',
          result: player1Score > player2Score ? 'win' : player1Score === player2Score ? 'draw' : 'loss',
          eloChange: 0,
          score: player1Score,
          opponentScore: player2Score,
          date: new Date().toISOString(),
          questionsAnswered: 10,
          correctAnswers: Math.floor(player1Score / 100),
          timeBonus: 0,
          streakBonus: 0,
          lifelineUsed: false,
        });
      }
      const nextState = transition(useGameStore.getState().state, { type: 'MATCH_COMPLETE' });
      setState(nextState);
      router.push('/(stack)/gameover');
      return;
    }

    try {
      const nextState = transition(useGameStore.getState().state, { type: 'NEXT_ROUND' });
      setState(nextState);
      router.push('/(stack)/match');
    } catch (error) {
      console.warn(error);
    }
  };

  const correctAnswerIndex = (question as any)?.correct_answer ?? (question as any)?.correctIndex;
  const correctAnswer = (question?.options || [])[correctAnswerIndex] || '';

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.roundLabel}>Round {previousRound} of 10 Complete</Text>
      
      <Text style={styles.questionText}>{question?.text || 'Loading question...'}</Text>
      
      <View style={styles.correctAnswerCard}>
        <Text style={styles.correctLabel}>Correct Answer:</Text>
        <Text style={styles.correctAnswer}>{correctAnswer}</Text>
      </View>

      <View style={styles.scoreRow}>
        <View style={styles.scoreCard}>
          <Text style={styles.playerText}>You</Text>
          <Text style={styles.scoreValue}>{p1Display}</Text>
        </View>
        <View style={styles.scoreCard}>
          <Text style={styles.playerText}>Opponent</Text>
          <Text style={styles.scoreValue}>{p2Display}</Text>
        </View>
      </View>

      {(player1Streak > 0 || player2Streak > 0) && (
        <Text style={styles.streakText}>
          {player1Streak > 0 ? `Your streak: ${player1Streak} ` : ''}
          {player2Streak > 0 ? `Opponent streak: ${player2Streak}` : ''}
        </Text>
      )}

      <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
        <Text style={styles.nextText}>Next Round</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1F45',
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  roundLabel: {
    color: '#C9A84C',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  questionText: {
    color: '#F5F8FF',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 16,
  },
  correctAnswerCard: {
    backgroundColor: '#2CD18A',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    alignItems: 'center',
  },
  correctLabel: {
    color: '#0B1F45',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  correctAnswer: {
    color: '#0B1F45',
    fontSize: 18,
    fontWeight: '800',
  },
  scoreRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  scoreCard: {
    flex: 1,
    backgroundColor: '#F5F8FF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  playerText: {
    color: '#0B1F45',
    fontSize: 14,
    fontWeight: '700',
  },
  scoreValue: {
    color: '#132F67',
    fontSize: 34,
    fontWeight: '900',
    marginTop: 6,
  },
  streakText: {
    textAlign: 'center',
    color: '#C9A84C',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 18,
  },
  nextButton: {
    backgroundColor: '#C9A84C',
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 13,
    minHeight: 48,
    justifyContent: 'center',
  },
  nextText: {
    color: '#0B1F45',
    fontSize: 16,
    fontWeight: '800',
  },
});