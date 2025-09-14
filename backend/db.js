const { MongoClient } = require("mongodb");
require("dotenv").config();

const client = new MongoClient(process.env.MONGO_URI);
let collection;

async function connectDB() {
  try {
    await client.connect();
    const db = client.db(process.env.DB_NAME);
    collection = db.collection(process.env.COLLECTION_NAME);
    console.log("MongoDB connected ✅");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
}

// Getter for collection//
function getCollection() {
  if (!collection) throw new Error("MongoDB not connected yet");
  return collection;
}

module.exports = { connectDB, getCollection };