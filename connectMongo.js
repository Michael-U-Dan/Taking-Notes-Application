const mongoose = require('mongoose');
require('dotenv').config(); // if running locally

async function connectToDatabase() {
  try {
    const uri = process.env.MONGO_URI;

    if (!uri) {
      throw new Error("❌ MONGO_URI not defined in environment variables.");
    }

    await mongoose.connect(uri);
    console.log('✅ Connected to MongoDB');
  } catch (err) {
    console.error('❌ Error connecting to MongoDB:', err);
    process.exit(1);
  }
}

module.exports = connectToDatabase;




