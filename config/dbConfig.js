// import { MongoClient, ServerApiVersion } from 'mongodb';
// const uri = "mongodb+srv://Abmajeed:Obsession1888@cluster0.ivuwk9w.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

// // "mongodb+srv://dbuser:admin@cluster0.no9iv95.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// export const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });

import { MongoClient } from "mongodb";

const uri = "mongodb://127.0.0.1:27017"; // local MongoDB Compass connection

export const client = new MongoClient(uri);

export async function connectDB() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB (Compass/Local)");
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1);
  }
}
