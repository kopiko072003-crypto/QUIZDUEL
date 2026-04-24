import { create } from 'zustand';
import { authService } from '../services/authService';
import type { User } from '@supabase/supabase-js';

interface AuthState {
  user: User | null;
  loading: boolean;
  initialized: boolean;
  setUser: (user: User | null) => void;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<{ error: Error | null }>;
  initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  loading: false,
  initialized: false,

  setUser: (user) => set({ user }),

  signIn: async (email, password) => {
    set({ loading: true });
    const { user, error } = await authService.signIn({ email, password });
    set({ user, loading: false });
    return { error };
  },

  signUp: async (email, password) => {
    set({ loading: true });
    const { user, error } = await authService.signUp({ email, password });
    set({ user, loading: false });
    return { error };
  },

  signOut: async () => {
    set({ loading: true });
    const { error } = await authService.signOut();
    set({ user: null, loading: false });
    return { error };
  },

  initialize: async () => {
    const { user, error } = await authService.getCurrentUser();
    set({ user: user, initialized: true });
    
    if (!error && user) {
      set({ user });
    }
  },
}));