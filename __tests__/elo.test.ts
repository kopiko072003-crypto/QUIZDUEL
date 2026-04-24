import { expectedScore, newRating, computeELODelta } from '../src/engine/elo';

describe('ELO rating', () => {
  it('calculates 0.5 expected score for equal ratings', () => {
    expect(expectedScore(1500, 1500)).toBeCloseTo(0.5, 5);
  });

  it('winner gains rating and loser loses rating', () => {
    const { winnerNewRating, loserNewRating } = computeELODelta(1500, 1400);
    expect(winnerNewRating).toBeGreaterThan(1500);
    expect(loserNewRating).toBeLessThan(1400);
  });

  it('newRating uses actual and expected score correctly', () => {
    const expected = expectedScore(1600, 1500);
    const actual = 1;
    const updated = newRating(1600, expected, actual);
    expect(updated).toBeGreaterThan(1600);
  });
});
