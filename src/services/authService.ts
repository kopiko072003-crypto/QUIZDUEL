import { supabase } from '../lib/supabase';
import type { User } from '@supabase/supabase-js';

interface AuthResponse {
  user: User | null;
  session: any;
  error: Error | null;
}

interface SignUpParams {
  email: string;
  password: string;
}

interface SignInParams {
  email: string;
  password: string;
}

export const authService = {
  async signUp({ email, password }: SignUpParams): Promise<AuthResponse> {
    const { data, error } = await supabase.auth.signUp({ email, password });
    return {
      user: data.user,
      session: data.session,
      error: error as Error,
    };
  },

  async signIn({ email, password }: SignInParams): Promise<AuthResponse> {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return {
      user: data.user,
      session: data.session,
      error: error as Error,
    };
  },

  async signOut(): Promise<{ error: Error | null }> {
    const { error } = await supabase.auth.signOut();
    return { error: error as Error };
  },

  async getCurrentUser(): Promise<{ user: User | null; error: Error | null }> {
    const { data, error } = await supabase.auth.getUser();
    return { user: data.user, error: error as Error };
  },

  async getSession(): Promise<{ session: any; error: Error | null }> {
    const { data, error } = await supabase.auth.getSession();
    return { session: data.session, error: error as Error };
  },

  onAuthStateChange(callback: (event: string, session: any) => void) {
    return supabase.auth.onAuthStateChange(callback);
  },

  async resetPassword(email: string): Promise<{ error: Error | null }> {
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    return { error: error as Error };
  },

  async updatePassword(newPassword: string): Promise<{ error: Error | null }> {
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    return { error: error as Error };
  },

  async updateProfile(updates: { username?: string }): Promise<{ user: User | null; error: Error | null }> {
    // Username updates handled via user service, not auth
    return { user: null, error: null };
  },
};