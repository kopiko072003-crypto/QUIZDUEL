import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://baztpwjglsogjlwsgldj.supabase.co';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_0kqemWm4O3PpL9rnRI-LRg_BPN-i11B';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          username: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          username: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          username?: string;
          created_at?: string;
        };
      };
      games: {
        Row: {
          id: string;
          host_id: string;
          status: 'waiting' | 'ongoing' | 'finished';
          created_at: string;
        };
        Insert: {
          id?: string;
          host_id: string;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          host_id?: string;
          status?: string;
          created_at?: string;
        };
      };
      questions: {
        Row: {
          id: string;
          question_text: string;
          choices: string[];
          correct_answer: number;
          category: string;
        };
        Insert: {
          id?: string;
          question_text: string;
          choices: string[];
          correct_answer: number;
          category: string;
        };
        Update: {
          id?: string;
          question_text?: string;
          choices?: string[];
          correct_answer?: number;
          category?: string;
        };
      };
      scores: {
        Row: {
          id: string;
          user_id: string;
          game_id: string;
          score: number;
        };
        Insert: {
          id?: string;
          user_id: string;
          game_id: string;
          score: number;
        };
        Update: {
          id?: string;
          user_id?: string;
          game_id?: string;
          score?: number;
        };
      };
    };
  };
};