import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDatabase() {
  if (!env.mongoUri) throw new Error('MONGODB_URI is not configured.');
  try {
    await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 10000, connectTimeoutMS: 10000 });
  } catch (error) {
    if (error.code === 'ETIMEOUT' || /querySrv ETIMEOUT/i.test(error.message)) {
      throw new Error('MongoDB SRV DNS lookup timed out. Check your internet/DNS connection and MongoDB Atlas network access, then retry.');
    }
    if (/server selection timed out|could not connect to any servers/i.test(error.message)) {
      throw new Error('Could not reach MongoDB. Check the connection string and allowlist this machine in MongoDB Atlas Network Access.');
    }
    throw error;
  }
  console.info('Connected to MongoDB');
}
