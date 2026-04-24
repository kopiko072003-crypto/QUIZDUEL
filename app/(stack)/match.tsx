import { useRouter } from 'expo-router';
import { transition } from '../../src/engine/fsm';
import { calculatePoints, getLifelineEliminationIndexes } from '../../src/engine/scoring';
import StreakBadge from '../../src/components/ui/StreakBadge';
import { useQuestions } from '../../src/hooks/useQuestions';
import { useGameStore } from '../../src/stores/gameStore';
import { usePlayerStore } from '../../src/stores/playerStore';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { Animated, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MatchScreen() {
  const router = useRouter();
  const { mode = 'online' } = useLocalSearchParams<{ mode?: string }>();
  const { questions, loading, error, fetchRandomQuestions } = useQuestions();
  const {
    round: currentRound,
    roomCode,
    state: fsmState,
    player1Score,
    player2Score,
    player1Streak,
    player2Streak,
    setPlayer1Score,
    setPlayer2Score,
    setPlayer1Streak,
    setPlayer2Streak,
    setState,
    setRound,
    setPlayer1LifelineUsed,
  } = useGameStore();
  const { username } = usePlayerStore();

  const questionsRef = useRef<any[]>([]);
  const [questionsLoaded, setQuestionsLoaded] = useState(false);
  const [screenState, setScreenState] = useState<'loading' | 'playing' | 'finished'>('loading');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [opponentAnswer, setOpponentAnswer] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isAnswered, setIsAnswered] = useState(false);
  const [lifelineUsed, setLifelineUsed] = useState(false);
  const [eliminatedIndexes, setEliminatedIndexes] = useState<number[]>([]);
  const botAnsweredRef = useRef(false);
  const answeredRef = useRef(false);
  const answerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (fsmState === 'IDLE' || fsmState === 'LOBBY') {
      try {
        const nextState = transition('LOBBY', { type: 'START_MATCH' });
        setState(nextState);
      } catch (e) {
        console.warn('State transition skipped:', e);
      }
    }
  }, [fsmState, setState]);

  useEffect(() => {
    if (!questionsLoaded && questions.length > 0) {
      questionsRef.current = [...questions];
      setQuestionsLoaded(true);
    }
  }, [questions, questionsLoaded]);

  useEffect(() => {
    if (questions.length === 0) {
      fetchRandomQuestions(10);
    }
  }, [fetchRandomQuestions, questions.length]);

  const currentIndex = Math.max(0, (currentRound || 1) - 1);

  useEffect(() => {
    if (currentRound >= 10 && screenState !== 'finished') {
      setScreenState('finished');
      router.replace('/(stack)/gameover');
    }
  }, [currentRound, router, screenState]);

  useEffect(() => {
    if (questionsLoaded && questionsRef.current.length > 0 && screenState === 'loading') {
      setScreenState('playing');
      answeredRef.current = false;
      setSelectedAnswer(null);
      setOpponentAnswer(null);
      setTimeLeft(30);
      setIsAnswered(false);
      setEliminatedIndexes([]);
      botAnsweredRef.current = false;
    }
  }, [questionsLoaded, screenState]);

  const completeRound = useCallback(() => {
    if (answeredRef.current) return;
    answeredRef.current = true;
    
    setTimeout(() => {
      try {
        const nextState = transition('ROUND', { type: 'BOTH_ANSWERED' });
        setState(nextState);
      } catch (error) {
        console.warn(error);
      }
      setRound((currentRound || 1) + 1);
      router.push('/(stack)/result');
    }, 1500);
  }, [currentRound, router, setRound, setState]);

  const handleTimeout = useCallback(() => {
    if (answeredRef.current) return;
    answeredRef.current = true;
    setIsAnswered(true);
    try {
      const nextState = transition('ROUND', { type: 'TIMEOUT' });
      setState(nextState);
    } catch (error) {
      console.warn(error);
    }
    setTimeout(() => {
      router.replace('/(stack)/result');
    }, 1500);
  }, [router, setState]);

  useEffect(() => {
    if (isAnswered || screenState !== 'playing') return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (!answeredRef.current) {
            handleTimeout();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [handleTimeout, isAnswered, screenState]);

  useEffect(() => {
    if (isAnswered) {
      Animated.timing(answerAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  }, [answerAnim, isAnswered]);

  useEffect(() => {
    if (selectedAnswer === null || opponentAnswer === null || answeredRef.current) return;
    completeRound();
  }, [completeRound, opponentAnswer, selectedAnswer]);

  const handleAnswer = (index: number) => {
    if (isAnswered || eliminatedIndexes.includes(index) || answeredRef.current) return;
    answeredRef.current = true;

    setSelectedAnswer(index);
    setIsAnswered(true);

    const question = questionsRef.current[currentIndex];
    const correctIndex = question?.correct_answer ?? question?.correctIndex;
    const isCorrect = index === correctIndex;
    const points = calculatePoints(isCorrect, timeLeft, 30, player1Streak, lifelineUsed);
    setPlayer1Score(player1Score + points);
    setPlayer1Streak(isCorrect ? player1Streak + 1 : 0);

    if (mode === 'bot' && !botAnsweredRef.current) {
      botAnsweredRef.current = true;
      const botDelay = 600 + Math.floor(Math.random() * 1400);
      setTimeout(() => {
        const botCorrect = Math.random() < 0.6;
        const correctIdx = question?.correct_answer ?? question?.correctIndex;
        const botPick = botCorrect ? correctIdx : [0, 1, 2, 3].filter(i => i !== correctIdx)[Math.floor(Math.random() * 3)];
        const botIsCorrect = botPick === correctIdx;
        const botPoints = calculatePoints(botIsCorrect, Math.max(5, timeLeft - Math.floor(Math.random() * 10)), 30, player2Streak, false);
        setOpponentAnswer(botPick);
        setPlayer2Score(player2Score + botPoints);
        setPlayer2Streak(botIsCorrect ? player2Streak + 1 : 0);
      }, botDelay);
    } else {
      const randomDelay = 800 + Math.floor(Math.random() * 700);
      setTimeout(() => {
        const correctIdx = question?.correct_answer ?? question?.correctIndex;
        const enemyPick = Math.floor(Math.random() * 4);
        const enemyCorrect = enemyPick === correctIdx;
        const enemyPoints = calculatePoints(enemyCorrect, Math.max(5, timeLeft - 5), 30, player2Streak, false);
        setOpponentAnswer(enemyPick);
        setPlayer2Score(player2Score + enemyPoints);
      }, randomDelay);
    }
  };

  const handleLifeline = () => {
    if (lifelineUsed || isAnswered) return;
    const question = questionsRef.current[currentIndex];
    const eliminated = getLifelineEliminationIndexes(question).slice(0, 2);
    setEliminatedIndexes(eliminated);
    setLifelineUsed(true);
    setPlayer1LifelineUsed(true);
    router.push('/modal/lifeline');
  };

  const roundDisplay = useMemo(() => Math.max(1, currentRound || 1), [currentRound]);
  const question = questionsRef.current[currentIndex];

  if (loading || screenState === 'loading' || !question) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#C9A84C" />
          <Text style={styles.loadingText}>Loading question...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.hudRow}>
        <View style={styles.playerHud}>
          <Text style={styles.playerName}>{username || 'Player 1'}</Text>
          <Text style={styles.playerScore}>{player1Score}</Text>
          <StreakBadge streak={player1Streak} />
        </View>
        <View style={styles.centerHud}>
          <Text style={styles.roundText}>Round {roundDisplay} of 10</Text>
          <Text style={styles.stateText}>{fsmState}</Text>
        </View>
        <View style={styles.playerHud}>
          <Text style={styles.playerName}>{mode === 'bot' ? 'QuizBot' : 'Player 2'}</Text>
          <Text style={styles.playerScore}>{player2Score}</Text>
          <StreakBadge streak={player2Streak} />
        </View>
      </View>

      <Text style={styles.timer}>{timeLeft}</Text>

      <Text style={styles.question}>{question?.question_text || question?.text}</Text>

      <View style={styles.optionsWrap}>
        {(question?.choices || question?.options || []).map((option: string, index: number) => {
          const isSelected = selectedAnswer === index;
          const correctIdx = question?.correct_answer ?? question?.correctIndex;
          const isCorrect = index === correctIdx;
          const isOpponent = opponentAnswer === index && selectedAnswer !== index;
          const isEliminated = eliminatedIndexes.includes(index);

          let backgroundColor = '#FFFFFF';
          if (isAnswered && isSelected) backgroundColor = isCorrect ? '#2CD18A' : '#E45555';
          if (isAnswered && isOpponent) backgroundColor = '#B7B8FF';

          return (
            <TouchableOpacity
              key={`${option}-${index}`}
              style={[styles.answerCard, { backgroundColor, opacity: isEliminated ? 0.5 : 1 }]}
              onPress={() => handleAnswer(index)}
              disabled={isAnswered || isEliminated}
            >
              <Text style={[styles.answerPrefix]}>{['A', 'B', 'C', 'D'][index]}</Text>
              <Text style={[styles.answerText, isEliminated && styles.eliminatedText]}>{option}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity style={[styles.lifelineButton, (lifelineUsed || isAnswered) && styles.lifelineDisabled]} onPress={handleLifeline} disabled={lifelineUsed || isAnswered}>
        <Text style={styles.lifelineText}>Lifeline</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1F45',
    paddingHorizontal: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#F5F8FF',
    fontSize: 16,
    marginTop: 12,
  },
  hudRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  playerHud: {
    width: '30%',
    alignItems: 'center',
  },
  centerHud: {
    width: '40%',
    alignItems: 'center',
  },
  playerName: {
    color: '#F5F8FF',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  playerScore: {
    color: '#C9A84C',
    fontSize: 24,
    fontWeight: '800',
    marginVertical: 6,
  },
  roundText: {
    color: '#F5F8FF',
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
  },
  stateText: {
    color: '#A9B9E8',
    fontSize: 12,
    marginTop: 2,
  },
  timer: {
    textAlign: 'center',
    color: '#F5F8FF',
    fontSize: 58,
    fontWeight: '900',
  },
  question: {
    color: '#F5F8FF',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  optionsWrap: {
    gap: 10,
  },
  answerCard: {
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 48,
  },
  answerPrefix: {
    color: '#0B1F45',
    fontSize: 17,
    fontWeight: '800',
  },
  answerText: {
    color: '#0B1F45',
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
  },
  eliminatedText: {
    textDecorationLine: 'line-through',
  },
  lifelineButton: {
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#C9A84C',
    minHeight: 48,
    justifyContent: 'center',
  },
  lifelineDisabled: {
    opacity: 0.45,
  },
  lifelineText: {
    color: '#0B1F45',
    fontWeight: '800',
    fontSize: 15,
  },
});