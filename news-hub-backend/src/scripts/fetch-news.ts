import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { newsProcessorService } from '../services/newsProcessor.service.js';
import { logger } from '../utils/logger.js';

dotenv.config();

async function fetchNews() {
  try {
    logger.info('=== Starting News Fetch Script ===');

    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
      throw new Error('MONGODB_URI not found in environment variables');
    }

    const dbName = process.env.MONGODB_DB_NAME || 'news_hub';
    logger.info(`Connecting to MongoDB (database: ${dbName})...`);
    await mongoose.connect(mongoUri, { dbName });
    logger.info('Connected to MongoDB successfully');

    const limit = parseInt(process.argv[2]) || 10;
    logger.info(`Fetching and processing ${limit} articles...`);

    const results = await newsProcessorService.fetchProcessAndSave(limit);

    logger.info('=== News Fetch Complete ===');
    logger.info(`Processed: ${results.processed}`);
    logger.info(`Saved: ${results.saved}`);
    logger.info(`Skipped (duplicates): ${results.skipped}`);
    logger.info(`Errors: ${results.errors}`);

    console.log('\n✅ Success!');
    console.log(`📊 Results:`);
    console.log(`   - Processed: ${results.processed} articles`);
    console.log(`   - Saved: ${results.saved} new articles`);
    console.log(`   - Skipped: ${results.skipped} duplicates`);
    console.log(`   - Errors: ${results.errors}`);
    console.log('\n');

  } catch (error: any) {
    logger.error('Error in fetch-news script:', error);
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    logger.info('MongoDB connection closed');
  }
}

fetchNews();
