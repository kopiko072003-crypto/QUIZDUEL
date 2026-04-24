import { useState, useEffect, useCallback } from 'react';
import { questionService, type Question } from '../services/questionService';

interface UseQuestionsState {
  questions: Question[];
  loading: boolean;
  error: Error | null;
  fetchQuestions: (category?: string) => Promise<void>;
  fetchRandomQuestions: (count?: number, category?: string) => Promise<void>;
}

export const useQuestions = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchQuestions = useCallback(async (category?: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const { questions: data, error: err } = await questionService.getQuestions(category);
      
      if (err) {
        setError(err);
        return;
      }
      
      setQuestions(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchRandomQuestions = useCallback(async (count: number = 10, category?: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const { questions: data, error: err } = await questionService.getRandomQuestions(count, category);
      
      if (err) {
        setError(err);
        return;
      }
      
      setQuestions(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    questions,
    loading,
    error,
    fetchQuestions,
    fetchRandomQuestions,
  };
};