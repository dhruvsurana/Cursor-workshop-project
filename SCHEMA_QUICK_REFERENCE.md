# Database Schema - Quick Reference

**Quick access guide for developers** 🚀

---

## 📋 Article Schema

```typescript
{
  title: String ✅
  coverImage: String (URL) ✅
  publisherName: String ✅
  publisherLogo: String (URL) ✅
  authorName: String ✅
  datePosted: Date ✅
  quickSummary: String ✅
  detailedSummary: String ✅
  whyItMatters: String ✅
  sourceUrl: String (URL, unique) ✅
  originalContent: String ✅
  category: 'AI' | 'Technology' | 'Startups' | 'Funding' | 'Machine Learning' ✅
  createdAt: Date (auto)
  updatedAt: Date (auto)
}
```

---

## 💬 Chat Schema

```typescript
{
  sessionId: String (UUID) ✅
  articleId: ObjectId (ref: Article) ✅
  articleTitle: String ✅
  messages: [{
    id: String (UUID) ✅
    text: String ✅
    isUser: Boolean ✅
    timestamp: Date ✅
  }]
  createdAt: Date (auto)
  updatedAt: Date (auto)
}
```

---

## 🔌 API Endpoints

### Articles
```bash
GET    /api/news/saved?page=1&limit=20&category=AI&search=text
POST   /api/news/save
DELETE /api/news/saved/:id
```

### Chats
```bash
POST   /api/chats
POST   /api/chats/:sessionId/message
GET    /api/chats/session/:sessionId
GET    /api/chats/article/:articleId
GET    /api/chats/recent
DELETE /api/chats/:sessionId
```

---

## 🛠️ Management Scripts

```bash
npm run migrate      # Reset database with new schema
npm run test:schema  # Create sample data & test
npm run clear:test   # Remove all test data
```

---

## 📊 Sample Article Request

```bash
curl -X POST http://localhost:5001/api/news/save \
  -H "Content-Type: application/json" \
  -d '{
    "title": "AI Revolution in Healthcare",
    "coverImage": "https://example.com/image.jpg",
    "publisherName": "TechCrunch",
    "publisherLogo": "https://example.com/logo.png",
    "authorName": "Jane Smith",
    "datePosted": "2026-02-24T00:00:00Z",
    "quickSummary": "AI transforms medical diagnostics",
    "detailedSummary": "New AI system achieves 99% accuracy...",
    "whyItMatters": "Could save thousands of lives annually",
    "sourceUrl": "https://example.com/unique-article",
    "originalContent": "Full article text...",
    "category": "AI"
  }'
```

---

## 💬 Sample Chat Request

```bash
# Create chat
curl -X POST http://localhost:5001/api/chats \
  -H "Content-Type: application/json" \
  -d '{
    "articleId": "699ced7ff24021e8593b8bd5",
    "articleTitle": "AI Revolution",
    "initialMessage": "Tell me more about this"
  }'

# Add message
curl -X POST http://localhost:5001/api/chats/SESSION_ID/message \
  -H "Content-Type: application/json" \
  -d '{
    "text": "What are the key points?",
    "isUser": true
  }'
```

---

## ✅ Validation Rules

**Articles:**
- All fields required except auto-generated
- URLs must be valid HTTP/HTTPS
- Category must be one of 5 enum values
- sourceUrl must be unique

**Chats:**
- sessionId, articleId, articleTitle required
- Each message needs: id, text, isUser, timestamp
- articleId must reference existing article

---

## 📖 Full Documentation

- **Complete Schema**: `DATABASE_SCHEMA_DOCUMENTATION.md`
- **Setup Guide**: `DATABASE_SCHEMA_SETUP_COMPLETE.md`
- **Code**: `src/models/Article.ts`, `src/models/Chat.ts`

---

**Server**: http://localhost:5001  
**Status**: ✅ Operational  
**Sample Data**: ✅ Available (4 articles, 1 chat)
