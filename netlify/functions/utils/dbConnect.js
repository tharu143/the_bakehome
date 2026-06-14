import { MongoClient } from 'mongodb';

// Provided MongoDB Connection String
const DEFAULT_MONGODB_URI = "mongodb+srv://Vercel-Admin-atlas-citron-fountain:<db_password>@atlas-citron-fountain.h6wgd6i.mongodb.net/the_bake_home?appName=atlas-citron-fountain";

const uri = process.env.MONGODB_URI || DEFAULT_MONGODB_URI;
const options = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
};

let client;
let clientPromise;

if (!uri) {
  throw new Error('Please define the MONGODB_URI environment variable inside netlify settings or use fallback');
}

if (process.env.NODE_ENV === 'development') {
  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR (Hot Module Replacement).
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In production mode, it's best to not use a global variable.
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

// Export a module-scoped MongoClient promise. By doing this in a
// separate module, the client can be shared across functions.
export async function connectToDatabase() {
  const connection = await clientPromise;
  const db = connection.db("the_bake_home");
  return { db, client: connection };
}
