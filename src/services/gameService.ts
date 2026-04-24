import { supabase } from '../lib/supabase';

export interface Game {
  id: string;
  host_id: string;
  status: 'waiting' | 'ongoing' | 'finished';
  opponent_id: string | null;
  created_at: string;
}

export interface CreateGameParams {
  hostId: string;
}

export const gameService = {
  async createGame({ hostId }: CreateGameParams): Promise<{ game: Game | null; error: Error | null }> {
    const { data, error } = await supabase
      .from('games')
      .insert({
        host_id: hostId,
        status: 'waiting',
      })
      .select()
      .single();
    
    if (error) return { game: null, error: error as Error };
    return { game: data as Game, error: null };
  },

  async joinGame(gameId: string, userId: string): Promise<{ game: Game | null; error: Error | null }> {
    const { data: game, error: fetchError } = await supabase
      .from('games')
      .select()
      .eq('id', gameId)
      .single();

    if (fetchError || !game) {
      return { game: null, error: fetchError as Error };
    }

    if (game.status !== 'waiting') {
      return { game: null, error: new Error('Game is not waiting for players') as Error };
    }

    const { data, error } = await supabase
      .from('games')
      .update({
        opponent_id: userId,
        status: 'ongoing',
      })
      .eq('id', gameId)
      .select()
      .single();

    if (error) return { game: null, error: error as Error };
    return { game: data as Game, error: null };
  },

  async getGame(gameId: string): Promise<{ game: Game | null; error: Error | null }> {
    const { data, error } = await supabase
      .from('games')
      .select()
      .eq('id', gameId)
      .single();

    if (error) return { game: null, error: error as Error };
    return { game: data as Game, error: null };
  },

  async getWaitingGames(): Promise<{ games: Game[]; error: Error | null }> {
    const { data, error } = await supabase
      .from('games')
      .select()
      .eq('status', 'waiting')
      .order('created_at', { ascending: false })
      .limit(20);

    if (error) return { games: [], error: error as Error };
    return { games: data as Game[], error: null };
  },

  async finishGame(gameId: string): Promise<{ game: Game | null; error: Error | null }> {
    const { data, error } = await supabase
      .from('games')
      .update({ status: 'finished' })
      .eq('id', gameId)
      .select()
      .single();

    if (error) return { game: null, error: error as Error };
    return { game: data as Game, error: null };
  },

  async deleteGame(gameId: string): Promise<{ error: Error | null }> {
    const { error } = await supabase
      .from('games')
      .delete()
      .eq('id', gameId);

    return { error: error as Error };
  },

  subscribeToGame(gameId: string, callback: (payload: any) => void) {
    return supabase
      .channel(`game:${gameId}`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'games',
        filter: `id=eq.${gameId}`,
      }, callback)
      .subscribe();
  },

  subscribeToWaitingGames(callback: (payload: any) => void) {
    return supabase
      .channel('waiting-games')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'games',
        filter: 'status=eq.waiting',
      }, callback)
      .subscribe();
  },
};