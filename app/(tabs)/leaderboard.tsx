// app/(tabs)/leaderboard.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePlayerStore } from '../../src/stores/playerStore';
import { useAuthStore } from '../../src/stores/authStore';
import { useTheme } from '../../src/contexts/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { scoreService, type LeaderboardEntry } from '../../src/services/scoreService';

type TimeFilter = 'allTime' | 'thisWeek';

interface LeaderboardItem {
  username: string;
  elo: number;
  wins: number;
  losses: number;
  draws: number;
  totalMatches: number;
  winRate: number;
  isCurrentUser?: boolean;
}

export default function LeaderboardScreen() {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('allTime');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [leaderboard, setLeaderboard] = useState<LeaderboardItem[]>([]);
  const { username: currentUsername, elo: currentUserElo } = usePlayerStore();
  const { user } = useAuthStore();
  const { colors } = useTheme();

  const fetchLeaderboard = async () => {
    try {
      const { leaderboard: data, error } = await scoreService.getLeaderboard(20);
      
      if (error) {
        console.error('Failed to fetch leaderboard:', error);
        return;
      }

      const formatted: LeaderboardItem[] = data.map((entry, index) => ({
        username: entry.username || `Player ${index + 1}`,
        elo: entry.total_score,
        wins: 0,
        losses: 0,
        draws: 0,
        totalMatches: entry.games_played || 0,
        winRate: entry.games_played > 0 ? (entry.total_score / (entry.games_played * 100)) * 100 : 0,
        isCurrentUser: entry.user_id === user?.id,
      }));

      setLeaderboard(formatted);
    } catch (err) {
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, [timeFilter]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchLeaderboard();
    setRefreshing(false);
  };

  const getMedalIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return 'medal';
      case 2:
        return 'medal-outline';
      case 3:
        return 'ribbon-outline';
      default:
        return null;
    }
  };

  const getMedalColor = (rank: number) => {
    switch (rank) {
      case 1:
        return '#FFD700';
      case 2:
        return '#C0C0C0';
      case 3:
        return '#CD7F32';
      default:
        return colors.text;
    }
  };

  const renderItem = ({ item, index }: { item: LeaderboardItem; index: number }) => {
    const rank = index + 1;
    const medalIcon = getMedalIcon(rank);
    const isCurrentUser = item.isCurrentUser;

    return (
      <View style={[
        styles.leaderboardItem,
        {
          backgroundColor: isCurrentUser ? colors.primary + '15' : colors.surface,
          borderColor: isCurrentUser ? colors.primary : colors.borderLight,
          borderWidth: isCurrentUser ? 2 : 1,
        }
      ]}>
        <View style={styles.rankContainer}>
          {medalIcon ? (
            <Ionicons name={medalIcon as any} size={24} color={getMedalColor(rank)} />
          ) : (
            <Text style={[styles.rank, { color: colors.textSecondary }]}>#{rank}</Text>
          )}
        </View>

        <View style={styles.playerInfo}>
          <Text style={[
            styles.username,
            {
              color: colors.text,
              fontWeight: isCurrentUser ? 'bold' : 'normal'
            }
          ]}>
            {item.username}
            {isCurrentUser && <Text style={{ color: colors.primary }}> (You)</Text>}
          </Text>
          <Text style={[styles.elo, { color: colors.textSecondary }]}>
            Score: {item.elo}
          </Text>
        </View>

        <View style={styles.stats}>
          <Text style={[styles.winRate, { color: colors.success }]}>
            {item.winRate.toFixed(1)}%
          </Text>
          <Text style={[styles.record, { color: colors.textSecondary }]}>
            {item.wins}W {item.losses}L {item.draws}D
          </Text>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar barStyle="dark-content" />
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" />
      <View style={[styles.header, { backgroundColor: colors.surface, borderColor: colors.borderLight }]}>
        <Text style={[styles.title, { color: colors.text }]}>Leaderboard</Text>

        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tab,
              {
                backgroundColor: timeFilter === 'allTime' ? colors.primary : 'transparent',
                borderColor: colors.border,
              }
            ]}
            onPress={() => setTimeFilter('allTime')}
          >
            <Text style={[
              styles.tabText,
              { color: timeFilter === 'allTime' ? colors.surface : colors.text }
            ]}>
              All Time
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tab,
              {
                backgroundColor: timeFilter === 'thisWeek' ? colors.primary : 'transparent',
                borderColor: colors.border,
              }
            ]}
            onPress={() => setTimeFilter('thisWeek')}
          >
            <Text style={[
              styles.tabText,
              { color: timeFilter === 'thisWeek' ? colors.surface : colors.text }
            ]}>
              This Week
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={leaderboard}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
        ListHeaderComponent={() => (
          <View style={styles.listHeader}>
            <Text style={[styles.listHeaderText, { color: colors.textSecondary }]}>
              {timeFilter === 'allTime' ? 'All Time Rankings' : 'This Week\'s Top Players'}
            </Text>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No players yet. Be the first!
            </Text>
          </View>
        )}
      />

      <View style={[styles.footer, { backgroundColor: colors.surfaceSecondary }]}>
        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
          Rankings update every 15 minutes
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0EEF8',
  },
  header: {
    padding: 20,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    marginBottom: 24,
    borderWidth: 0,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 16,
    color: '#1A1A2E',
  },
  tabContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: 20,
  },
  listHeader: {
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 16,
  },
  listHeaderText: {
    fontSize: 12,
    fontWeight: '500',
    fontStyle: 'italic',
    color: '#8A8A9A',
  },
  leaderboardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    borderWidth: 0,
  },
  rankContainer: {
    width: 40,
    alignItems: 'center',
  },
  rank: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  playerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  username: {
    fontSize: 14,
    fontWeight: '400',
    marginBottom: 2,
    color: '#1A1A2E',
  },
  elo: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8A8A9A',
  },
  stats: {
    alignItems: 'flex-end',
  },
  winRate: {
    fontSize: 14,
    fontWeight: '400',
    marginBottom: 2,
    color: '#34C759',
  },
  record: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8A8A9A',
  },
  footer: {
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    marginHorizontal: 16,
    marginTop: 24,
    borderWidth: 0,
  },
  footerText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8A8A9A',
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    fontStyle: 'italic',
  },
});