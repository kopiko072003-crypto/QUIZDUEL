// src/engine/elo.ts
// ELO Rating implementation for QuizDuel

/**
 * Calculate expected score for player A against player B
 * Formula: 1 / (1 + 10^((ratingB - ratingA) / 400))
 * 
 * @param ratingA - Rating of player A
 * @param ratingB - Rating of player B
 * @returns Expected score for player A (0-1)
 */
export function expectedScore(ratingA: number, ratingB: number): number {
  return 1 / (1 + Math.pow(10, (ratingB - ratingA) / 400));
}

/**
 * Calculate new rating after a game
 * Formula: newRating = rating + K * (actual - expected)
 * Where K = 32 (standard value for chess, suitable for our game)
 * 
 * @param rating - Current player rating
 * @param expected - Expected score (0-1)
 * @param actual - Actual score (0 for loss, 0.5 for draw, 1 for win)
 * @returns New rating
 */
export function newRating(rating: number, expected: number, actual: number): number {
  const K = 32;
  return rating + K * (actual - expected);
}

/**
 * Calculate ELO rating changes for both players after a match
 * Returns both new ratings
 * 
 * @param winnerRating - Rating of the winning player
 * @param loserRating - Rating of the losing player
 * @returns Object containing new ratings for both players
 */
export function computeELODelta(winnerRating: number, loserRating: number): { winnerNewRating: number; loserNewRating: number } {
  const expectedWinner = expectedScore(winnerRating, loserRating);
  const expectedLoser = expectedScore(loserRating, winnerRating);
  
  // Winner gets actual score of 1, loser gets actual score of 0
  const winnerNewRating = newRating(winnerRating, expectedWinner, 1);
  const loserNewRating = newRating(loserRating, expectedLoser, 0);
  
  return { winnerNewRating, loserNewRating };
}

/**
 * Handle draw scenario (both players get 0.5 actual score)
 * 
 * @param ratingA - Rating of player A
 * @param ratingB - Rating of player B
 * @returns Object containing new ratings for both players after draw
 */
export function computeDrawDelta(ratingA: number, ratingB: number): { ratingAnew: number; ratingBnew: number } {
  const expectedA = expectedScore(ratingA, ratingB);
  const expectedB = expectedScore(ratingB, ratingA);
  
  const newRatingA = newRating(ratingA, expectedA, 0.5);
  const newRatingB = newRating(ratingB, expectedB, 0.5);
  
  return { ratingAnew: newRatingA, ratingBnew: newRatingB };
}