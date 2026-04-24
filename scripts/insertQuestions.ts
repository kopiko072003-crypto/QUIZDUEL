// scripts/insertQuestions.ts
// Run this script to insert all questions into Supabase
// Usage: npx ts-node scripts/insertQuestions.ts

import { createClient } from '@supabase/supabase-js';
import { questionBank } from '../src/utils/questionBank';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://baztpwjglsogjlwsgldj.supabase.co';
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_0kqemWm4O3PpL9rnRI-LRg_BPN-i11B';

const supabase = createClient(supabaseUrl, supabaseKey);

async function insertQuestions() {
  console.log('Starting to insert questions into Supabase...\n');
  
  // Clear existing questions
  console.log('Clearing existing questions...');
  await supabase.from('questions').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  
  // Prepare questions for insertion
  const questionsToInsert = questionBank.map(q => ({
    question_text: q.text,
    choices: q.options,
    correct_answer: q.correctIndex,
    category: q.category,
    year: q.year,
    difficulty: q.difficulty,
  }));
  
  // Insert in batches of 50
  const batchSize = 50;
  let inserted = 0;
  
  for (let i = 0; i < questionsToInsert.length; i += batchSize) {
    const batch = questionsToInsert.slice(i, i + batchSize);
    const { error } = await supabase.from('questions').insert(batch);
    
    if (error) {
      console.error(`Error inserting batch ${i / batchSize + 1}:`, error.message);
    } else {
      inserted += batch.length;
      console.log(`Inserted ${inserted}/${questionsToInsert.length} questions`);
    }
  }
  
  console.log(`\n✅ Done! Inserted ${inserted} questions into Supabase.`);
  
  // Verify count
  const { count } = await supabase.from('questions').select('*', { count: 'exact', head: true });
  console.log(`Total questions in database: ${count}`);
}

insertQuestions().catch(console.error);