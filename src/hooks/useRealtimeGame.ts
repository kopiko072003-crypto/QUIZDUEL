import { useEffect, useState, useRef, useCallback } from 'react';
import { roomService, type GameRoom, type RoomPlayer } from '../services/roomService';
import { supabase } from '../lib/supabase';

interface UseRealtimeGameOptions {
  roomCode: string;
  userId: string;
}

interface UseRealtimeGameReturn {
  room: GameRoom | null;
  players: RoomPlayer[];
  loading: boolean;
  error: Error | null;
  updateScore: (score: number) => Promise<void>;
  nextQuestion: () => Promise<void>;
  leaveRoom: () => Promise<void>;
}

export function useRealtimeGame({ roomCode, userId }: UseRealtimeGameOptions): UseRealtimeGameReturn {
  const [room, setRoom] = useState<GameRoom | null>(null);
  const [players, setPlayers] = useState<RoomPlayer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const channelRef = useRef<any>(null);

  const fetchRoom = useCallback(async () => {
    const { room: roomData, error: roomError } = await roomService.getRoom(roomCode);
    if (roomError) {
      setError(roomError);
      setLoading(false);
      return;
    }
    setRoom(roomData);

    const { players: playersData, error: playersError } = await roomService.getRoomPlayers(roomCode);
    if (!playersError) {
      setPlayers(playersData);
    }

    setLoading(false);
  }, [roomCode]);

  useEffect(() => {
    if (!roomCode) return;

    fetchRoom();

    const roomChannel = supabase
      .channel(`game:${roomCode}`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'game_rooms',
        filter: `room_code=eq.${roomCode}`,
      }, (payload) => {
        if (payload.eventType === 'UPDATE') {
          setRoom(payload.new as GameRoom);
        }
      })
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'room_players',
        filter: `room_code=eq.${roomCode}`,
      }, (payload) => {
        fetchRoom();
      })
      .subscribe();

    channelRef.current = roomChannel;

    return () => {
      supabase.removeChannel(roomChannel);
    };
  }, [roomCode, fetchRoom]);

  const updateScore = useCallback(async (score: number) => {
    await roomService.updatePlayerScore(roomCode, userId, score);
  }, [roomCode, userId]);

  const nextQuestion = useCallback(async () => {
    if (!room) return;
    await roomService.updateRoomStatus(roomCode, 'playing', room.current_question + 1);
  }, [roomCode, room]);

  const leaveRoom = useCallback(async () => {
    await roomService.leaveRoom(roomCode, userId);
  }, [roomCode, userId]);

  return {
    room,
    players,
    loading,
    error,
    updateScore,
    nextQuestion,
    leaveRoom,
  };
}