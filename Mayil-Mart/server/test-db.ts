import { connectToDatabase } from './config/db.config';
import mongoose from 'mongoose';

async function testDatabase() {
  try {
    const db = await connectToDatabase();
    console.log('Successfully connected to MongoDB');
    
    // List all collections
    const collections = await db.listCollections().toArray();
    console.log('Collections:', collections.map(c => c.name));
    
    // Check if users collection exists
    const hasUsersCollection = collections.some(c => c.name === 'users');
    console.log('Has users collection:', hasUsersCollection);
    
    // Get user count
    const User = mongoose.model('User');
    const userCount = await User.countDocuments();
    console.log('Total users in database:', userCount);
    
    process.exit(0);
  } catch (error) {
    console.error('Database test failed:', error);
    process.exit(1);
  }
}

testDatabase();
