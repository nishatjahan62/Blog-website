// lib/dbConnect.js
import { MongoClient, ServerApiVersion } from "mongodb";

export const collectionNamesObj = {
   blogsCollection: "blogs",
   authorsCollection:"authors",
   usersCollection:"users"
   
}

let client;

export default async function dbConnect(collectionName) {
  const uri = process.env.MONGODB_URI;

  if (!uri) throw new Error("Please define MONGODB_URI in .env.local");

  if (!client) {
    client = new MongoClient(uri, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
    });
  
  }

  return client.db(process.env.MONGODB_DB).collection(collectionName);
}
