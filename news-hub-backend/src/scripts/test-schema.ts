import dotenv from 'dotenv';
dotenv.config();

import { connectDatabase } from '../config/database.js';
import { Article, ArticleCategory } from '../models/Article.js';
import { Chat } from '../models/Chat.js';
import { v4 as uuidv4 } from 'uuid';

async function testSchemas() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await connectDatabase();
    console.log('✅ Connected successfully!\n');

    // Test 1: Create Article with new schema
    console.log('📝 Test 1: Creating Article with new schema...');
    const article = new Article({
      title: 'AI Breakthrough: New Model Achieves Human-Level Performance',
      coverImage: 'https://example.com/images/ai-breakthrough.jpg',
      publisherName: 'TechCrunch',
      publisherLogo: 'https://example.com/logos/techcrunch.png',
      authorName: 'John Doe',
      datePosted: new Date(),
      quickSummary: 'Revolutionary AI model demonstrates human-level reasoning capabilities.',
      detailedSummary: 'Researchers have unveiled a new AI model that demonstrates unprecedented reasoning capabilities, matching human performance on complex cognitive tasks. The breakthrough represents a significant milestone in artificial intelligence development.',
      whyItMatters: 'This advancement could accelerate AI adoption across industries, from healthcare to finance, potentially transforming how we solve complex problems.',
      sourceUrl: `https://example.com/article-${Date.now()}`,
      originalContent: 'Full article content goes here...',
      category: ArticleCategory.AI,
    });

    await article.save();
    console.log('✅ Article created successfully!');
    console.log(`   ID: ${article._id}`);
    console.log(`   Title: ${article.title}`);
    console.log(`   Category: ${article.category}\n`);

    // Test 2: Create Chat session
    console.log('💬 Test 2: Creating Chat session...');
    const sessionId = uuidv4();
    const chat = new Chat({
      sessionId,
      articleId: article._id,
      articleTitle: article.title,
      messages: [
        {
          id: uuidv4(),
          text: 'What are the main implications of this AI breakthrough?',
          isUser: true,
          timestamp: new Date(),
        },
        {
          id: uuidv4(),
          text: 'This breakthrough has several key implications: 1) Enhanced decision-making in complex scenarios, 2) Potential automation of cognitive tasks, 3) New possibilities in scientific research.',
          isUser: false,
          timestamp: new Date(),
        },
      ],
    });

    await chat.save();
    console.log('✅ Chat session created successfully!');
    console.log(`   Session ID: ${chat.sessionId}`);
    console.log(`   Article: ${chat.articleTitle}`);
    console.log(`   Messages: ${chat.messages.length}\n`);

    // Test 3: Verify indexes
    console.log('🔍 Test 3: Verifying indexes...');
    const articleIndexes = await Article.collection.getIndexes();
    const chatIndexes = await Chat.collection.getIndexes();

    console.log('✅ Article indexes:', Object.keys(articleIndexes));
    console.log('✅ Chat indexes:', Object.keys(chatIndexes));
    console.log('');

    // Test 4: Query tests
    console.log('🔎 Test 4: Testing queries...');
    
    // Query by category
    const aiArticles = await Article.find({ category: ArticleCategory.AI });
    console.log(`✅ Found ${aiArticles.length} AI articles`);

    // Query chats by article
    const articleChats = await Chat.find({ articleId: article._id });
    console.log(`✅ Found ${articleChats.length} chats for article`);

    // Query by session
    const sessionChat = await Chat.findOne({ sessionId });
    console.log(`✅ Found chat session: ${sessionChat ? 'Yes' : 'No'}`);
    console.log('');

    // Test 5: Create additional test data
    console.log('📚 Test 5: Creating additional test data...');
    
    const categories = [
      ArticleCategory.TECHNOLOGY,
      ArticleCategory.STARTUPS,
      ArticleCategory.FUNDING,
      ArticleCategory.MACHINE_LEARNING,
    ];

    for (let i = 0; i < 3; i++) {
      const testArticle = new Article({
        title: `Test Article ${i + 1}: ${categories[i]} Insights`,
        coverImage: `https://example.com/images/article-${i + 1}.jpg`,
        publisherName: 'Tech News Daily',
        publisherLogo: 'https://example.com/logos/tech-news.png',
        authorName: `Author ${i + 1}`,
        datePosted: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
        quickSummary: `Quick summary for ${categories[i]} article`,
        detailedSummary: `Detailed analysis of ${categories[i]} trends and developments`,
        whyItMatters: `Important insights about ${categories[i]} industry`,
        sourceUrl: `https://example.com/article-${Date.now()}-${i}`,
        originalContent: `Full content for ${categories[i]} article...`,
        category: categories[i],
      });
      await testArticle.save();
    }

    console.log('✅ Created 3 additional test articles');
    console.log('');

    // Final summary
    const totalArticles = await Article.countDocuments();
    const totalChats = await Chat.countDocuments();

    console.log('📊 Final Summary:');
    console.log(`   Total Articles: ${totalArticles}`);
    console.log(`   Total Chats: ${totalChats}`);
    console.log('');

    console.log('🎉 All tests passed successfully!');
    console.log('');
    console.log('✨ Database schema is ready to use!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Test failed:', error);
    process.exit(1);
  }
}

testSchemas();
