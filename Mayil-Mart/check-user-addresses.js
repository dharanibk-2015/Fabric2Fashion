const mongoose = require('mongoose');

(async () => {
  try {
    await mongoose.connect('mongodb+srv://dharanibk151005_db_user:id9EoraUQIrxqANa@cluster0.hrxdpbl.mongodb.net/?appName=Cluster0', {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      family: 4
    });
    
    const userCollection = mongoose.connection.collection('users');
    const user = await userCollection.findOne({ email: 'rithanyashreev.23bir@kongu.edu' });
    
    console.log('\n=== User Data in Database ===');
    console.log('Name:', user?.name);
    console.log('Email:', user?.email);
    console.log('Profile Completed:', user?.profileCompleted);
    console.log('Number of Addresses:', user?.addresses?.length || 0);
    
    if (user?.addresses && user.addresses.length > 0) {
      console.log('\nAddresses stored in DB:');
      user.addresses.forEach((addr, i) => {
        console.log(`\nAddress ${i + 1}:`);
        console.log('  Type:', addr.type);
        console.log('  Name:', addr.fullName);
        console.log('  Phone:', addr.phone);
        console.log('  Address:', addr.address);
        console.log('  City:', addr.city);
        console.log('  State:', addr.state);
        console.log('  Zip:', addr.zipCode);
        console.log('  Default:', addr.isDefault);
      });
    } else {
      console.log('\n❌ No addresses found in database for this user!');
      console.log('The addresses shown on screen are MOCK DATA only.');
    }
    
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
})();
