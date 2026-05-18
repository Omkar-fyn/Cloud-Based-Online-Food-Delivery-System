/**
 * =====================================================
 * DATABASE CONNECTION — config/db.js
 * =====================================================
 * Connects to MongoDB Atlas using Mongoose.
 * Called once when the server starts.
 * =====================================================
 */

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Connect to MongoDB Atlas
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    // Exit the process if DB connection fails — server can't work without it
    process.exit(1);
  }
};

module.exports = connectDB;
