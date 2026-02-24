# Testing Guide - Real News Integration

## Quick Test Checklist

Follow these steps to verify everything is working correctly.

---

## 🔧 Prerequisites

Make sure you have:

✅ MongoDB running and connected  
✅ NEWS_API_KEY in `.env`  
✅ OPENAI_API_KEY or GEMINI_API_KEY in `.env`  
✅ Backend server ready

---

## 📝 Step-by-Step Testing

### 1. Health Check

First, verify the server is running:

```bash
curl http://localhost:5001/health
```

**Expected Response:**
```json
{
  "status": "ok",
  "message": "News Hub API is running",
  "timestamp": "2026-02-23T..."
}
```

---

### 2. Test News Fetching (Without Processing)

Verify News API connection:

```bash
curl "http://localhost:5001/api/news/search?q=AI&pageSize=3"
```

**Expected:** 3 AI-related articles from News API

---

### 3. Fetch and Process News (Main Feature)

#### Option A: Using the Script (Recommended)

```bash
cd news-hub-backend
npm run fetch:news 5
```

**What to Look For:**
```
✅ Success!
📊 Results:
   - Processed: 5 articles
   - Saved: 4 new articles
   - Skipped: 1 duplicates
   - Errors: 0
```

#### Option B: Using the API

Start the server in one terminal:
```bash
cd news-hub-backend
npm run dev
```

In another terminal:
```bash
curl -X POST "http://localhost:5001/api/news/fetch-and-process?limit=5"
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "processed": 5,
    "saved": 4,
    "skipped": 1,
    "errors": 0
  },
  "message": "Successfully processed 5 articles..."
}
```

---

### 4. Verify Articles in Database

Check saved articles:

```bash
curl "http://localhost:5001/api/news/saved?limit=5"
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "articles": [
      {
        "_id": "...",
        "title": "OpenAI Announces GPT-5...",
        "quickSummary": "OpenAI unveils GPT-5 with...",
        "detailedSummary": "OpenAI has officially announced...",
        "whyItMatters": "This represents a significant leap...",
        "publisherName": "TechCrunch",
        "category": "AI",
        "datePosted": "2026-02-23T..."
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 5,
      "total": 4,
      "pages": 1
    }
  }
}
```

**Verify Each Article Has:**
- ✅ `quickSummary` (1-2 sentences)
- ✅ `detailedSummary` (3-4 sentences)
- ✅ `whyItMatters` (significance)
- ✅ `originalContent` (full article text)
- ✅ `category` (AI, Technology, etc.)

---

### 5. Test Category Filtering

```bash
curl "http://localhost:5001/api/news/saved?category=AI&limit=10"
```

**Expected:** Only articles with category "AI"

---

### 6. Get Single Article

First, get an article ID from the saved articles, then:

```bash
curl "http://localhost:5001/api/news/article/YOUR_ARTICLE_ID"
```

**Expected:** Full article details including all summaries

---

### 7. Test Chatbot Integration

#### Step 1: Create Chat Session

```bash
curl -X POST http://localhost:5001/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "articleId": "YOUR_ARTICLE_ID",
    "articleTitle": "Article Title Here"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "sessionId": "abc-123-def-456",
    "articleId": "...",
    "articleTitle": "...",
    "messages": []
  }
}
```

**Save the `sessionId` for next step!**

---

#### Step 2: Send Message and Get AI Response

```bash
curl -X POST http://localhost:5001/api/chat/YOUR_SESSION_ID/response \
  -H "Content-Type: application/json" \
  -d '{
    "userMessage": "What are the key points of this article?"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "userMessage": {
      "id": "...",
      "text": "What are the key points of this article?",
      "isUser": true,
      "timestamp": "..."
    },
    "aiResponse": {
      "id": "...",
      "text": "Based on the article, the key points are: 1) ...",
      "isUser": false,
      "timestamp": "..."
    }
  }
}
```

**Verify:**
- ✅ AI response is relevant to the article
- ✅ AI has context from the original content
- ✅ Response is informative and accurate

---

#### Step 3: Continue Conversation

```bash
curl -X POST http://localhost:5001/api/chat/YOUR_SESSION_ID/response \
  -H "Content-Type: application/json" \
  -d '{
    "userMessage": "Can you explain this in simpler terms?"
  }'
```

**Verify:**
- ✅ AI maintains conversation context
- ✅ Refers back to previous messages
- ✅ Still relevant to the article

---

### 8. Test Search

```bash
curl "http://localhost:5001/api/news/saved?search=artificial%20intelligence"
```

**Expected:** Articles matching the search term

---

### 9. Test Pagination

```bash
# Page 1
curl "http://localhost:5001/api/news/saved?page=1&limit=2"

# Page 2
curl "http://localhost:5001/api/news/saved?page=2&limit=2"
```

**Verify:**
- Different articles on different pages
- Pagination data is correct

---

## 🎯 Success Criteria

### ✅ All Systems Working If:

1. **News Fetching**
   - Articles fetched from top tech publishers
   - No API key errors

2. **AI Processing**
   - Quick summaries generated (1-2 sentences)
   - Detailed summaries generated (3-4 sentences)
   - "Why it matters" sections present
   - Categories automatically assigned

3. **Database**
   - Articles saved without errors
   - Duplicates detected and skipped
   - Full-text search works
   - Category filtering works

4. **Chatbot**
   - Chat sessions created successfully
   - AI responds with article context
   - Conversation history maintained
   - Responses are relevant and accurate

---

## 🐛 Common Issues & Solutions

### Issue: "NEWS_API_KEY is not defined"

**Solution:**
```bash
cd news-hub-backend
cat .env | grep NEWS_API_KEY
# If empty, add: NEWS_API_KEY=your_key_here
```

---

### Issue: "No articles fetched"

**Possible Causes:**
1. Invalid News API key
2. Rate limit exceeded (100/day on free tier)
3. Publishers not available

**Solutions:**
```bash
# Check available sources
curl "http://localhost:5001/api/news/sources?category=technology"

# Try manual search
curl "http://localhost:5001/api/news/search?q=technology&pageSize=5"
```

---

### Issue: "AI processing failed"

**Possible Causes:**
1. Missing API keys
2. Rate limits
3. Invalid API key

**Solutions:**
```bash
# Check API keys
cd news-hub-backend
grep "API_KEY" .env

# Test OpenAI directly
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer YOUR_OPENAI_KEY"

# Test Gemini directly
curl "https://generativelanguage.googleapis.com/v1beta/models?key=YOUR_GEMINI_KEY"
```

---

### Issue: "MongoDB connection failed"

**Solutions:**
```bash
# Check health endpoint
curl http://localhost:5001/health

# Should show MongoDB status
# If "disconnected", check:
# 1. IP whitelist in MongoDB Atlas
# 2. Connection string in .env
# 3. Internet connection
```

---

### Issue: "All articles skipped as duplicates"

**This is Normal!** Articles use `sourceUrl` as unique identifier.

**To Test Again:**
```bash
# Option 1: Clear test data
cd news-hub-backend
npm run clear:test

# Option 2: Wait for new articles to be published
# (check back in a few hours)
```

---

## 📊 Performance Benchmarks

### Expected Processing Times

| Operation | Time |
|-----------|------|
| Fetch news from API | ~2 seconds |
| AI filter 20 articles | ~5 seconds |
| Process single article | ~10-15 seconds |
| Save to database | <1 second |
| **Total for 10 articles** | **~3-5 minutes** |

**Note:** Times may vary based on:
- API response times
- AI model selection (Gemini is faster)
- Network speed
- Database location

---

## 📈 Monitoring During Processing

### Watch Logs in Real-Time

```bash
cd news-hub-backend
tail -f logs/combined.log
```

**What to Look For:**
```
[info]: Starting news fetch and processing...
[info]: Fetched 50 articles from News API
[info]: Filtered to 10 relevant articles
[info]: Processing article: OpenAI Announces GPT-5
[info]: Successfully processed: OpenAI Announces GPT-5
[info]: Saved article: OpenAI Announces GPT-5
...
[info]: News processing pipeline completed
```

---

### Error Monitoring

```bash
tail -f logs/error.log
```

**Should be Empty!** If not:
- Check API keys
- Verify rate limits
- Review error messages

---

## 🎉 Final Verification

Run this complete test sequence:

```bash
# 1. Fetch and process
curl -X POST "http://localhost:5001/api/news/fetch-and-process?limit=5"

# Wait for processing to complete (~1-2 minutes)

# 2. Check saved articles
curl "http://localhost:5001/api/news/saved?limit=5" | jq '.data.articles[] | {title, quickSummary, category}'

# 3. Get first article ID
ARTICLE_ID=$(curl -s "http://localhost:5001/api/news/saved?limit=1" | jq -r '.data.articles[0]._id')

# 4. Create chat
SESSION_ID=$(curl -s -X POST http://localhost:5001/api/chat \
  -H "Content-Type: application/json" \
  -d "{\"articleId\": \"$ARTICLE_ID\", \"articleTitle\": \"Test\"}" \
  | jq -r '.data.sessionId')

# 5. Test chatbot
curl -X POST "http://localhost:5001/api/chat/$SESSION_ID/response" \
  -H "Content-Type: application/json" \
  -d '{"userMessage": "Summarize this article"}' \
  | jq '.data.aiResponse.text'
```

---

## 📚 What's Next?

After successful testing:

1. **Integrate with Frontend**
   - Connect React components
   - Display articles with summaries
   - Implement chatbot UI

2. **Schedule Regular Updates**
   - Set up cron job
   - Fetch news 2-4 times daily
   - Monitor for errors

3. **Optimize Performance**
   - Adjust batch sizes
   - Fine-tune AI prompts
   - Cache frequently accessed data

4. **Monitor Usage**
   - Track API quotas
   - Monitor database size
   - Review logs regularly

---

## ✅ Test Complete!

If all tests pass, your system is ready for production use! 🚀

For more details, see:
- `NEWS_PROCESSOR_GUIDE.md` - Complete feature documentation
- `README.md` - General project overview
- Backend logs for troubleshooting
