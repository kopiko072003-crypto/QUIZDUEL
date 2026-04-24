import { useRouter } from 'expo-router';
import { Confetti } from '../../src/components/Confetti';
import { transition } from '../../src/engine/fsm';
import { computeELODelta } from '../../src/engine/elo';
import { useGameStore } from '../../src/stores/gameStore';
import { usePlayerStore } from '../../src/stores/playerStore';
import { saveMatch } from '../../src/db/queries';
import { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function GameOverScreen() {
  const router = useRouter();
  const { player1Score, player2Score, setState, reset } = useGameStore();
  const { username, elo, setElo } = usePlayerStore();

  const player1Name = username || 'Player 1';
  const player2Name = 'QuizBot';
  const p1IsWinner = player1Score >= player2Score;

  const [winnerNewElo, setWinnerNewElo] = useState(elo);
  const [loserNewElo, setLoserNewElo] = useState(1000);
  const [winnerDelta, setWinnerDelta] = useState(0);
  const [loserDelta, setLoserDelta] = useState(0);
  const [winnerDisplay, setWinnerDisplay] = useState(0);
  const [loserDisplay, setLoserDisplay] = useState(0);

  useEffect(() => {
    const winnerRating = p1IsWinner ? elo : 1000;
    const loserRating = p1IsWinner ? 1000 : elo;
    const { winnerNewRating, loserNewRating } = computeELODelta(winnerRating, loserRating);

    setWinnerNewElo(Math.round(winnerNewRating));
    setLoserNewElo(Math.round(loserNewRating));
    setWinnerDelta(Math.round(winnerNewRating - winnerRating));
    setLoserDelta(Math.round(loserNewRating - loserRating));

    if (p1IsWinner) {
      setElo(Math.round(winnerNewRating));
    } else {
      setElo(Math.round(loserNewRating));
    }

    try {
      const toWinner = new Animated.Value(0);
      const toLoser = new Animated.Value(0);

      const winnerListener = toWinner.addListener(({ value }) => setWinnerDisplay(Math.round(value)));
      const loserListener = toLoser.addListener(({ value }) => setLoserDisplay(Math.round(value)));

      Animated.sequence([
        Animated.delay(500),
        Animated.parallel([
          Animated.timing(toWinner, { toValue: Math.round(winnerNewRating - winnerRating), duration: 1500, useNativeDriver: false }),
          Animated.timing(toLoser, { toValue: Math.round(loserNewRating - loserRating), duration: 1500, useNativeDriver: false }),
        ]),
      ]).start(() => {
        toWinner.removeListener(winnerListener);
        toLoser.removeListener(loserListener);
      });
    } catch (error) {
      console.warn(error);
    }

    (async () => {
      try {
        await saveMatch({
          player1Id: 1,
          player2Id: 2,
          winnerId: p1IsWinner ? 1 : 2,
          p1Score: player1Score,
          p2Score: player2Score,
          rounds: 10,
        });
      } catch (error) {
        console.warn(error);
      }
    })();
  }, [elo, p1IsWinner, player1Score, player2Score, setElo]);

  const onRematch = () => {
    reset();
    router.replace('/(stack)/lobby?mode=bot');
  };

  const onHome = () => {
    reset();
    router.replace('/(tabs)/home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      {p1IsWinner && <Confetti />}
      <Text style={styles.title}>{p1IsWinner ? `${player1Name} wins!` : `${player2Name} wins!`}</Text>

      <View style={styles.scoreRow}>
        <View style={styles.scoreCard}>
          <Text style={styles.playerName}>{player1Name}</Text>
          <Text style={styles.scoreText}>{player1Score}</Text>
        </View>
        <View style={styles.scoreCard}>
          <Text style={styles.playerName}>{player2Name}</Text>
          <Text style={styles.scoreText}>{player2Score}</Text>
        </View>
      </View>

      <View style={styles.eloRow}>
        <Text style={[styles.eloText, p1IsWinner ? styles.winnerElo : styles.loserElo]}>
          {p1IsWinner ? '+' : ''}
          {p1IsWinner ? winnerDisplay : loserDisplay}
        </Text>
        <Text style={[styles.eloText, !p1IsWinner ? styles.winnerElo : styles.loserElo]}>
          {!p1IsWinner ? '+' : ''}
          {!p1IsWinner ? winnerDisplay : loserDisplay}
        </Text>
      </View>

      <Text style={styles.eloResult}>
        New ratings: winner {winnerNewElo} ({winnerDelta >= 0 ? '+' : ''}
        {winnerDelta}), loser {loserNewElo} ({loserDelta})
      </Text>

      <TouchableOpacity style={styles.primaryButton} onPress={onRematch}>
        <Text style={styles.primaryText}>Rematch</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.secondaryButton} onPress={onHome}>
        <Text style={styles.secondaryText}>Home</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1F45',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    color: '#F5F8FF',
    fontSize: 36,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 18,
  },
  scoreRow: {
    flexDirection: 'row',
    gap: 12,
  },
  scoreCard: {
    flex: 1,
    backgroundColor: '#F5F8FF',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  playerName: {
    color: '#0B1F45',
    fontWeight: '700',
    fontSize: 14,
  },
  scoreText: {
    color: '#132F67',
    fontWeight: '900',
    fontSize: 32,
    marginTop: 6,
  },
  eloRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
    marginBottom: 8,
  },
  eloText: {
    width: '48%',
    textAlign: 'center',
    fontSize: 32,
    fontWeight: '900',
  },
  winnerElo: {
    color: '#C9A84C',
  },
  loserElo: {
    color: '#E45555',
  },
  eloResult: {
    color: '#A9B9E8',
    textAlign: 'center',
    fontSize: 13,
    marginBottom: 18,
  },
  primaryButton: {
    backgroundColor: '#C9A84C',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    marginBottom: 10,
    minHeight: 48,
  },
  primaryText: {
    color: '#0B1F45',
    fontSize: 16,
    fontWeight: '800',
  },
  secondaryButton: {
    backgroundColor: '#F5F8FF',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    minHeight: 48,
  },
  secondaryText: {
    color: '#0B1F45',
    fontSize: 16,
    fontWeight: '800',
  },
});