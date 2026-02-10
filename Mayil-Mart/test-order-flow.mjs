// Test the complete order flow
import fetch from 'node-fetch';

const BASE_URL = 'http://127.0.0.1:5000/api';

async function testOrderFlow() {
  try {
    console.log('=== Testing Complete Order Flow ===\n');

    // Step 1: Test API endpoint
    console.log('Step 1: Testing /api/test endpoint...');
    let response = await fetch(`${BASE_URL}/test`);
    let data = await response.json();
    console.log('Response:', data);
    console.log(`Status: ${response.status}\n`);

    // Step 2: Register a user
    console.log('Step 2: Registering a new user...');
    const email = `testuser-${Date.now()}@example.com`;
    response = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test User',
        email: email,
        password: 'TestPassword123',
        phone: '1234567890'
      })
    });
    data = await response.json();
    console.log('Response:', data);
    if (!data.success) {
      console.error('Registration failed!');
      return;
    }
    console.log(`Status: ${response.status}\n`);

    // Step 3: Login with the registered user
    console.log('Step 3: Logging in...');
    response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email,
        password: 'TestPassword123'
      })
    });
    data = await response.json();
    console.log('Response:', data);
    if (!data.success || !data.token) {
      console.error('Login failed!');
      return;
    }
    const token = data.token;
    console.log(`Token: ${token}`);
    console.log(`Status: ${response.status}\n`);

    // Step 4: Add a saved address to the user's profile (so checkout can use it)
    console.log('Step 4: Adding a saved address to profile...');
    response = await fetch(`${BASE_URL}/auth/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        phone: '1234567890',
        addresses: [
          {
            type: 'home',
            fullName: 'Test User',
            phone: '1234567890',
            address: '123 Test St',
            city: 'Test City',
            state: 'TS',
            zipCode: '600001',
            isDefault: true
          }
        ]
      })
    });
    data = await response.json();
    console.log('Profile update response:', data);
    console.log(`Status: ${response.status}\n`);

    // Step 5: Create an order with saved addressId 0
    console.log('Step 5: Creating an order...');
    response = await fetch(`${BASE_URL}/orders/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        items: [
          {
            productId: '1',
            productName: 'Test Product',
            quantity: 2,
            price: 999.99
          }
        ],
        total: 1999.98,
        addressId: 0
      })
    });
    const responseText = await response.text();
    console.log(`Status: ${response.status}`);
    console.log(`Response text (first 500 chars): ${responseText.substring(0, 500)}`);
    
    try {
      data = JSON.parse(responseText);
      console.log('Parsed JSON:', data);
      if (data.success) {
        console.log(`Order created! Order number: ${data.order?.orderNumber}`);
      } else {
        console.error(`Order creation failed: ${data.message}`);
      }
    } catch (parseError) {
      console.error('Failed to parse response as JSON:', parseError.message);
    }
    console.log();

    // Step 5: Fetch user orders
    console.log('Step 5: Fetching user orders...');
    response = await fetch(`${BASE_URL}/orders/my-orders`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    data = await response.json();
    console.log('Response:', data);
    console.log(`Status: ${response.status}\n`);

    console.log('=== Test Completed ===');
  } catch (error) {
    console.error('Error during test:', error.message);
  }
}

testOrderFlow();
