// app/(tabs)/profile.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePlayerStore } from '../../src/stores/playerStore';
import { useTheme } from '../../src/contexts/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const {
    username,
    elo,
    totalMatches,
    totalWins,
    totalLosses,
    totalDraws,
    bestStreak,
    currentStreak,
    totalScore,
    totalCorrectAnswers,
    totalQuestionsAnswered,
    totalTimeBonus,
    totalStreakBonus,
    lifelinesUsed,
    matchHistory,
  } = usePlayerStore();
  const { colors } = useTheme();

  const winRate = totalMatches > 0 ? ((totalWins / totalMatches) * 100).toFixed(1) : '0.0';
  const avgScore = totalMatches > 0 ? (totalScore / totalMatches).toFixed(0) : '0';
  const accuracy = totalQuestionsAnswered > 0 ? ((totalCorrectAnswers / totalQuestionsAnswered) * 100).toFixed(1) : '0.0';

  const StatCard = ({
    title,
    value,
    subtitle,
    icon,
    color = colors.primary,
  }: {
    title: string;
    value: string | number;
    subtitle?: string;
    icon: string;
    color?: string;
  }) => (
    <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
      <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon as any} size={24} color={color} />
      </View>
      <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>
      <Text style={[styles.statTitle, { color: colors.text }]}>{title}</Text>
      {subtitle && <Text style={[styles.statSubtitle, { color: colors.textSecondary }]}>{subtitle}</Text>}
    </View>
  );

  const MatchItem = ({ item }: { item: any }) => (
    <View style={[styles.matchItem, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
      <View style={styles.matchHeader}>
        <Text style={[styles.matchOpponent, { color: colors.text }]}>
          vs {item.opponent}
        </Text>
        <View style={[
          styles.matchResult,
          {
            backgroundColor: item.result === 'win' ? colors.success :
                           item.result === 'loss' ? colors.error : colors.warning
          }
        ]}>
          <Text style={[styles.matchResultText, { color: colors.surface }]}>
            {item.result.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={styles.matchDetails}>
        <Text style={[styles.matchScore, { color: colors.text }]}>
          {item.score} - {item.opponentScore}
        </Text>
        <Text style={[styles.matchElo, { color: item.eloChange >= 0 ? colors.success : colors.error }]}>
          {item.eloChange >= 0 ? '+' : ''}{item.eloChange} ELO
        </Text>
      </View>

      <View style={styles.matchStats}>
        <Text style={[styles.matchStat, { color: colors.textSecondary }]}>
          {item.correctAnswers}/{item.questionsAnswered} correct
        </Text>
        <Text style={[styles.matchStat, { color: colors.textSecondary }]}>
          {new Date(item.date).toLocaleDateString()}
        </Text>
      </View>
    </View>
  );

  if (!username) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.emptyState}>
          <Ionicons name="person-circle-outline" size={80} color={colors.textSecondary} />
          <Text style={[styles.emptyTitle, { color: colors.text }]}>No Profile</Text>
          <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
            Set up your username to start playing
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[styles.header, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={[styles.avatarText, { color: colors.surface }]}>
              {username.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.username, { color: colors.text }]}>{username}</Text>
            <Text style={[styles.elo, { color: colors.textSecondary }]}>ELO: {elo}</Text>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <StatCard
            title="Win Rate"
            value={`${winRate}%`}
            subtitle={`${totalWins}W ${totalLosses}L ${totalDraws}D`}
            icon="trophy"
            color={colors.success}
          />
          <StatCard
            title="Best Streak"
            value={bestStreak}
            subtitle={`Current: ${currentStreak}`}
            icon="flame"
            color={colors.warning}
          />
          <StatCard
            title="Avg Score"
            value={avgScore}
            subtitle={`${totalScore} total`}
            icon="stats-chart"
            color={colors.secondary}
          />
          <StatCard
            title="Accuracy"
            value={`${accuracy}%`}
            subtitle={`${totalCorrectAnswers}/${totalQuestionsAnswered}`}
            icon="checkmark-circle"
            color={colors.primary}
          />
        </View>

        <View style={styles.detailedStats}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Performance Details</Text>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Time Bonus Points</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>{totalTimeBonus}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Streak Bonus Points</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>{totalStreakBonus}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Lifelines Used</Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>{lifelinesUsed}</Text>
          </View>
        </View>

        <View style={styles.matchHistory}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Matches</Text>

          {matchHistory.length === 0 ? (
            <View style={[styles.emptyHistory, { backgroundColor: colors.surfaceSecondary }]}>
              <Ionicons name="game-controller-outline" size={48} color={colors.textSecondary} />
              <Text style={[styles.emptyHistoryText, { color: colors.textSecondary }]}>
                No matches played yet
              </Text>
            </View>
          ) : (
            <FlatList
              data={matchHistory.slice().reverse()}
              keyExtractor={(item) => item.id}
              renderItem={MatchItem}
              showsVerticalScrollIndicator={false}
              scrollEnabled={false}
            />
          )}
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
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginTop: 24,
    marginBottom: 12,
    color: '#1A1A2E',
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 24,
    color: '#8A8A9A',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    margin: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    borderWidth: 0,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    backgroundColor: '#7C6FF7',
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  profileInfo: {
    flex: 1,
  },
  username: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 4,
    color: '#1A1A2E',
  },
  elo: {
    fontSize: 14,
    fontWeight: '400',
    color: '#8A8A9A',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    marginTop: 24,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    alignItems: 'center',
    borderWidth: 0,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#1A1A2E',
  },
  statTitle: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    color: '#1A1A2E',
  },
  statSubtitle: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 2,
    color: '#8A8A9A',
  },
  detailedStats: {
    padding: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    color: '#1A1A2E',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '400',
    color: '#8A8A9A',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  matchHistory: {
    padding: 20,
    marginTop: 24,
    paddingBottom: 40,
  },
  emptyHistory: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    borderWidth: 0,
  },
  emptyHistoryText: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    color: '#8A8A9A',
  },
  matchItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 20,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    borderWidth: 0,
  },
  matchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  matchOpponent: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  matchResult: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  matchResultText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  matchDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  matchScore: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  matchElo: {
    fontSize: 14,
    fontWeight: '600',
  },
  matchStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  matchStat: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8A8A9A',
  },
});