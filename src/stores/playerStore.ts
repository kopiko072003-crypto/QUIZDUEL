// src/stores/playerStore.ts
// Zustand store for player profile, ELO rating, and match history

import { create } from 'zustand';

interface Match {
  id: string;
  opponent: string;
  result: 'win' | 'loss' | 'draw';
  eloChange: number;
  score: number;
  opponentScore: number;
  date: string;
  questionsAnswered: number;
  correctAnswers: number;
  timeBonus: number;
  streakBonus: number;
  lifelineUsed: boolean;
}

interface PlayerStore {
  // Current user profile
  username: string;
  elo: number;
  // Statistics
  totalMatches: number;
  totalWins: number;
  totalLosses: number;
  totalDraws: number;
  bestStreak: number;
  currentStreak: number;
  totalScore: number;
  totalCorrectAnswers: number;
  totalQuestionsAnswered: number;
  totalTimeBonus: number;
  totalStreakBonus: number;
  lifelinesUsed: number;
  // Match history array
  matchHistory: Match[];
  // Setters
  setUsername: (username: string) => void;
  setElo: (elo: number) => void;
  addToMatchHistory: (match: Match) => void;
  updateStats: (match: Match) => void;
  // Reset player data (for testing or logout)
  resetPlayerStats: () => void;
}

// We'll use a simple Zustand store without middleware for now
export const usePlayerStore = create<PlayerStore>((set, get) => ({
  // Initial state
  username: '',
  elo: 1200, // Starting ELO rating
  totalMatches: 0,
  totalWins: 0,
  totalLosses: 0,
  totalDraws: 0,
  bestStreak: 0,
  currentStreak: 0,
  totalScore: 0,
  totalCorrectAnswers: 0,
  totalQuestionsAnswered: 0,
  totalTimeBonus: 0,
  totalStreakBonus: 0,
  lifelinesUsed: 0,
  matchHistory: [],
  // Setters
  setUsername: (username) => set({ username }),
  setElo: (elo) => set({ elo }),
  addToMatchHistory: (match) => set((state) => ({
    matchHistory: [...state.matchHistory, match]
  })),
  updateStats: (match) => set((state) => {
    const isWin = match.result === 'win';
    const isLoss = match.result === 'loss';
    const isDraw = match.result === 'draw';

    const newStreak = isWin ? state.currentStreak + 1 : 0;
    const newBestStreak = Math.max(state.bestStreak, newStreak);

    return {
      totalMatches: state.totalMatches + 1,
      totalWins: state.totalWins + (isWin ? 1 : 0),
      totalLosses: state.totalLosses + (isLoss ? 1 : 0),
      totalDraws: state.totalDraws + (isDraw ? 1 : 0),
      currentStreak: newStreak,
      bestStreak: newBestStreak,
      totalScore: state.totalScore + match.score,
      totalCorrectAnswers: state.totalCorrectAnswers + match.correctAnswers,
      totalQuestionsAnswered: state.totalQuestionsAnswered + match.questionsAnswered,
      totalTimeBonus: state.totalTimeBonus + match.timeBonus,
      totalStreakBonus: state.totalStreakBonus + match.streakBonus,
      lifelinesUsed: state.lifelinesUsed + (match.lifelineUsed ? 1 : 0),
    };
  }),
  // Reset to initial state
  resetPlayerStats: () => set({
    username: '',
    elo: 1200,
    totalMatches: 0,
    totalWins: 0,
    totalLosses: 0,
    totalDraws: 0,
    bestStreak: 0,
    currentStreak: 0,
    totalScore: 0,
    totalCorrectAnswers: 0,
    totalQuestionsAnswered: 0,
    totalTimeBonus: 0,
    totalStreakBonus: 0,
    lifelinesUsed: 0,
    matchHistory: []
  })
}));