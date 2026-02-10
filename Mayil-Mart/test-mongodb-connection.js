import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

console.log('Attempting to connect to MongoDB...');
console.log('Connection string:', process.env.MONGODB_URI);

const connectionOptions = {
  serverSelectionTimeoutMS: 10000, // 10 seconds
  socketTimeoutMS: 45000, // 45 seconds
  family: 4, // Use IPv4, skip trying IPv6
};

console.log('Connection options:', JSON.stringify(connectionOptions, null, 2));

mongoose.connect(process.env.MONGODB_URI, connectionOptions)
.then(() => {
  console.log('✅ Successfully connected to MongoDB');
  process.exit(0);
})
.catch((error) => {
  console.error('❌ MongoDB connection error:');
  console.error('Error name:', error.name);
  console.error('Error message:', error.message);
  console.error('Error stack:', error.stack);
  if (error.reason) {
    console.error('Reason:', error.reason);
  }
  process.exit(1);
});
