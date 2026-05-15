require('dotenv').config({ path: './.env' });
const mongoose = require('mongoose');
const Alert = require('../models/Alert');
const User = require('../models/User');

const seedAlerts = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/aquasafe';
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected');

    let authorityUser = await User.findOne({ role: 'authority' });
    if (!authorityUser) {
      authorityUser = await User.create({
        name: 'Authority Admin',
        email: 'authority@aquasafe.com',
        password: 'AuthPass@123',
        role: 'authority',
        location: 'Delhi, India'
      });
      console.log('Authority user created');
    }

    const sampleAlerts = [
      {
        title: 'High Cholera Outbreak in Mumbai',
        body: 'Multiple cases of cholera reported in Dharavi area. Immediate water testing and chlorination required.',
        type: 'outbreak',
        severity: 'critical',
        region: 'Maharashtra',
        disease: 'Cholera',
        createdBy: authorityUser._id,
        isActive: true
      },
      {
        title: 'Dengue Fever Alert in Delhi',
        body: 'Rising dengue cases due to stagnant water. Community awareness and mosquito control measures needed.',
        type: 'advisory',
        severity: 'high',
        region: 'Delhi',
        disease: 'Dengue',
        createdBy: authorityUser._id,
        isActive: true
      },
      {
        title: 'Typhoid Cases in Kolkata',
        body: 'Several typhoid infections reported. Water quality monitoring increased in affected areas.',
        type: 'update',
        severity: 'medium',
        region: 'West Bengal',
        disease: 'Typhoid',
        createdBy: authorityUser._id,
        isActive: true
      }
    ];

    await Alert.insertMany(sampleAlerts);
    console.log('Sample alerts inserted successfully');

    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exit(1);
  }
};

seedAlerts();