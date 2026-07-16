import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ujowteibbbkdzjjuaitx.supabase.co';
const supabaseKey = 'sb_publishable_UVjm9eXoTsPULDOB3hcdYA_DpF6hPD-';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkDatabase() {
  console.log('\n--- Checking Supabase Connection & Data ---');
  
  const tables = ['admins', 'students', 'teachers', 'marks', 'feedbacks'];
  let allGood = true;

  for (const table of tables) {
    const { data, error } = await supabase.from(table).select('*').limit(5);
    if (error) {
      console.error(`[ERROR] Failed to fetch from table '${table}':`, error.message);
      allGood = false;
    } else {
      console.log(`[OK] Table '${table}' exists and is accessible. Rows found: ${data.length}`);
    }
  }

  console.log('\n--- Checking Auth Config ---');
  // Just a dummy sign up to see if auth endpoints are responding
  const authRes = await supabase.auth.signInWithOtp({ email: 'test@example.com' });
  if (authRes.error) {
    console.error(`[AUTH ERROR] OTP Auth might not be fully configured:`, authRes.error.message);
  } else {
    console.log(`[AUTH OK] Auth endpoints are responding.`);
  }

  if (allGood) {
    console.log('\n✅ Supabase setup looks good!');
  } else {
    console.log('\n❌ Some Supabase tables are missing or not configured correctly.');
  }
}

checkDatabase();
