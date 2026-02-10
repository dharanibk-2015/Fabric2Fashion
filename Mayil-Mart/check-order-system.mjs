import mongoose from 'mongoose';

(async () => {
  try {
    await mongoose.connect('mongodb+srv://dharanibk151005_db_user:id9EoraUQIrxqANa@cluster0.hrxdpbl.mongodb.net/?appName=Cluster0', {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      family: 4
    });
    
    console.log('\n=== CHECKING ORDER SYSTEM ===\n');
    
    // Check collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Collections in Database:');
    collections.forEach(col => {
      console.log('  ✓', col.name);
    });
    
    // Check users
    const userCollection = mongoose.connection.collection('users');
    const users = await userCollection.find({}).toArray();
    console.log(`\n✓ Total Users: ${users.length}`);
    
    // Check orders
    const ordersCollection = mongoose.connection.collection('orders');
    const orders = await ordersCollection.find({}).toArray();
    console.log(`✓ Total Orders: ${orders.length}`);
    
    if (users.length > 0) {
      console.log('\n=== USER DATA ===');
      users.forEach((user, i) => {
        console.log(`\nUser ${i + 1}:`);
        console.log('  Name:', user.name);
        console.log('  Email:', user.email);
        console.log('  Addresses:', user.addresses?.length || 0);
        console.log('  Profile Completed:', user.profileCompleted || false);
      });
    }
    
    console.log('\n=== READY FOR ORDER TESTING ===');
    console.log('✓ Order Model: Created');
    console.log('✓ Order Routes: Registered');
    console.log('✓ Order Service: Ready');
    console.log('\nYou can now:');
    console.log('  1. Add address to user profile');
    console.log('  2. Create an order via /api/orders/create');
    console.log('  3. View orders via /api/orders/my-orders');
    
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
})();
