import mongoose from 'mongoose';

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  throw new Error('MONGO_URI environment variable is not set (.env.local)');
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

const globalNode = globalThis as unknown as { mongooseCache: MongooseCache };
let cached = globalNode.mongooseCache;

if (!cached) {
  cached = globalNode.mongooseCache = { conn: null, promise: null };
}

export async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGO_URI as string, opts).then((m) => m);
  }
  
  cached.conn = await cached.promise;
  return cached.conn;
}