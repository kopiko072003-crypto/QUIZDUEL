import { getLifelineEliminationIndexes } from '../src/engine/scoring';

describe('Lifeline elimination', () => {
  it('eliminates exactly two wrong answer options', () => {
    const question = {
      id: 'test-01',
      text: 'What is the capital of the Philippines?',
      options: ['Manila', 'Cebu', 'Davao', 'Baguio'],
      correctIndex: 0,
      category: 'programming',
      difficulty: 'easy',
    };

    const disabled = getLifelineEliminationIndexes(question as any);
    expect(disabled).toHaveLength(2);
    expect(disabled).not.toContain(question.correctIndex);
    expect(new Set(disabled).size).toBe(2);
  });
});
