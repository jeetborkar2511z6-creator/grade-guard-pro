import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ujowteibbbkdzjjuaitx.supabase.co';
const supabaseAnonKey = 'sb_publishable_UVjm9eXoTsPULDOB3hcdYA_DpF6hPD-';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testOtp() {
  const email = process.argv[2];
  if (!email) {
    console.log("Please provide an email as an argument: node test-otp.js <your-email>");
    return;
  }
  
  console.log(`Testing OTP send for ${email}...`);
  try {
    const { data, error } = await supabase.auth.signInWithOtp({ email });
    if (error) {
       console.error("Supabase error:");
       console.error(JSON.stringify(error, null, 2));
    } else {
       console.log("Success! OTP requested. Data:", data);
    }
  } catch (err) {
    console.error("Failed to connect to Supabase:", err.message);
  }
}

testOtp();
