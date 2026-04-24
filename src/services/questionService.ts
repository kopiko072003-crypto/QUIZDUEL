import { supabase } from '../lib/supabase';

export interface Question {
  id: string;
  question_text: string;
  text?: string;
  choices: string[];
  options?: string[];
  correct_answer: number;
  correctIndex?: number;
  category: string;
  year?: string;
  difficulty?: string;
}

export interface CreateQuestionParams {
  questionText: string;
  choices: string[];
  correctAnswer: number;
  category: string;
  year?: string;
  difficulty?: string;
}

export const questionService = {
  async getQuestions(category?: string): Promise<{ questions: Question[]; error: Error | null }> {
    let query = supabase
      .from('questions')
      .select('*');

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query;

    if (error) return { questions: [], error: error as Error };
    return { questions: (data as Question[]) || [], error: null };
  },

  async getQuestion(questionId: string): Promise<{ question: Question | null; error: Error | null }> {
    const { data, error } = await supabase
      .from('questions')
      .select()
      .eq('id', questionId)
      .single();

    if (error) return { question: null, error: error as Error };
    return { question: data as Question, error: null };
  },

  async createQuestion(params: CreateQuestionParams): Promise<{ question: Question | null; error: Error | null }> {
    const { data, error } = await supabase
      .from('questions')
      .insert({
        question_text: params.questionText,
        choices: params.choices,
        correct_answer: params.correctAnswer,
        category: params.category,
        year: params.year || '1st',
        difficulty: params.difficulty || 'medium',
      })
      .select()
      .single();

    if (error) return { question: null, error: error as Error };
    return { question: data as Question, error: null };
  },

  async getRandomQuestions(count: number = 10, category?: string): Promise<{ questions: Question[]; error: Error | null }> {
    let query = supabase
      .from('questions')
      .select('*');

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query;

    if (error) return { questions: [], error: error as Error };
    
    const questions = (data as Question[]) || [];
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    return { questions: shuffled.slice(0, count), error: null };
  },

  async getQuestionsByYear(year: string): Promise<{ questions: Question[]; error: Error | null }> {
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .eq('year', year);

    if (error) return { questions: [], error: error as Error };
    return { questions: (data as Question[]) || [], error: null };
  },

  async getCategories(): Promise<{ categories: string[]; error: Error | null }> {
    const { data, error } = await supabase
      .from('questions')
      .select('category');

    if (error) return { categories: [], error: error as Error };
    
    const uniqueCategories = [...new Set((data as { category: string }[])?.map(q => q.category) || [])];
    return { categories: uniqueCategories, error: null };
  },

  async getYears(): Promise<{ years: string[]; error: Error | null }> {
    const { data, error } = await supabase
      .from('questions')
      .select('year');

    if (error) return { years: [], error: error as Error };
    
    const uniqueYears = [...new Set((data as { year: string }[])?.map(q => q.year) || [])];
    return { years: uniqueYears.sort(), error: null };
  },

  async getTotalQuestionCount(): Promise<{ count: number; error: Error | null }> {
    const { count, error } = await supabase
      .from('questions')
      .select('*', { count: 'exact', head: true });

    if (error) return { count: 0, error: error as Error };
    return { count: count || 0, error: null };
  },

  async deleteQuestion(questionId: string): Promise<{ error: Error | null }> {
    const { error } = await supabase
      .from('questions')
      .delete()
      .eq('id', questionId);

    return { error: error as Error };
  },
};