const { testConnection } = require('./config/database');

const testDBConnection = async () => {
  try {
    console.log('🔍 Testing database connection...');
    await testConnection();
    console.log('✅ Database connection successful!');
    console.log('🚀 Backend should be able to start now.');
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.log('');
    console.log('🔧 To fix this:');
    console.log('1. Make sure MySQL is running');
    console.log('2. Check your .env file has correct credentials');
    console.log('3. Verify MySQL is accessible on localhost:3306');
  }
  process.exit(0);
};

testDBConnection();
