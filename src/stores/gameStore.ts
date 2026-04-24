// src/stores/gameStore.ts
// Zustand store for game state (FSM state, round counter, scores, etc.)

import { create } from 'zustand';
import { GameState } from '../engine/fsm';

interface GameStore {
  state: GameState;
  round: number;
  roomCode: string;
  player1Score: number;
  player2Score: number;
  player1Streak: number;
  player2Streak: number;
  player1LifelineUsed: boolean;
  player2LifelineUsed: boolean;
  lifelineActive: boolean;
  activeQuestionId: string | null;
  setState: (state: GameState) => void;
  setRound: (round: number) => void;
  setRoomCode: (code: string) => void;
  setPlayer1Score: (score: number) => void;
  setPlayer2Score: (score: number) => void;
  setPlayer1Streak: (streak: number) => void;
  setPlayer2Streak: (streak: number) => void;
  setPlayer1LifelineUsed: (used: boolean) => void;
  setPlayer2LifelineUsed: (used: boolean) => void;
  setLifelineActive: (active: boolean) => void;
  setActiveQuestionId: (id: string | null) => void;
  reset: () => void;
  resetGame: () => void;
}

export const useGameStore = create<GameStore>((set) => ({
  state: 'IDLE',
  round: 0,
  roomCode: '',
  player1Score: 0,
  player2Score: 0,
  player1Streak: 0,
  player2Streak: 0,
  player1LifelineUsed: false,
  player2LifelineUsed: false,
  lifelineActive: false,
  activeQuestionId: null,
  setState: (state) => set({ state }),
  setRound: (round) => set({ round }),
  setRoomCode: (code) => set({ roomCode: code }),
  setPlayer1Score: (score) => set({ player1Score: score }),
  setPlayer2Score: (score) => set({ player2Score: score }),
  setPlayer1Streak: (streak) => set({ player1Streak: streak }),
  setPlayer2Streak: (streak) => set({ player2Streak: streak }),
  setPlayer1LifelineUsed: (used) => set({ player1LifelineUsed: used }),
  setPlayer2LifelineUsed: (used) => set({ player2LifelineUsed: used }),
  setLifelineActive: (active) => set({ lifelineActive: active }),
  setActiveQuestionId: (id) => set({ activeQuestionId: id }),
  reset: () => set({
    state: 'IDLE',
    round: 0,
    player1Score: 0,
    player2Score: 0,
    player1Streak: 0,
    player2Streak: 0,
    player1LifelineUsed: false,
    player2LifelineUsed: false,
    lifelineActive: false,
    activeQuestionId: null,
  }),
  resetGame: () => set({
    state: 'IDLE',
    round: 0,
    player1Score: 0,
    player2Score: 0,
    player1Streak: 0,
    player2Streak: 0,
    player1LifelineUsed: false,
    player2LifelineUsed: false,
    lifelineActive: false,
    activeQuestionId: null,
  }),
}));
