import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase credentials in .env");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testSupabase() {
  console.log("Testing Supabase Connection...");
  
  // 1. Test Tables
  const tables = ['admins', 'students', 'teachers', 'marks', 'feedbacks'];
  let tablesExist = true;
  for (const table of tables) {
    const { data, error } = await supabase.from(table).select('*').limit(1);
    if (error) {
      console.error(`Error fetching from ${table}:`, error.message);
      tablesExist = false;
    } else {
      console.log(`Success: Table '${table}' exists. Rows found: ${data.length}`);
    }
  }

  if (!tablesExist) {
    console.error("Some tables are missing. Please ensure you ran the SQL setup script.");
  } else {
    console.log("All required tables are present and readable.");
  }

  console.log("\nAuthentication Check:");
  console.log("Note: The mock SQL script only inserts data into the public tables (admins, students, etc.).");
  console.log("It does NOT create users in Supabase Auth (auth.users).");
  console.log("If you try to log in via password in the UI, it will use the fallback matching logic against the public tables unless you manually sign up users in the Supabase Dashboard Authentication section.");
}

testSupabase();
