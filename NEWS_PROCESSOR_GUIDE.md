# Real News Integration Guide

## Overview

The News Hub application now fetches **real news from top tech publishers**, processes it with AI, and stores it in the database. This guide explains how to use the new features.

---

## 🎯 What It Does

The news processor:

1. **Fetches articles** from 10 top tech publishers:
   - TechCrunch
   - Wired
   - The Verge
   - Ars Technica
   - Engadget
   - The Next Web
   - Hacker News
   - Mashable
   - Recode
   - VentureBeat

2. **AI Filtering** - Selects the most relevant AI/Tech news using OpenAI/Gemini

3. **AI Processing** - Generates for each article:
   - **Quick Summary** (1-2 sentences for the front card)
   - **Detailed Summary** (comprehensive overview for the article page)
   - **Why It Matters** (significance and implications)

4. **Database Storage** - Saves with full original content for chatbot context

5. **Smart Categorization** - Auto-categorizes into: AI, Technology, Startups, Funding, Machine Learning

---

## 🚀 How to Use

### Method 1: Using the Script (Recommended)

Run the news fetcher script to process 10 articles:

```bash
cd news-hub-backend
npm run fetch:news
```

Or specify a custom number:

```bash
npm run fetch:news 15
```

The script will:
- Connect to MongoDB
- Fetch and process articles
- Display progress and results
- Automatically close when done

**Example Output:**
```
✅ Success!
📊 Results:
   - Processed: 10 articles
   - Saved: 8 new articles
   - Skipped: 2 duplicates
   - Errors: 0
```

---

### Method 2: Using the API Endpoint

Start the server and make a POST request:

```bash
# In one terminal
cd news-hub-backend
npm run dev

# In another terminal
curl -X POST "http://localhost:5001/api/news/fetch-and-process?limit=10"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "processed": 10,
    "saved": 8,
    "skipped": 2,
    "errors": 0
  },
  "message": "Successfully processed 10 articles, saved 8, skipped 2, errors: 0"
}
```

---

## 📊 Database Schema

Each processed article is saved with:

```typescript
{
  // Core Fields
  title: string,
  coverImage: string,
  publisherName: string,
  publisherLogo: string,
  authorName: string,
  datePosted: Date,

  // AI-Generated Content
  quickSummary: string,        // For front card (1-2 sentences)
  detailedSummary: string,     // For article page (3-4 sentences)
  whyItMatters: string,        // Significance section

  // Metadata
  sourceUrl: string,           // Original article URL (unique)
  originalContent: string,     // Full content for chatbot
  category: ArticleCategory,   // AI, Technology, Startups, etc.

  // Auto-generated
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🤖 AI Chatbot Integration

The chatbot can now have deep conversations about articles because:

1. **Full Context**: Original article content is stored in `originalContent`
2. **Enhanced Endpoint**: `POST /api/chat/:sessionId/response` generates AI responses with article context
3. **Conversation History**: Maintains context across multiple messages

### Example Chatbot Usage

```bash
# 1. Create a chat session for an article
curl -X POST http://localhost:5001/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "articleId": "65f1234567890abcdef12345",
    "articleTitle": "OpenAI Releases GPT-5"
  }'

# Response includes sessionId
# {
#   "sessionId": "abc-123-def-456",
#   ...
# }

# 2. Send a message and get AI response with article context
curl -X POST http://localhost:5001/api/chat/abc-123-def-456/response \
  -H "Content-Type: application/json" \
  -d '{
    "userMessage": "What are the key improvements in GPT-5?"
  }'

# Response includes both user message and AI response
# The AI has full context of the article to answer accurately
```

---

## 🔍 API Endpoints

### 1. Fetch and Process News
**POST** `/api/news/fetch-and-process?limit=10`

Fetches, processes with AI, and saves articles to database.

**Query Parameters:**
- `limit` (optional): Number of articles to process (default: 10)

**Response:**
```json
{
  "success": true,
  "data": {
    "processed": 10,
    "saved": 8,
    "skipped": 2,
    "errors": 0
  }
}
```

---

### 2. Get Saved Articles
**GET** `/api/news/saved?page=1&limit=20&category=AI`

Retrieves processed articles from database.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)
- `category` (optional): Filter by category (AI, Technology, etc.)
- `search` (optional): Full-text search

**Response:**
```json
{
  "success": true,
  "data": {
    "articles": [...],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "pages": 5
    }
  }
}
```

---

### 3. Get Single Article
**GET** `/api/news/article/:id`

Retrieve a specific article by ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "title": "...",
    "quickSummary": "...",
    "detailedSummary": "...",
    "whyItMatters": "...",
    "originalContent": "...",
    ...
  }
}
```

---

### 4. Create Chat Session
**POST** `/api/chat`

Create a new chat session for an article.

**Body:**
```json
{
  "articleId": "65f1234567890abcdef12345",
  "articleTitle": "Article Title",
  "initialMessage": "Tell me more about this" // optional
}
```

---

### 5. Generate AI Response
**POST** `/api/chat/:sessionId/response`

Send a message and get an AI response with full article context.

**Body:**
```json
{
  "userMessage": "What are the implications of this?"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "userMessage": {...},
    "aiResponse": {
      "id": "msg-123",
      "text": "Based on the article, the implications are...",
      "isUser": false,
      "timestamp": "2026-02-23T..."
    },
    "chat": {...}
  }
}
```

---

## 🎨 Frontend Integration

### Display Articles

```javascript
// Fetch processed articles
const response = await fetch('http://localhost:5001/api/news/saved?category=AI&limit=10');
const { data } = await response.json();

// Display in UI
data.articles.map(article => (
  <ArticleCard
    title={article.title}
    quickSummary={article.quickSummary}
    coverImage={article.coverImage}
    publisherName={article.publisherName}
    publisherLogo={article.publisherLogo}
    datePosted={article.datePosted}
  />
));
```

### Article Detail Page

```javascript
// Get full article
const response = await fetch(`http://localhost:5001/api/news/article/${articleId}`);
const { data: article } = await response.json();

// Display
<ArticleDetail
  title={article.title}
  detailedSummary={article.detailedSummary}
  whyItMatters={article.whyItMatters}
  sourceUrl={article.sourceUrl}
/>
```

### Chatbot Interface

```javascript
// Create chat session
const createChat = async (articleId, articleTitle) => {
  const response = await fetch('http://localhost:5001/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ articleId, articleTitle })
  });
  const { data } = await response.json();
  return data.sessionId;
};

// Send message and get AI response
const sendMessage = async (sessionId, userMessage) => {
  const response = await fetch(
    `http://localhost:5001/api/chat/${sessionId}/response`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userMessage })
    }
  );
  const { data } = await response.json();
  return data.aiResponse;
};
```

---

## ⚙️ Configuration

### Environment Variables

Ensure these are set in `news-hub-backend/.env`:

```env
# Required for news fetching
NEWS_API_KEY=your_newsapi_key

# Required for AI processing (at least one)
OPENAI_API_KEY=your_openai_key
GEMINI_API_KEY=your_gemini_key

# Required for database storage
MONGODB_URI=your_mongodb_connection_string
```

### Top Publishers List

To modify the publishers, edit `newsProcessor.service.ts`:

```typescript
const TOP_TECH_PUBLISHERS = [
  'techcrunch',
  'wired',
  'the-verge',
  // Add or remove publishers here
];
```

Find available sources:
```bash
curl "http://localhost:5001/api/news/sources?category=technology"
```

---

## 🔄 Automation

### Schedule Regular Updates

Create a cron job to fetch news regularly:

```bash
# Edit crontab
crontab -e

# Add this line to fetch news every 6 hours
0 */6 * * * cd /path/to/news-hub-backend && npm run fetch:news 10 >> logs/fetch-news.log 2>&1
```

Or use a Node.js scheduler in your application:

```typescript
import cron from 'node-cron';

// Run every 6 hours
cron.schedule('0 */6 * * *', async () => {
  logger.info('Running scheduled news fetch...');
  await newsProcessorService.fetchProcessAndSave(10);
});
```

---

## 📈 Rate Limits & Best Practices

### News API Limits (Free Tier)
- 100 requests/day
- Articles from last 30 days only

**Best Practices:**
- Fetch news 2-4 times per day (not more)
- Process 10-15 articles per fetch
- Duplicate detection prevents redundant storage

### AI API Limits

**OpenAI (Free Tier):**
- 3 RPM (requests per minute)
- Processes ~2-3 articles/minute

**Gemini (Free Tier):**
- 60 RPM
- Processes ~20-30 articles/minute

**Best Practices:**
- Start with 10 articles, increase gradually
- OpenAI is used first, Gemini as fallback
- Built-in retry logic handles rate limits

---

## 🐛 Troubleshooting

### No Articles Fetched

**Problem:** `Fetched 0 articles from News API`

**Solutions:**
1. Check NEWS_API_KEY is valid
2. Verify publishers exist: `curl http://localhost:5001/api/news/sources`
3. Try different search terms in `newsProcessor.service.ts`

---

### AI Processing Fails

**Problem:** `Error processing article with AI`

**Solutions:**
1. Verify API keys: OPENAI_API_KEY or GEMINI_API_KEY
2. Check API quotas in your dashboard
3. Review logs: `tail -f news-hub-backend/logs/error.log`

---

### Articles Not Saving

**Problem:** `Error saving article to database`

**Solutions:**
1. Check MongoDB connection: `curl http://localhost:5001/health`
2. Verify MONGODB_URI in `.env`
3. Check disk space and MongoDB Atlas quotas

---

### Duplicate Articles

**Problem:** `Skipped: 10 duplicates`

**Note:** This is expected! The system uses `sourceUrl` as a unique identifier to prevent duplicates.

To allow re-processing:
```bash
# Clear existing articles
npm run clear:test
```

---

## 📊 Monitoring

### Check Processing Status

```bash
# View logs in real-time
tail -f news-hub-backend/logs/combined.log

# Check errors only
tail -f news-hub-backend/logs/error.log

# Count articles in database
mongosh "your_connection_string" --eval "db.articles.countDocuments()"
```

### Performance Metrics

Average processing time per article:
- News fetching: ~2 seconds
- AI filtering: ~5 seconds (batch)
- AI processing per article: ~10-15 seconds
- Database save: <1 second

**Total:** ~15-20 seconds per article

For 10 articles: ~3-5 minutes

---

## 🎯 Next Steps

1. **Run Initial Fetch**: `npm run fetch:news 10`
2. **Test API**: `curl http://localhost:5001/api/news/saved`
3. **Setup Automation**: Schedule regular fetches
4. **Integrate Frontend**: Connect React components
5. **Test Chatbot**: Create chat sessions and test conversations

---

## 📚 Additional Resources

- [News API Documentation](https://newsapi.org/docs)
- [OpenAI API Docs](https://platform.openai.com/docs)
- [Gemini API Docs](https://ai.google.dev/docs)
- [MongoDB Atlas Guide](https://docs.atlas.mongodb.com/)

---

## 🎉 Success Indicators

You'll know it's working when:

✅ Script completes without errors  
✅ Articles appear in database  
✅ Quick/detailed summaries are generated  
✅ Chatbot responds with article context  
✅ Frontend displays processed articles  

Happy news processing! 🚀
