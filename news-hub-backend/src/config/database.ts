import mongoose from 'mongoose';
import { logger } from '../utils/logger.js';

export const connectDatabase = async (): Promise<void> => {
  try {
    const mongoUri = process.env.MONGODB_URI;
    const dbName = process.env.MONGODB_DB_NAME || 'news_hub';

    if (!mongoUri) {
      logger.warn('MONGODB_URI is not defined in environment variables. Running without database.');
      return;
    }

    await mongoose.connect(mongoUri, {
      dbName,
      serverSelectionTimeoutMS: 5000,
    });

    logger.info(`MongoDB connected successfully to database: ${dbName}`);
  } catch (error) {
    logger.error('MongoDB connection error:', error);
    logger.warn('Continuing without database connection. Some features may not work.');
  }
};

mongoose.connection.on('disconnected', () => {
  logger.warn('MongoDB disconnected');
});

mongoose.connection.on('error', (error) => {
  logger.error('MongoDB error:', error);
});
