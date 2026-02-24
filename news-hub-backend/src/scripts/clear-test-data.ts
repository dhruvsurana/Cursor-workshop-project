import dotenv from 'dotenv';
dotenv.config();

import { connectDatabase } from '../config/database.js';
import { Article } from '../models/Article.js';
import { Chat } from '../models/Chat.js';

async function clearTestData() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await connectDatabase();
    console.log('✅ Connected successfully!\n');

    console.log('🗑️  Clearing test data...');

    const articlesDeleted = await Article.deleteMany({});
    const chatsDeleted = await Chat.deleteMany({});

    console.log(`✅ Deleted ${articlesDeleted.deletedCount} articles`);
    console.log(`✅ Deleted ${chatsDeleted.deletedCount} chats`);
    console.log('');
    console.log('🎉 Test data cleared successfully!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Failed to clear data:', error);
    process.exit(1);
  }
}

clearTestData();
