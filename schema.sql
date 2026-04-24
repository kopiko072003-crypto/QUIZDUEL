-- QuizDuel Supabase Database Schema
-- Run this SQL in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT NOT NULL,
  username TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Games table
CREATE TABLE IF NOT EXISTS games (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  host_id UUID REFERENCES users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'ongoing', 'finished')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Questions table (updated with year and difficulty)
CREATE TABLE IF NOT EXISTS questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question_text TEXT NOT NULL,
  choices JSONB NOT NULL,
  correct_answer INTEGER NOT NULL CHECK (correct_answer >= 0 AND correct_answer <= 3),
  category TEXT NOT NULL,
  year TEXT DEFAULT '1st' CHECK (year IN ('1st', '2nd', '3rd', '4th')),
  difficulty TEXT DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard'))
);

-- Scores table
CREATE TABLE IF NOT EXISTS scores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  game_id UUID REFERENCES games(id) ON DELETE CASCADE,
  score INTEGER NOT NULL DEFAULT 0
);

-- Enable Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE games;
ALTER PUBLICATION supabase_realtime ADD TABLE scores;
ALTER PUBLICATION supabase_realtime ADD TABLE questions;

-- Row Level Security
ALTER TABLE public.games ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;

-- Policies for games
CREATE POLICY "games_read_waiting_for_all" ON public.games
FOR SELECT TO authenticated
USING (status = 'waiting');

CREATE POLICY "games_read_if_participant" ON public.games
FOR SELECT TO authenticated
USING (
  host_id = auth.uid()
  OR EXISTS (
    SELECT 1 FROM public.scores s
    WHERE s.game_id = games.id AND s.user_id = auth.uid()
  )
);

CREATE POLICY "games_insert_authenticated" ON public.games
FOR INSERT TO authenticated
WITH CHECK (host_id = auth.uid());

CREATE POLICY "games_update_if_participant" ON public.games
FOR UPDATE TO authenticated
USING (
  host_id = auth.uid()
  OR EXISTS (
    SELECT 1 FROM public.scores s
    WHERE s.game_id = games.id AND s.user_id = auth.uid()
  )
);

-- Policies for scores
CREATE POLICY "scores_read_own" ON public.scores
FOR SELECT TO authenticated
USING (user_id = auth.uid());

CREATE POLICY "scores_read_game_participants" ON public.scores
FOR SELECT TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.games g
    WHERE g.id = scores.game_id
    AND (
      g.host_id = auth.uid()
      OR EXISTS (
        SELECT 1 FROM public.scores s2
        WHERE s2.game_id = g.id AND s2.user_id = auth.uid()
      )
    )
  )
);

CREATE POLICY "scores_insert_authenticated" ON public.scores
FOR INSERT TO authenticated
WITH CHECK (user_id = auth.uid());

CREATE POLICY "scores_update_own" ON public.scores
FOR UPDATE TO authenticated
USING (user_id = auth.uid());

-- Policies for questions (allow public read)
CREATE POLICY "questions_select_all" ON public.questions
FOR SELECT TO anon USING (true);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_games_status ON games(status);
CREATE INDEX IF NOT EXISTS idx_games_host ON games(host_id);
CREATE INDEX IF NOT EXISTS idx_scores_user ON scores(user_id);
CREATE INDEX IF NOT EXISTS idx_scores_game ON scores(game_id);
CREATE INDEX IF NOT EXISTS idx_questions_category ON questions(category);
CREATE INDEX IF NOT EXISTS idx_questions_year ON questions(year);
CREATE INDEX IF NOT EXISTS idx_questions_difficulty ON questions(difficulty);

-- Additional index for RLS performance
CREATE INDEX IF NOT EXISTS games_host_id_idx ON public.games (host_id);
CREATE INDEX IF NOT EXISTS scores_user_id_game_id_idx ON public.scores (user_id, game_id);

-- Game Rooms table (for real-time multiplayer)
CREATE TABLE IF NOT EXISTS game_rooms (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_code TEXT UNIQUE NOT NULL,
  host_id UUID REFERENCES users(id) ON DELETE CASCADE,
  host_name TEXT,
  status TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'playing', 'finished')),
  current_question INTEGER DEFAULT 0,
  max_questions INTEGER DEFAULT 10,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Room Players table
CREATE TABLE IF NOT EXISTS room_players (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_code TEXT REFERENCES game_rooms(room_code) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  player_name TEXT,
  score INTEGER DEFAULT 0,
  is_host BOOLEAN DEFAULT FALSE,
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(room_code, user_id)
);

-- Enable Realtime for rooms
ALTER PUBLICATION supabase_realtime ADD TABLE game_rooms;
ALTER PUBLICATION supabase_realtime ADD TABLE room_players;

-- Indexes for rooms
CREATE INDEX IF NOT EXISTS idx_game_rooms_code ON game_rooms(room_code);
CREATE INDEX IF NOT EXISTS idx_game_rooms_status ON game_rooms(status);
CREATE INDEX IF NOT EXISTS idx_room_players_code ON room_players(room_code);
CREATE INDEX IF NOT EXISTS idx_room_players_user ON room_players(user_id);