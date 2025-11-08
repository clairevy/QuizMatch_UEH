import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "";

if (!MONGODB_URI) {
  // We don't throw here so dev can still run parts of app without DB configured.
  console.warn(
    "MONGODB_URI not set in environment; DB operations will fail until configured."
  );
}

let cached = global.mongoose;
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export async function connect() {
  if (cached.conn) return cached.conn;

  if (!MONGODB_URI) {
    // Fail fast with a clear error instead of calling mongoose.connect with an empty string
    throw new Error(
      "MONGODB_URI not set. Please set it in .env.local or environment variables."
    );
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, { autoIndex: true })
      .then((m) => m);
  }
  cached.conn = await cached.promise;
  return cached.conn;
}
