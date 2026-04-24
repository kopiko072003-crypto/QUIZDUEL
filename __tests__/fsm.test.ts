import { transition, validateTransition, getAvailableEvents, CREATE_MATCH, START_MATCH, BOTH_ANSWERED, USE_LIFELINE, NEXT_ROUND } from '../src/engine/fsm';

describe('FSM', () => {
  it('allows valid transitions', () => {
    expect(transition('IDLE', CREATE_MATCH)).toBe('LOBBY');
    expect(transition('LOBBY', START_MATCH)).toBe('ROUND');
    expect(transition('ROUND', BOTH_ANSWERED)).toBe('RESULT');
  });

  it('throws on invalid transitions', () => {
    expect(() => transition('IDLE', BOTH_ANSWERED)).toThrow();
    expect(validateTransition('LOBBY', BOTH_ANSWERED)).toBe(false);
  });

  it('supports self-transition on USE_LIFELINE', () => {
    expect(transition('ROUND', USE_LIFELINE)).toBe('ROUND');
  });

  it('reports available events for each state', () => {
    expect(getAvailableEvents('ROUND')).toEqual(expect.arrayContaining(['BOTH_ANSWERED', 'TIMEOUT', 'USE_LIFELINE']));
    expect(getAvailableEvents('IDLE')).toEqual(['CREATE_MATCH']);
  });
});
