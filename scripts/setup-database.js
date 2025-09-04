const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Supabase credentials not found in .env.local');
  process.exit(1);
}

console.log('🔗 Connecting to Supabase...');
const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  try {
    const { data, error } = await supabase.from('users').select('count').limit(1);
    
    if (error) {
      console.log('⚠️  Database tables not found. This is expected if schema hasn\'t been run yet.');
      return false;
    }
    
    console.log('✅ Successfully connected to Supabase!');
    return true;
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    return false;
  }
}

async function main() {
  console.log('🚀 Setting up Supabase database...\n');
  
  // Test connection
  const connected = await testConnection();
  
  if (connected) {
    console.log('✅ Database schema appears to be already set up!');
    
    // Test basic operations
    console.log('\n🧪 Testing database operations...');
    
    try {
      // Test reading from users table
      const { data: users, error: usersError } = await supabase
        .from('users')
        .select('*')
        .limit(5);
      
      if (usersError) throw usersError;
      console.log(`✅ Users table: Found ${users.length} users`);
      
      // Test reading from accounts table  
      const { data: accounts, error: accountsError } = await supabase
        .from('accounts')
        .select('*')
        .limit(5);
      
      if (accountsError) throw accountsError;
      console.log(`✅ Accounts table: Found ${accounts.length} accounts`);
      
      // Test reading from transactions table
      const { data: transactions, error: transactionsError } = await supabase
        .from('transactions')
        .select('*')
        .limit(5);
      
      if (transactionsError) throw transactionsError;
      console.log(`✅ Transactions table: Found ${transactions.length} transactions`);
      
      console.log('\n🎉 All database operations working correctly!');
      
    } catch (error) {
      console.error('❌ Database operation failed:', error.message);
    }
  } else {
    console.log('\n📋 To set up your database schema:');
    console.log('1. Go to your Supabase dashboard: https://supabase.com/dashboard');
    console.log('2. Navigate to SQL Editor');
    console.log('3. Copy and paste the contents of supabase-schema.sql');
    console.log('4. Run the SQL script');
    console.log('5. Run this script again to verify setup');
  }
}

main().catch(console.error);