const mongoose = require("mongoose");
let connection;

function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return Promise.reject(new Error("Missing MONGODB_URI"));
  if (!connection) {
    connection = mongoose.connect(uri).catch((error) => {
      connection = null;
      throw error;
    });
  }
  return connection;
}

module.exports = connectDB;