import { MongoClient } from 'mongodb';

async function testMongoDB() {
  const uri = 'mongodb://127.0.0.1:27017/mayilmart';
  const client = new MongoClient(uri);

  try {
    // Connect to MongoDB
    await client.connect();
    console.log('Successfully connected to MongoDB');

    // Get the database
    const db = client.db('mayilmart');
    
    // Check if users collection exists
    const collections = await db.listCollections().toArray();
    const hasUsersCollection = collections.some(c => c.name === 'users');
    
    console.log('Available collections:', collections.map(c => c.name));

    if (!hasUsersCollection) {
      console.log('Creating users collection...');
      await db.createCollection('users');
      console.log('Users collection created');
    }

    // Try to insert a test user
    const users = db.collection('users');
    const testUser = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'hashed_password_here',
      role: 'user',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    console.log('Inserting test user...');
    const result = await users.insertOne(testUser);
    console.log('Test user inserted with ID:', result.insertedId);

    // Count users
    const count = await users.countDocuments();
    console.log(`Total users in database: ${count}`);

  } catch (error) {
    console.error('Error testing MongoDB:', error);
  } finally {
    await client.close();
    console.log('MongoDB connection closed');
  }
}

testMongoDB().catch(console.error);
