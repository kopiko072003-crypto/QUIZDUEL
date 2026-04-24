import { supabase } from '../lib/supabase';

export interface Score {
  id: string;
  user_id: string;
  game_id: string;
  score: number;
}

export interface CreateScoreParams {
  userId: string;
  gameId: string;
  score: number;
}

export interface LeaderboardEntry {
  user_id: string;
  total_score: number;
  games_played: number;
  rank: number;
  username?: string;
}

export const scoreService = {
  async createScore(params: CreateScoreParams): Promise<{ score: Score | null; error: Error | null }> {
    const { data, error } = await supabase
      .from('scores')
      .insert({
        user_id: params.userId,
        game_id: params.gameId,
        score: params.score,
      })
      .select()
      .single();

    if (error) return { score: null, error: error as Error };
    return { score: data as Score, error: null };
  },

  async updateScore(scoreId: string, newScore: number): Promise<{ score: Score | null; error: Error | null }> {
    const { data, error } = await supabase
      .from('scores')
      .update({ score: newScore })
      .eq('id', scoreId)
      .select()
      .single();

    if (error) return { score: null, error: error as Error };
    return { score: data as Score, error: null };
  },

  async getUserScores(userId: string): Promise<{ scores: Score[]; error: Error | null }> {
    const { data, error } = await supabase
      .from('scores')
      .select()
      .eq('user_id', userId)
      .order('score', { ascending: false });

    if (error) return { scores: [], error: error as Error };
    return { scores: data as Score[], error: null };
  },

  async getGameScores(gameId: string): Promise<{ scores: Score[]; error: Error | null }> {
    const { data, error } = await supabase
      .from('scores')
      .select()
      .eq('game_id', gameId);

    if (error) return { scores: [], error: error as Error };
    return { scores: data as Score[], error: null };
  },

  async getLeaderboard(limit: number = 10): Promise<{ leaderboard: LeaderboardEntry[]; error: Error | null }> {
    const { data, error } = await supabase
      .rpc('get_leaderboard', { limit_num: limit });
    
    if (error) {
      return { leaderboard: await this.getLeaderboardFallback(limit), error: null };
    }

    return { leaderboard: data as LeaderboardEntry[], error: null };
  },

  async getLeaderboardFallback(limit: number = 10): Promise<LeaderboardEntry[]> {
    const { data: scores, error } = await supabase
      .from('scores')
      .select('user_id, score')
      .order('score', { ascending: false })
      .limit(limit * 10);

    if (error) return [];

    const grouped = scores?.reduce((acc: Record<string, { total: number; games: number }>, score) => {
      if (!acc[score.user_id]) {
        acc[score.user_id] = { total: 0, games: 0 };
      }
      acc[score.user_id].total += score.score;
      acc[score.user_id].games += 1;
      return acc;
    }, {});

    const leaderboard = Object.entries(grouped || {})
      .sort((a, b) => b[1].total - a[1].total)
      .slice(0, limit)
      .map(([userId, stats], index) => ({
        user_id: userId,
        total_score: stats.total,
        games_played: stats.games,
        rank: index + 1,
      }));

    return leaderboard;
  },

  async getUserRank(userId: string): Promise<{ rank: number | null; error: Error | null }> {
    const { leaderboard, error } = await this.getLeaderboard(1000);
    
    if (error) return { rank: null, error: error as Error };

    const userEntry = leaderboard.find(e => e.user_id === userId);
    return { rank: userEntry?.rank || null, error: null };
  },

  subscribeToScores(gameId: string, callback: (payload: any) => void) {
    return supabase
      .channel(`scores:${gameId}`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'scores',
        filter: `game_id=eq.${gameId}`,
      }, callback)
      .subscribe();
  },
};