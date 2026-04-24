// src/engine/fsm.ts
// Explicit FSM implementation for QuizDuel game states

export type GameState = 
  | 'IDLE' 
  | 'LOBBY' 
  | 'ROUND' 
  | 'RESULT' 
  | 'GAME_OVER';

export type GameEvent = 
  | { type: 'CREATE_MATCH' }
  | { type: 'START_MATCH' }
  | { type: 'ANSWER_SUBMITTED' }
  | { type: 'BOTH_ANSWERED' }
  | { type: 'TIMEOUT' }
  | { type: 'USE_LIFELINE' }
  | { type: 'NEXT_ROUND' }
  | { type: 'MATCH_COMPLETE' }
  | { type: 'REMATCH' };

// Export event types as constants for easier importing
export const CREATE_MATCH = { type: 'CREATE_MATCH' } as const;
export const START_MATCH = { type: 'START_MATCH' } as const;
export const ANSWER_SUBMITTED = { type: 'ANSWER_SUBMITTED' } as const;
export const BOTH_ANSWERED = { type: 'BOTH_ANSWERED' } as const;
export const TIMEOUT = { type: 'TIMEOUT' } as const;
export const USE_LIFELINE = { type: 'USE_LIFELINE' } as const;
export const NEXT_ROUND = { type: 'NEXT_ROUND' } as const;
export const MATCH_COMPLETE = { type: 'MATCH_COMPLETE' } as const;
export const REMATCH = { type: 'REMATCH' } as const;

/**
 * Pure transition table implementation
 * Takes (currentState, event) and returns nextState or throws on invalid transitions
 * 
 * State transitions:
 * IDLE -> LOBBY (on CREATE_MATCH)
 * LOBBY -> ROUND (on START_MATCH)
 * ROUND -> RESULT (on BOTH_ANSWERED or TIMEOUT)
 * ROUND -> ROUND (on USE_LIFELINE - self transition)
 * RESULT -> ROUND (on NEXT_ROUND)
 * RESULT -> GAME_OVER (on MATCH_COMPLETE)
 * GAME_OVER -> LOBBY (on REMATCH)
 * GAME_OVER -> IDLE (on CREATE_MATCH - reset)
 */
export function transition(currentState: GameState, event: GameEvent): GameState {
  switch (currentState) {
    case 'IDLE':
      if (event.type === 'CREATE_MATCH') return 'LOBBY';
      break;
      
    case 'LOBBY':
      if (event.type === 'START_MATCH') return 'ROUND';
      break;
      
    case 'ROUND':
      if (event.type === 'BOTH_ANSWERED' || event.type === 'TIMEOUT') return 'RESULT';
      if (event.type === 'USE_LIFELINE') return 'ROUND'; // Self transition
      break;
      
    case 'RESULT':
      if (event.type === 'NEXT_ROUND') return 'ROUND';
      if (event.type === 'MATCH_COMPLETE') return 'GAME_OVER';
      break;
      
    case 'GAME_OVER':
      if (event.type === 'REMATCH') return 'LOBBY';
      if (event.type === 'CREATE_MATCH') return 'LOBBY'; // Allow creating new match
      break;
  }
  
  throw new Error(`Invalid transition from state '${currentState}' with event '${event.type}'`);
}

/**
 * Validate if a transition is valid without throwing
 */
export function validateTransition(currentState: GameState, event: GameEvent): boolean {
  try {
    transition(currentState, event);
    return true;
  } catch (error) {
    return false;
  }
}

/**
 * Get available events for a given state
 */
export function getAvailableEvents(currentState: GameState): GameEvent['type'][] {
  switch (currentState) {
    case 'IDLE':
      return ['CREATE_MATCH'];
      
    case 'LOBBY':
      return ['START_MATCH'];
      
    case 'ROUND':
      return ['BOTH_ANSWERED', 'TIMEOUT', 'USE_LIFELINE'];
      
    case 'RESULT':
      return ['NEXT_ROUND', 'MATCH_COMPLETE'];
      
    case 'GAME_OVER':
      return ['REMATCH', 'CREATE_MATCH'];
      
    default:
      return [];
  }
}