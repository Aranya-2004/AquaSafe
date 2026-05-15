const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
      console.error('❌ MONGO_URI is not defined in environment variables');
      process.exit(1);
    }

    // Optional: Show warning for local development
    if (mongoUri.includes('localhost') || mongoUri.includes('127.0.0.1')) {
      console.log('🔌 Connecting to Local MongoDB...');
    } else {
      console.log('☁️ Connecting to MongoDB Atlas...');
    }

    const conn = await mongoose.connect(mongoUri, {
      // Modern options (no longer needed in newer mongoose versions, but safe to keep)
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected Successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Failed: ${error.message}`);
    
    // Optional: Retry logic (good for production)
    // setTimeout(connectDB, 5000);
    
    process.exit(1);
  }
};

module.exports = connectDB;