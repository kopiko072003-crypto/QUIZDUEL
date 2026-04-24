// src/engine/scoring.ts
// Scoring logic for QuizDuel

import { Question } from '../utils/questionBank';

/**
 * Calculate points for a correct answer
 * Base: 100 pts
 * Time bonus: Math.floor((timeLeft / totalTime) * 50) added for speed
 * Streak bonus: 25 pts per consecutive correct answer (streak resets on wrong or timeout)
 * Wrong answer or timeout: 0 pts
 * Lifeline halves the total calculated points
 * 
 * @param isCorrect - Whether the answer was correct
 * @param timeLeft - Time remaining when answer was submitted (in seconds)
 * @param totalTime - Total time allotted for the question (in seconds)
 * @param streak - Current streak of consecutive correct answers
 * @param lifelineUsed - Whether lifeline was used for this question
 * @returns Points earned for this question
 */
export function calculatePoints(
  isCorrect: boolean,
  timeLeft: number,
  totalTime: number,
  streak: number,
  lifelineUsed: boolean
): number {
  if (!isCorrect) return 0;

  let points = 100;
  const timeBonus = Math.floor((timeLeft / totalTime) * 50);
  points += timeBonus;
  const streakBonus = streak * 25;
  points += streakBonus;

  if (lifelineUsed) {
    points = Math.floor(points / 2);
  }

  return points;
}

/**
 * Pick exactly two wrong answer indexes to disable when a lifeline is used.
 * This is a pure score-engine helper for the live defense lifeline.
 *
 * @param question - Question object containing correctIndex and options
 * @returns Array with exactly two disabled option indexes
 */
export function getLifelineEliminationIndexes(question: Question): number[] {
  const wrongIndexes = question.options
    .map((_, index) => index)
    .filter((index) => index !== question.correctIndex);

  const eliminated: number[] = [];
  while (eliminated.length < 2 && wrongIndexes.length > 0) {
    const candidate = wrongIndexes[Math.floor(Math.random() * wrongIndexes.length)];
    if (!eliminated.includes(candidate)) {
      eliminated.push(candidate);
    }
  }

  return eliminated;
}

/**
 * Calculate updated streak based on answer correctness
 *
 * @param currentStreak - Current streak before this answer
 * @param isCorrect - Whether the current answer was correct
 * @returns Updated streak value
 */
export function updateStreak(currentStreak: number, isCorrect: boolean): number {
  return isCorrect ? currentStreak + 1 : 0;
}
