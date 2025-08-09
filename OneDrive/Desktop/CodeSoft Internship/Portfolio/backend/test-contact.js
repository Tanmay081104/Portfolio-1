const fetch = require('node-fetch');

// Test data
const testData = {
  name: 'Test User',
  email: 'test@example.com',
  subject: 'Test Contact Form',
  message: 'This is a test message to verify the contact form is working properly.'
};

async function testContactForm() {
  console.log('🧪 Testing Contact Form...');
  console.log('Test Data:', testData);
  
  try {
    const response = await fetch('http://localhost:5000/api/v1/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });
    
    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Success!');
      console.log('Response:', result);
      
      if (result.data && result.data.previewUrl) {
        console.log('\n📧 Email Preview URL:', result.data.previewUrl);
        console.log('(Only available in development mode)');
      }
    } else {
      console.log('❌ Failed!');
      console.log('Status:', response.status);
      console.log('Response:', result);
    }
  } catch (error) {
    console.log('❌ Error!');
    console.log('Make sure the backend server is running on port 5000');
    console.log('Error:', error.message);
  }
}

// Health check first
async function healthCheck() {
  console.log('🏥 Checking backend health...');
  
  try {
    const response = await fetch('http://localhost:5000/api/v1/health');
    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Backend is healthy!');
      console.log('Server Info:', {
        environment: result.environment,
        version: result.version,
        status: result.status
      });
      return true;
    } else {
      console.log('❌ Backend health check failed');
      return false;
    }
  } catch (error) {
    console.log('❌ Cannot connect to backend');
    console.log('Make sure to run: npm run dev');
    return false;
  }
}

async function runTests() {
  console.log('🚀 Starting Portfolio Contact Form Tests\n');
  
  const isHealthy = await healthCheck();
  
  if (isHealthy) {
    console.log('\n' + '='.repeat(50));
    await testContactForm();
  }
  
  console.log('\n' + '='.repeat(50));
  console.log('Test completed!');
}

runTests();
