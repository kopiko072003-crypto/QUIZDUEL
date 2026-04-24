import { supabase } from '../lib/supabase';

export interface UserProfile {
  id: string;
  email: string;
  username: string;
  created_at: string;
}

export const userService = {
  async getUser(userId: string): Promise<{ user: UserProfile | null; error: Error | null }> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) return { user: null, error: error as Error };
    return { user: data as UserProfile, error: null };
  },

  async createUser(userId: string, email: string, username: string): Promise<{ user: UserProfile | null; error: Error | null }> {
    const { data, error } = await supabase
      .from('users')
      .insert({
        id: userId,
        email,
        username,
      })
      .select()
      .single();

    if (error) return { user: null, error: error as Error };
    return { user: data as UserProfile, error: null };
  },

  async updateUsername(userId: string, username: string): Promise<{ user: UserProfile | null; error: Error | null }> {
    const { data, error } = await supabase
      .from('users')
      .update({ username })
      .eq('id', userId)
      .select()
      .single();

    if (error) return { user: null, error: error as Error };
    return { user: data as UserProfile, error: null };
  },

  async getUsers(): Promise<{ users: UserProfile[]; error: Error | null }> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return { users: [], error: error as Error };
    return { users: data as UserProfile[], error: null };
  },

  async searchUsers(query: string): Promise<{ users: UserProfile[]; error: Error | null }> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .ilike('username', `%${query}%`)
      .limit(20);

    if (error) return { users: [], error: error as Error };
    return { users: data as UserProfile[], error: null };
  },
};