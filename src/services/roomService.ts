import { supabase } from '../lib/supabase';

export interface GameRoom {
  id: string;
  room_code: string;
  host_id: string;
  host_name: string;
  status: 'waiting' | 'playing' | 'finished';
  current_question: number;
  max_questions: number;
  created_at: string;
}

export interface RoomPlayer {
  id: string;
  room_code: string;
  user_id: string;
  player_name: string;
  score: number;
  is_host: boolean;
  joined_at: string;
}

function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export const roomService = {
  async createRoom(userId: string, hostName: string): Promise<{ room: GameRoom | null; error: Error | null }> {
    const roomCode = generateRoomCode();
    
    const { data, error } = await supabase
      .from('game_rooms')
      .insert({
        room_code: roomCode,
        host_id: userId,
        host_name: hostName,
        status: 'waiting',
        current_question: 0,
      })
      .select()
      .single();

    if (error) return { room: null, error: error as Error };

    await supabase
      .from('room_players')
      .insert({
        room_code: roomCode,
        user_id: userId,
        player_name: hostName,
        score: 0,
        is_host: true,
      });

    return { room: data as GameRoom, error: null };
  },

  async joinRoom(roomCode: string, userId: string, playerName: string): Promise<{ room: GameRoom | null; error: Error | null }> {
    const { data: room, error: fetchError } = await supabase
      .from('game_rooms')
      .select()
      .eq('room_code', roomCode.toUpperCase())
      .single();

    if (fetchError || !room) {
      return { room: null, error: new Error('Room not found') as Error };
    }

    if (room.status !== 'waiting') {
      return { room: null, error: new Error('Game already started') as Error };
    }

    const { error: joinError } = await supabase
      .from('room_players')
      .insert({
        room_code: roomCode.toUpperCase(),
        user_id: userId,
        player_name: playerName,
        score: 0,
        is_host: false,
      });

    if (joinError) return { room: null, error: joinError as Error };

    const { error: updateError } = await supabase
      .from('game_rooms')
      .update({ status: 'playing' })
      .eq('room_code', roomCode.toUpperCase());

    if (updateError) return { room: null, error: updateError as Error };

    return { room: room as GameRoom, error: null };
  },

  async getRoom(roomCode: string): Promise<{ room: GameRoom | null; error: Error | null }> {
    const { data, error } = await supabase
      .from('game_rooms')
      .select()
      .eq('room_code', roomCode.toUpperCase())
      .single();

    if (error) return { room: null, error: error as Error };
    return { room: data as GameRoom, error: null };
  },

  async getRoomPlayers(roomCode: string): Promise<{ players: RoomPlayer[]; error: Error | null }> {
    const { data, error } = await supabase
      .from('room_players')
      .select()
      .eq('room_code', roomCode.toUpperCase());

    if (error) return { players: [], error: error as Error };
    return { players: data as RoomPlayer[], error: null };
  },

  async updateRoomStatus(roomCode: string, status: string, currentQuestion?: number): Promise<{ error: Error | null }> {
    const updates: any = { status };
    if (currentQuestion !== undefined) {
      updates.current_question = currentQuestion;
    }

    const { error } = await supabase
      .from('game_rooms')
      .update(updates)
      .eq('room_code', roomCode.toUpperCase());

    return { error: error as Error };
  },

  async updatePlayerScore(roomCode: string, userId: string, score: number): Promise<{ error: Error | null }> {
    const { error } = await supabase
      .from('room_players')
      .update({ score })
      .eq('room_code', roomCode.toUpperCase())
      .eq('user_id', userId);

    return { error: error as Error };
  },

  async leaveRoom(roomCode: string, userId: string): Promise<{ error: Error | null }> {
    const { error } = await supabase
      .from('room_players')
      .delete()
      .eq('room_code', roomCode.toUpperCase())
      .eq('user_id', userId);

    return { error: error as Error };
  },

  async deleteRoom(roomCode: string): Promise<{ error: Error | null }> {
    await supabase
      .from('room_players')
      .delete()
      .eq('room_code', roomCode.toUpperCase());

    const { error } = await supabase
      .from('game_rooms')
      .delete()
      .eq('room_code', roomCode.toUpperCase());

    return { error: error as Error };
  },

  subscribeToRoom(roomCode: string, callback: (payload: any) => void) {
    return supabase
      .channel(`room:${roomCode}`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'game_rooms',
        filter: `room_code=eq.${roomCode.toUpperCase()}`,
      }, callback)
      .subscribe();
  },

  subscribeToPlayers(roomCode: string, callback: (payload: any) => void) {
    return supabase
      .channel(`players:${roomCode}`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'room_players',
        filter: `room_code=eq.${roomCode.toUpperCase()}`,
      }, callback)
      .subscribe();
  },
};