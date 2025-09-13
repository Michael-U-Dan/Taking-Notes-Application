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




// const mongoose = require('mongoose');

// async function connectToDatabase() {
//   try {
//     await mongoose.connect('mongodb://localhost:27017/mydb', {
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//     });
//     console.log('✅ Connected to MongoDB');
//   } catch (err) {
//     console.error('❌ Error connecting to MongoDB:', err);
//     process.exit(1); // optional: exit app on failure
//   }
// }

// module.exports = connectToDatabase;