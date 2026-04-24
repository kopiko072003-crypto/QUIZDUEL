import { transition } from '../src/engine/fsm';
import { computeELODelta } from '../src/engine/elo';

describe('Integration', () => {
  it('full FSM flow completes without error', () => {
    expect(() => {
      let state = transition('IDLE', { type: 'CREATE_MATCH' });
      state = transition(state, { type: 'START_MATCH' });
      state = transition(state, { type: 'BOTH_ANSWERED' });
      state = transition(state, { type: 'NEXT_ROUND' });
      state = transition(state, { type: 'BOTH_ANSWERED' });
      state = transition(state, { type: 'MATCH_COMPLETE' });
      expect(state).toBe('GAME_OVER');
    }).not.toThrow();
  });

  it('ELO winner gains and loser loses', () => {
    const { winnerNewRating: newWinner, loserNewRating: newLoser } = computeELODelta(1000, 1000);
    expect(newWinner).toBeGreaterThan(1000);
    expect(newLoser).toBeLessThan(1000);
  });
});
