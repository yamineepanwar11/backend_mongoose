const mongoose = require('mongoose');

const conn = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.log(" Failed database connection:", err);
  }
};

module.exports = conn;
