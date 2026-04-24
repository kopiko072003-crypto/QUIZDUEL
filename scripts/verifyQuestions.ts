// scripts/verifyQuestions.ts
// Run: npx ts-node scripts/verifyQuestions.ts

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://baztpwjglsogjlwsgldj.supabase.co';
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_0kqemWm4O3PpL9rnRI-LRg_BPN-i11B';

const supabase = createClient(supabaseUrl, supabaseKey);

async function verifyQuestions() {
  console.log('Verifying questions in Supabase...\n');

  // Check total count
  const { count, error: countError } = await supabase
    .from('questions')
    .select('*', { count: 'exact', head: true });

  if (countError) {
    console.error('Error getting count:', countError.message);
    return;
  }

  console.log(`Total questions: ${count}\n`);

  // Check by year
  const { data: byYear, error: yearError } = await supabase
    .from('questions')
    .select('year')
    .not('year', 'is', null);

  if (yearError) {
    console.error('Error getting by year:', yearError.message);
    return;
  }

  const yearCounts: Record<string, number> = {};
  byYear?.forEach((q: any) => {
    yearCounts[q.year] = (yearCounts[q.year] || 0) + 1;
  });

  console.log('Questions by Year:');
  Object.entries(yearCounts).sort().forEach(([year, count]) => {
    console.log(`  ${year} Year: ${count} questions`);
  });

  // Check by category
  const { data: byCategory, error: catError } = await supabase
    .from('questions')
    .select('category')
    .not('category', 'is', null);

  if (catError) {
    console.error('Error getting by category:', catError.message);
    return;
  }

  const catCounts: Record<string, number> = {};
  byCategory?.forEach((q: any) => {
    catCounts[q.category] = (catCounts[q.category] || 0) + 1;
  });

  console.log('\nQuestions by Category:');
  Object.entries(catCounts).sort().forEach(([cat, count]) => {
    console.log(`  ${cat}: ${count} questions`);
  });

  // Sample question
  const { data: sample, error: sampleError } = await supabase
    .from('questions')
    .select('question_text, category, year, difficulty')
    .limit(1)
    .single();

  if (sampleError) {
    console.error('Error getting sample:', sampleError.message);
  } else {
    console.log('\nSample Question:');
    console.log(`  "${sample.question_text}"`);
    console.log(`  Category: ${sample.category} | Year: ${sample.year} | Difficulty: ${sample.difficulty}`);
  }

  console.log('\n✅ Verification complete!');
}

verifyQuestions().catch(console.error);