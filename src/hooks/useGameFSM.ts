import { GameEvent, transition } from '../engine/fsm';
import { useGameStore } from '../stores/gameStore';

export default function useGameFSM() {
  const fsmState = useGameStore((s) => s.state);
  const setFsmState = useGameStore((s) => s.setState);

  const dispatch = (event: GameEvent) => {
    try {
      const nextState = transition(fsmState, event);
      setFsmState(nextState);
    } catch (error) {
      console.warn('FSM invalid transition:', error);
    }
  };

  return { state: fsmState, dispatch };
}

export type { GameEvent };
