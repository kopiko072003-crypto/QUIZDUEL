import { calculatePoints } from '../src/engine/scoring';

describe('Scoring logic', () => {
  it('calculates base points for a correct answer', () => {
    expect(calculatePoints(true, 10, 20, 0, false)).toBe(125);
  });

  it('applies lifeline halving correctly', () => {
    expect(calculatePoints(true, 10, 20, 2, true)).toBe(Math.floor((100 + 25 + 50) / 2));
  });

  it('returns 0 points for incorrect answers', () => {
    expect(calculatePoints(false, 15, 20, 2, false)).toBe(0);
  });

  it('adds streak bonus for consecutive correct answers', () => {
    expect(calculatePoints(true, 5, 20, 3, false)).toBe(100 + Math.floor((5 / 20) * 50) + 75);
  });
});
