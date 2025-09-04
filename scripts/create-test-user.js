const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function createTestUser() {
  console.log('🔑 Creating test user account...');
  
  try {
    // Create the user account
    const { data, error } = await supabase.auth.signUp({
      email: 'femi.adeleke@gmail.com',
      password: '3364Billion$',
      options: {
        data: {
          first_name: 'Femi',
          last_name: 'Adeleke',
        }
      }
    });

    if (error && !error.message.includes('already registered')) {
      throw error;
    }

    if (data.user) {
      console.log('✅ Test user created successfully');
      console.log('📧 Email:', data.user.email);
      console.log('🆔 User ID:', data.user.id);
      
      // Note: You may need to confirm the email in Supabase dashboard
      // or disable email confirmation in your Supabase auth settings
      
      console.log('\n🎯 You can now login with:');
      console.log('   Email: femi.adeleke@gmail.com');
      console.log('   Password: 3364Billion$');
      
    } else {
      console.log('ℹ️  User may already exist');
    }

  } catch (error) {
    console.error('❌ Error creating user:', error.message);
    
    if (error.message.includes('already registered')) {
      console.log('✅ User already exists! You can login with:');
      console.log('   Email: femi.adeleke@gmail.com');
      console.log('   Password: 3364Billion$');
    }
  }
}

createTestUser();