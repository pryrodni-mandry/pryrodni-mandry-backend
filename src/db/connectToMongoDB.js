import mongoose from 'mongoose';
import { pinoLogger } from '../utils/pino.js';

export const connectToMongoDB = async () => {
  try {
    const mongoUrl = process.env.MONGO_URL;

    if (!mongoUrl) {
      throw new Error('MONGO_URL is not defined in environment variables');
    }

    await mongoose.connect(mongoUrl, {
      dbName: 'pryrodni-mandry',
    });

    pinoLogger.info(`Connected to MongoDB: ${mongoose.connection.name}`);
  } catch (error) {
    pinoLogger.error(
      { err: error },
      `Failed to connect to MongoDB: ${error.message}`,
    );
    throw error;
  }
};
