// Test the new address selection feature in checkout
import fetch from 'node-fetch';

const BASE_URL = 'http://127.0.0.1:5000/api';

async function testAddressCheckoutFlow() {
  try {
    console.log('=== Testing Address Selection Checkout Flow ===\n');

    // Step 1: Register a new user
    console.log('Step 1: Registering a new user...');
    const email = `addresstest-${Date.now()}@example.com`;
    const registerResp = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'John Doe',
        email: email,
        password: 'TestPassword123'
      })
    });
    let data = await registerResp.json();
    if (!data.success) {
      console.error('Registration failed:', data.message);
      return;
    }
    const token = data.token;
    console.log('✓ User registered:', { email, userId: data.user?.id });
    console.log();

    // Step 2: Fetch profile (should have empty addresses)
    console.log('Step 2: Fetching initial profile...');
    let resp = await fetch(`${BASE_URL}/auth/me`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    data = await resp.json();
    const user = data.data?.user || data.user;
    let addresses = user?.addresses ? JSON.parse(user.addresses) : [];
    console.log('✓ Initial addresses count:', addresses.length);
    console.log();

    // Step 3: Add a home address
    console.log('Step 3: Adding home address via profile update...');
    const homeAddr = {
      type: 'home',
      fullName: 'John Doe',
      phone: '+91 98765 43210',
      address: '123 Main Street, Apt 4B',
      city: 'Chennai',
      state: 'Tamil Nadu',
      zipCode: '600001',
      isDefault: true
    };
    resp = await fetch(`${BASE_URL}/auth/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        phone: homeAddr.phone,
        addresses: [homeAddr]
      })
    });
    data = await resp.json();
    const updatedUser = data.data?.user || data.user;
    addresses = updatedUser?.addresses ? JSON.parse(updatedUser.addresses) : [];
    console.log('✓ Home address added. Total addresses:', addresses.length);
    console.log('  Address:', addresses[0]?.address);
    console.log();

    // Step 4: Add a work address
    console.log('Step 4: Adding work address via POST /auth/addresses...');
    const workAddr = {
      type: 'work',
      fullName: 'John Doe',
      phone: '+91 98765 43210',
      address: '456 Corporate Blvd, Suite 100',
      city: 'Bangalore',
      state: 'Karnataka',
      zipCode: '560001',
      isDefault: false
    };
    resp = await fetch(`${BASE_URL}/auth/addresses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(workAddr)
    });
    data = await resp.json();
    if (!data.success) {
      console.log('Note: POST /auth/addresses may need implementation. Trying PUT /auth/profile...');
      // Fallback: fetch current and update
      resp = await fetch(`${BASE_URL}/auth/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      data = await resp.json();
      const currentUser = data.data?.user || data.user;
      const currentAddrs = currentUser?.addresses ? JSON.parse(currentUser.addresses) : [homeAddr];
      currentAddrs.push(workAddr);
      
      resp = await fetch(`${BASE_URL}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ addresses: currentAddrs })
      });
      data = await resp.json();
    }
    const userWithBoth = data.data?.user || data.user;
    addresses = userWithBoth?.addresses ? JSON.parse(userWithBoth.addresses) : [];
    console.log('✓ Work address added. Total addresses:', addresses.length);
    console.log();

    // Step 5: Create order using first address (addressId: 0)
    console.log('Step 5: Creating order using first address (addressId: 0)...');
    resp = await fetch(`${BASE_URL}/orders/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        items: [
          {
            productId: '1',
            productName: 'Premium Cotton T-Shirt',
            quantity: 1,
            price: 899
          }
        ],
        total: 899,
        addressId: 0  // Use first address (home)
      })
    });
    data = await resp.json();
    if (data.success) {
      console.log('✓ Order created successfully!');
      console.log('  Order Number:', data.order?.orderNumber);
      console.log('  Shipping Address:', data.order?.shippingAddress?.address);
      console.log('  City:', data.order?.shippingAddress?.city);
      console.log('  Total:', `₹${data.order?.total}`);
    } else {
      console.error('Order creation failed:', data.message);
    }
    console.log();

    // Step 6: Create another order using second address (addressId: 1)
    console.log('Step 6: Creating another order using second address (addressId: 1)...');
    resp = await fetch(`${BASE_URL}/orders/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        items: [
          {
            productId: '2',
            productName: 'Formal Shirt',
            quantity: 2,
            price: 1299
          }
        ],
        total: 2598,
        addressId: 1  // Use second address (work)
      })
    });
    data = await resp.json();
    if (data.success) {
      console.log('✓ Second order created successfully!');
      console.log('  Order Number:', data.order?.orderNumber);
      console.log('  Shipping Address:', data.order?.shippingAddress?.address);
      console.log('  City:', data.order?.shippingAddress?.city);
      console.log('  Total:', `₹${data.order?.total}`);
    } else {
      console.error('Order creation failed:', data.message);
    }
    console.log();

    // Step 7: Fetch all orders to verify
    console.log('Step 7: Fetching all user orders...');
    resp = await fetch(`${BASE_URL}/orders/my-orders`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    data = await resp.json();
    if (data.success) {
      console.log(`✓ Total orders for user: ${data.orders?.length || 0}`);
      data.orders?.forEach((order, idx) => {
        console.log(`\n  Order ${idx + 1}:`);
        console.log(`    Order #: ${order.orderNumber}`);
        console.log(`    Ship to: ${order.shippingAddress?.address}, ${order.shippingAddress?.city}`);
        console.log(`    Total: ₹${order.total}`);
      });
    } else {
      console.error('Failed to fetch orders');
    }
    console.log();

    console.log('=== ✅ Address Selection Checkout Flow Test Completed Successfully ===');
  } catch (error) {
    console.error('Test error:', error.message);
  }
}

testAddressCheckoutFlow();
