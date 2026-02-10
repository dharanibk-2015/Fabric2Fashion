import { MongoClient } from 'mongodb';

async function testConnection() {
  const uri = 'mongodb://127.0.0.1:27017/mayilmart';
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('Successfully connected to MongoDB');
    
    const db = client.db('mayilmart');
    const collections = await db.listCollections().toArray();
    console.log('Available collections:', collections.map(c => c.name));
    
    const users = await db.collection('users').find({}).toArray();
    console.log('Users in database:', users.length);
    console.log('Sample user (if any):', users[0] || 'No users found');
    
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    if (error.code === 'ECONNREFUSED') {
      console.error('\nMongoDB is not running. Please start MongoDB service and try again.');
      console.error('You can start MongoDB by running: mongod --dbpath="C:\\Program Files\\MongoDB\\Server\\6.0\\data"');
    }
  } finally {
    await client.close();
    process.exit(0);
  }
}

testConnection();
