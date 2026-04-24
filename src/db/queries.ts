import { Platform } from 'react-native';

const isWeb = Platform.OS === 'web';

type SQLiteDatabase = {
  execAsync: (sql: string) => Promise<void>;
  runAsync: (sql: string, args?: any[]) => Promise<void>;
  getAllAsync: <T = any>(sql: string, args?: any[]) => Promise<T[]>;
  getFirstAsync: <T = any>(sql: string, args?: any[]) => Promise<T | null>;
};

let db: SQLiteDatabase | null = null;

async function getDatabase(): Promise<SQLiteDatabase | null> {
  if (isWeb) return null;
  if (db) return db;
  try {
    const SQLite = require('expo-sqlite');
    db = await SQLite.openDatabaseAsync('quizduel.db');
    return db;
  } catch (e) {
    console.warn('SQLite require error:', e);
    return null;
  }
}

export async function initDatabase() {
  const database = await getDatabase();
  if (!database) return;
  
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS players (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      elo INTEGER DEFAULT 1000,
      wins INTEGER DEFAULT 0,
      losses INTEGER DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS matches (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      player1_id INTEGER,
      player2_id INTEGER,
      winner_id INTEGER,
      p1_score INTEGER,
      p2_score INTEGER,
      rounds INTEGER,
      played_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS rounds (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      match_id INTEGER,
      question_id TEXT,
      p1_correct INTEGER,
      p2_correct INTEGER,
      lifeline_used INTEGER DEFAULT 0
    );
  `);
}

export async function saveMatch(matchData: {
  player1Id: number;
  player2Id: number;
  winnerId: number;
  p1Score: number;
  p2Score: number;
  rounds: number;
}) {
  const database = await getDatabase();
  if (!database) return;
  
  await database.runAsync(
    'INSERT INTO matches (player1_id, player2_id, winner_id, p1_score, p2_score, rounds) VALUES (?, ?, ?, ?, ?, ?)',
    [matchData.player1Id, matchData.player2Id, matchData.winnerId, matchData.p1Score, matchData.p2Score, matchData.rounds]
  );
}

export async function updatePlayerELO(playerId: number, newElo: number, won: boolean) {
  const database = await getDatabase();
  if (!database) return;
  
  await database.runAsync('UPDATE players SET elo = ?, wins = wins + ? WHERE id = ?', [newElo, won ? 1 : 0, playerId]);
}

export async function getLeaderboard() {
  const database = await getDatabase();
  if (!database) return [];
  
  const result = await database.getAllAsync('SELECT * FROM players ORDER BY elo DESC');
  return result;
}

export async function getMatchHistory(playerId: number) {
  const database = await getDatabase();
  if (!database) return [];
  
  const result = await database.getAllAsync(
    'SELECT * FROM matches WHERE player1_id = ? OR player2_id = ? ORDER BY played_at DESC LIMIT 10',
    [playerId, playerId]
  );
  return result;
}

export async function getPlayerById(id: number) {
  const database = await getDatabase();
  if (!database) return null;
  
  const result = await database.getFirstAsync('SELECT * FROM players WHERE id = ?', [id]);
  return result;
}