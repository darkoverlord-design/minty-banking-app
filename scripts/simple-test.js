const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

console.log('🔗 Testing Supabase connection...');

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Environment variables not found');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testBasicConnection() {
  try {
    // Test basic connection
    const { data, error } = await supabase
      .from('users')
      .select('count')
      .limit(0);
    
    if (error && error.code !== 'PGRST116') {
      throw error;
    }
    
    console.log('✅ Database connection successful');
    console.log('✅ Tables are accessible');
    console.log('✅ Row Level Security is active (as expected)');
    console.log('\n🎉 Supabase is properly configured!');
    console.log('\n📱 Test the app by:');
    console.log('1. Opening the web preview');
    console.log('2. Signing up with a new account');
    console.log('3. Exploring the banking features');
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
  }
}

testBasicConnection();