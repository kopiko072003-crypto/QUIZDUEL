import { calculatePoints } from '../src/engine/scoring';

describe('Scoring Engine', () => {
  it('correct answer no lifeline returns base plus bonuses', () => {
    const result = calculatePoints(true, 20, 30, 2, false);
    expect(result).toBeGreaterThan(100);
  });

  it('lifeline halves total points', () => {
    const normal = calculatePoints(true, 20, 30, 2, false);
    const withLifeline = calculatePoints(true, 20, 30, 2, true);
    expect(withLifeline).toBe(Math.floor(normal / 2));
  });

  it('wrong answer returns zero', () => {
    const result = calculatePoints(false, 20, 30, 2, false);
    expect(result).toBe(0);
  });

  it('streak adds 25 per streak', () => {
    const streak0 = calculatePoints(true, 30, 30, 0, false);
    const streak3 = calculatePoints(true, 30, 30, 3, false);
    expect(streak3 - streak0).toBe(75);
  });
});
