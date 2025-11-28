
const mongoose = require('mongoose');
require('dotenv').config({ path: '../.env' });

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MONGODB is connected....!');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1); // exit if DB connection fails
  }
}

module.exports = connectDB;
