# Quick Reference - Real News Integration

## 🚀 Quick Start

```bash
# 1. Fetch and process 10 articles
cd news-hub-backend
npm run fetch:news 10

# 2. View results
curl "http://localhost:5001/api/news/saved?limit=10"
```

---

## 📝 Essential Commands

### Fetch News

```bash
# Default (10 articles)
npm run fetch:news

# Custom amount
npm run fetch:news 15
```

### Server Management

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Database

```bash
# Clear test data
npm run clear:test

# Run schema migration
npm run migrate
```

---

## 🔗 Key API Endpoints

### News Processing

```bash
# Fetch and process news
POST /api/news/fetch-and-process?limit=10

# Get saved articles
GET /api/news/saved?category=AI&page=1&limit=20

# Get single article
GET /api/news/article/:id

# Search articles
GET /api/news/saved?search=artificial+intelligence
```

### Chatbot

```bash
# Create chat session
POST /api/chat
Body: { "articleId": "...", "articleTitle": "..." }

# Generate AI response
POST /api/chat/:sessionId/response
Body: { "userMessage": "What is this about?" }

# Get chat history
GET /api/chat/session/:sessionId
```

---

## 🧪 Quick Tests

### Test 1: Fetch News

```bash
curl -X POST "http://localhost:5001/api/news/fetch-and-process?limit=5"
```

### Test 2: View Articles

```bash
curl "http://localhost:5001/api/news/saved?limit=5" | jq
```

### Test 3: Get Article

```bash
# Replace ARTICLE_ID with actual ID
curl "http://localhost:5001/api/news/article/ARTICLE_ID" | jq
```

### Test 4: Test Chatbot

```bash
# 1. Create session
curl -X POST http://localhost:5001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"articleId": "ARTICLE_ID", "articleTitle": "Test"}'

# 2. Send message (replace SESSION_ID)
curl -X POST "http://localhost:5001/api/chat/SESSION_ID/response" \
  -H "Content-Type: application/json" \
  -d '{"userMessage": "Explain this article"}' | jq
```

---

## 🔧 Environment Variables

```env
# Required
NEWS_API_KEY=your_key
MONGODB_URI=your_connection_string

# At least one required
OPENAI_API_KEY=your_key
GEMINI_API_KEY=your_key
```

---

## 📊 Expected Output

### Successful Processing

```
✅ Success!
📊 Results:
   - Processed: 10 articles
   - Saved: 8 new articles
   - Skipped: 2 duplicates
   - Errors: 0
```

### Article Response

```json
{
  "title": "OpenAI Announces GPT-5",
  "quickSummary": "OpenAI unveils GPT-5 with breakthrough capabilities...",
  "detailedSummary": "OpenAI has officially announced the release of GPT-5...",
  "whyItMatters": "This represents a significant leap in AI capabilities...",
  "category": "AI",
  "publisherName": "TechCrunch"
}
```

---

## 🐛 Quick Troubleshooting

### Check Health

```bash
curl http://localhost:5001/health
```

### View Logs

```bash
# All logs
tail -f logs/combined.log

# Errors only
tail -f logs/error.log
```

### Common Fixes

```bash
# Restart server
cd news-hub-backend
npm run dev

# Clear duplicates
npm run clear:test

# Check API keys
cat .env | grep API_KEY
```

---

## 📁 Important Files

- **`src/services/newsProcessor.service.ts`** - Main processing logic
- **`src/scripts/fetch-news.ts`** - CLI script
- **`.env`** - API keys and config
- **`logs/`** - Application logs

---

## 📚 Full Documentation

- **`IMPLEMENTATION_SUMMARY.md`** - Complete overview
- **`NEWS_PROCESSOR_GUIDE.md`** - Detailed feature guide
- **`TESTING_GUIDE.md`** - Step-by-step testing
- **`README.md`** - Project setup

---

## 🎯 Top Tech Publishers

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

---

## ⏱️ Processing Time

- **Single article:** ~15 seconds
- **10 articles:** ~3-5 minutes
- **Includes:** Fetch, AI filtering, summarization, categorization, storage

---

## 🎉 Quick Win

Get your first articles in 3 steps:

```bash
# 1. Start server
cd news-hub-backend && npm run dev

# 2. Open new terminal, fetch news
cd news-hub-backend && npm run fetch:news 5

# 3. View results
curl "http://localhost:5001/api/news/saved" | jq
```

---

**That's it! You're ready to go! 🚀**
