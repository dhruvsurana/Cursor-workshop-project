import dotenv from 'dotenv';
dotenv.config();

import { connectDatabase } from '../config/database.js';
import { Article } from '../models/Article.js';
import { Chat } from '../models/Chat.js';

async function migrateSchema() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await connectDatabase();
    console.log('✅ Connected successfully!\n');

    console.log('🔧 Starting schema migration...\n');

    // Step 1: Drop old collections to start fresh
    console.log('1️⃣ Dropping old collections...');
    try {
      await Article.collection.drop();
      console.log('   ✅ Dropped articles collection');
    } catch (error: any) {
      if (error.codeName === 'NamespaceNotFound') {
        console.log('   ℹ️  Articles collection doesn\'t exist (fresh start)');
      } else {
        throw error;
      }
    }

    try {
      await Chat.collection.drop();
      console.log('   ✅ Dropped chats collection');
    } catch (error: any) {
      if (error.codeName === 'NamespaceNotFound') {
        console.log('   ℹ️  Chats collection doesn\'t exist (fresh start)');
      } else {
        throw error;
      }
    }
    console.log('');

    // Step 2: Let Mongoose create new collections with proper indexes
    console.log('2️⃣ Creating new collections with proper indexes...');
    
    // Trigger index creation by ensuring the collections exist
    await Article.createCollection();
    console.log('   ✅ Articles collection created');
    
    await Chat.createCollection();
    console.log('   ✅ Chats collection created');
    console.log('');

    // Step 3: Verify indexes
    console.log('3️⃣ Verifying indexes...');
    const articleIndexes = await Article.collection.getIndexes();
    const chatIndexes = await Chat.collection.getIndexes();

    console.log('   ✅ Article indexes:');
    Object.keys(articleIndexes).forEach(key => {
      console.log(`      - ${key}`);
    });
    
    console.log('   ✅ Chat indexes:');
    Object.keys(chatIndexes).forEach(key => {
      console.log(`      - ${key}`);
    });
    console.log('');

    console.log('🎉 Schema migration completed successfully!');
    console.log('✨ Database is ready for the new schema!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

migrateSchema();
