import dns from 'dns';
import mongoose from 'mongoose';

const globalForMongoose = globalThis;

if (!globalForMongoose._mongooseCache) {
  globalForMongoose._mongooseCache = { conn: null, promise: null };
}

export function hasDatabase() {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

const MONGOOSE_OPTS = {
  bufferCommands: false,
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 5000,
  socketTimeoutMS: 15000,
  maxPoolSize: 3,
  minPoolSize: 0,
  maxIdleTimeMS: 10000,
};

async function connectWithDnsFallback(uri) {
  try {
    return await mongoose.connect(uri, MONGOOSE_OPTS);
  } catch (err) {
    const msg = String(err?.message || '');
    if (uri.startsWith('mongodb+srv://') && (msg.includes('querySrv') || msg.includes('ECONNREFUSED'))) {
      // Windows/ISP DNS resolvers often refuse SRV lookups; retry with public DNS
      dns.setServers(['8.8.8.8', '1.1.1.1']);
      return await mongoose.connect(uri, MONGOOSE_OPTS);
    }
    throw err;
  }
}

export async function connectDB() {
  if (!hasDatabase()) {
    return null;
  }

  const cache = globalForMongoose._mongooseCache;

  if (cache.conn && mongoose.connection.readyState === 1) {
    return cache.conn;
  }

  if (mongoose.connection.readyState === 0 || mongoose.connection.readyState === 3) {
    cache.conn = null;
    cache.promise = null;
  }

  if (!cache.promise) {
    const uri = process.env.MONGODB_URI.trim();
    cache.promise = connectWithDnsFallback(uri).then((m) => m);
  }

  try {
    cache.conn = await cache.promise;
  } catch (err) {
    cache.promise = null;
    throw err;
  }

  return cache.conn;
}
