import mongoose from 'mongoose';

(async () => {
  try {
    await mongoose.connect('mongodb+srv://dharanibk151005_db_user:id9EoraUQIrxqANa@cluster0.hrxdpbl.mongodb.net/?appName=Cluster0', {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      family: 4
    });
    
    console.log('\n=== CHECKING USER DATA ===');
    const userCollection = mongoose.connection.collection('users');
    const user = await userCollection.findOne({ email: 'rithanyashreev.23bir@kongu.edu' });
    
    console.log('User Name:', user?.name);
    console.log('User Email:', user?.email);
    console.log('User ID:', user?._id);
    
    console.log('\n=== CHECKING ORDERS IN DATABASE ===');
    const ordersCollection = mongoose.connection.collection('orders');
    const allOrders = await ordersCollection.find({}).toArray();
    
    console.log('Total Orders in Database:', allOrders.length);
    
    if (allOrders.length > 0) {
      console.log('\nAll Orders:');
      allOrders.forEach((order, i) => {
        console.log(`\nOrder ${i + 1}:`);
        console.log('  Order ID:', order._id || order.orderNumber);
        console.log('  User ID:', order.userId);
        console.log('  Order Number:', order.orderNumber);
        console.log('  Amount:', order.total);
        console.log('  Status:', order.status);
      });
    } else {
      console.log('\n❌ NO ORDERS FOUND IN DATABASE');
    }
    
    // Check if orders collection exists
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('\n=== COLLECTIONS IN DATABASE ===');
    collections.forEach(col => {
      console.log('  -', col.name);
    });
    
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
})();
