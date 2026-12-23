// db.js: the ONE place where we connect to MongoDB Atlas
const mongoose = require("mongoose");

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Missing MONGODB_URI. Check your .env file.");
  await mongoose.connect(uri);
  console.log("Connected to MongoDB");
}

module.exports = connectDB;
