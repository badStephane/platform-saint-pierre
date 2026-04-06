// Test script to verify Supabase connection and data
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Supabase credentials not found in .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testSupabaseConnection() {
  try {
    console.log('🔍 Testing Supabase connection...');
    
    // Test 1: Check if we can connect
    const { data, error } = await supabase.from('mass_intentions').select('count').single();
    if (error && error.code !== 'PGRST116') {
      throw error;
    }
    console.log('✅ Connection successful');
    
    // Test 2: Check if tables exist
    const { data: intentions, error: intentionsError } = await supabase
      .from('mass_intentions')
      .select('*')
      .limit(5);
      
    if (intentionsError) {
      console.error('❌ Error accessing mass_intentions table:', intentionsError);
    } else {
      console.log(`✅ mass_intentions table accessible (${intentions.length} records found)`);
      if (intentions.length > 0) {
        console.log('📋 Latest intentions:', intentions.map(i => ({
          id: i.id,
          name: `${i.first_name} ${i.last_name}`,
          status: i.status
        })));
      }
    }
    
    const { data: payments, error: paymentsError } = await supabase
      .from('payments')
      .select('*')
      .limit(5);
      
    if (paymentsError) {
      console.error('❌ Error accessing payments table:', paymentsError);
    } else {
      console.log(`✅ payments table accessible (${payments.length} records found)`);
      if (payments.length > 0) {
        console.log('💳 Latest payments:', payments.map(p => ({
          id: p.id,
          amount: p.amount,
          status: p.status,
          nabooPayOrderId: p.naboo_pay_order_id
        })));
      }
    }
    
    // Test 3: Insert a test record
    console.log('🔄 Testing insert operation...');
    const { data: newIntention, error: insertError } = await supabase
      .from('mass_intentions')
      .insert({
        first_name: 'Test',
        last_name: 'Connection',
        email: 'test@example.com',
        phone: '123456789',
        intention_type: 'thanksgiving',
        intention_names: 'Connection Test',
        offering_amount: 1000,
        status: 'pending'
      })
      .select()
      .single();
      
    if (insertError) {
      console.error('❌ Error inserting test record:', insertError);
    } else {
      console.log('✅ Test record inserted successfully:', {
        id: newIntention.id,
        name: `${newIntention.first_name} ${newIntention.last_name}`
      });
      
      // Clean up test record
      await supabase
        .from('mass_intentions')
        .delete()
        .eq('id', newIntention.id);
      console.log('🧹 Test record cleaned up');
    }
    
    console.log('🎉 Supabase connection test completed successfully!');
    
  } catch (error) {
    console.error('❌ Supabase connection test failed:', error.message);
    process.exit(1);
  }
}

testSupabaseConnection();
