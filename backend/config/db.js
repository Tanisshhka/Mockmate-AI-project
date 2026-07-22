const mongoose = require('mongoose');

let cached = null;
let eventsAttached = false;

const MAX_RETRIES = 5;
const RETRY_BASE_DELAY = 1000;

const connectDB = async (retryCount = 0) => {
  if (cached && mongoose.connection.readyState === 1) {
    return cached;
  }

  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      maxPoolSize: 5,
      minPoolSize: 0,
      maxIdleTimeMS: 45000,
      serverSelectionTimeoutMS: 120000,
      connectTimeoutMS: 120000,
      family: 4,
    });

    cached = conn;

    if (!eventsAttached) {
      mongoose.connection.on('disconnected', () => {
        console.warn('MongoDB disconnected. Will reconnect on next request.');
        cached = null;
      });

      mongoose.connection.on('error', (err) => {
        console.error('MongoDB connection error:', err.message);
        cached = null;
      });

      mongoose.connection.on('connected', () => {
        console.log('MongoDB connected.');
      });

      eventsAttached = true;
    }

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    if (retryCount < MAX_RETRIES) {
      const delay = Math.pow(2, retryCount) * RETRY_BASE_DELAY;
      console.warn(
        `MongoDB connection attempt ${retryCount + 1}/${MAX_RETRIES} failed. ` +
        `Retrying in ${delay}ms... (${error.message})`
      );
      await new Promise((resolve) => setTimeout(resolve, delay));
      return connectDB(retryCount + 1);
    }

    console.error(
      `MongoDB connection failed after ${MAX_RETRIES} attempts: ${error.message}`
    );
    throw error;
  }
};

const pingDB = async () => {
  if (mongoose.connection.readyState === 1) {
    await mongoose.connection.db.command({ ping: 1 });
    return true;
  }
  return false;
};

module.exports = connectDB;
module.exports.pingDB = pingDB;
