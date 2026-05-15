require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const User = require('../models/User');

const seedUsers = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/aquasafe';
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected');

    const testUsers = [
      {
        name: 'Citizen User',
        email: 'citizen@aquasafe.com',
        password: 'Citizen@123',
        role: 'citizen',
        location: 'Mumbai, Maharashtra'
      },
      {
        name: 'Health Worker',
        email: 'healthworker@aquasafe.com',
        password: 'HealthWorker@123',
        role: 'healthworker',
        location: 'Delhi, India'
      },
      {
        name: 'Authority Admin',
        email: 'admin@aquasafe.com',
        password: 'Admin@123',
        role: 'authority',
        location: 'Kolkata, West Bengal'
      }
    ];

    for (const userData of testUsers) {
      const existingUser = await User.findOne({ email: userData.email });
      if (existingUser) {
        console.log(`✅ User ${userData.email} already exists`);
      } else {
        const user = await User.create(userData);
        console.log(`✅ Created ${user.role} user: ${user.email}`);
      }
    }

    console.log('\n🎉 Test users seeding complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exit(1);
  }
};

seedUsers();
