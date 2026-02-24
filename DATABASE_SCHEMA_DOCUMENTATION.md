# Database Schema Documentation

**Database**: news_hub  
**MongoDB Atlas**: Connected ✅  
**Last Updated**: February 23, 2026

---

## 📊 Collections Overview

The News Hub database consists of two main collections:

1. **Articles** - Stores news articles with AI-processed content
2. **Chats** - Manages conversation sessions related to articles

---

## 1️⃣ Articles Collection (`articles`)

### Schema Structure

```typescript
{
  // Core Fields (Required)
  title: String,              // Article headline
  coverImage: String,         // URL to cover image
  publisherName: String,      // Name of the publisher
  publisherLogo: String,      // URL to publisher logo
  authorName: String,         // Article author's name
  datePosted: Date,          // Publication date

  // AI-Processed Content (Required)
  quickSummary: String,       // Brief summary (1-2 sentences)
  detailedSummary: String,    // Comprehensive summary
  whyItMatters: String,       // Significance and impact

  // Metadata (Required)
  sourceUrl: String,          // Original article URL (unique)
  originalContent: String,    // Full article text
  category: String,           // Article category (enum)

  // Auto-generated
  createdAt: Date,           // Record creation timestamp
  updatedAt: Date            // Last update timestamp
}
```

### Category Enum

```typescript
enum ArticleCategory {
  AI = 'AI',
  TECHNOLOGY = 'Technology',
  STARTUPS = 'Startups',
  FUNDING = 'Funding',
  MACHINE_LEARNING = 'Machine Learning'
}
```

### Indexes

| Index Name | Fields | Type | Purpose |
|------------|--------|------|---------|
| `_id_` | `_id` | Single | Default MongoDB index |
| `title_1` | `title` | Single | Quick title lookup |
| `datePosted_1` | `datePosted` | Single | Date-based queries |
| `sourceUrl_1` | `sourceUrl` | Unique | Prevent duplicates |
| `category_1` | `category` | Single | Category filtering |
| `category_1_datePosted_-1` | `category, datePosted` | Compound | Category + date queries |
| `category_1_createdAt_-1` | `category, createdAt` | Compound | Category + creation time |

### Validation Rules

1. **Required Fields**: All core fields, AI content, and metadata are required
2. **URL Validation**: `coverImage`, `publisherLogo`, and `sourceUrl` must be valid URLs
3. **Category Constraint**: Must be one of the enum values
4. **Unique Constraint**: `sourceUrl` must be unique across all articles

### Example Document

```json
{
  "_id": "699ced7ff24021e8593b8bd5",
  "title": "AI Breakthrough: New Model Achieves Human-Level Performance",
  "coverImage": "https://example.com/images/ai-breakthrough.jpg",
  "publisherName": "TechCrunch",
  "publisherLogo": "https://example.com/logos/techcrunch.png",
  "authorName": "John Doe",
  "datePosted": "2026-02-24T00:14:55.438Z",
  "quickSummary": "Revolutionary AI model demonstrates human-level reasoning capabilities.",
  "detailedSummary": "Researchers have unveiled a new AI model...",
  "whyItMatters": "This advancement could accelerate AI adoption...",
  "sourceUrl": "https://example.com/article-1771892095438",
  "originalContent": "Full article content goes here...",
  "category": "AI",
  "createdAt": "2026-02-24T00:14:55.450Z",
  "updatedAt": "2026-02-24T00:14:55.450Z"
}
```

---

## 2️⃣ Chat Collection (`chats`)

### Schema Structure

```typescript
{
  // Session Management (Required)
  sessionId: String,          // Unique session identifier (UUID)
  articleId: ObjectId,        // Reference to Articles collection

  // Messages Array
  messages: [{
    id: String,              // Unique message ID (UUID)
    text: String,            // Message content
    isUser: Boolean,         // true = user, false = AI
    timestamp: Date          // Message timestamp
  }],

  // Metadata (Required)
  articleTitle: String,      // Cached article title

  // Auto-generated
  createdAt: Date,           // Session creation timestamp
  updatedAt: Date            // Last message timestamp
}
```

### Message Schema

Each message in the `messages` array has:

```typescript
{
  id: String,          // UUID v4
  text: String,        // Message content (required)
  isUser: Boolean,     // User flag (required)
  timestamp: Date      // Message time (default: now)
}
```

### Indexes

| Index Name | Fields | Type | Purpose |
|------------|--------|------|---------|
| `_id_` | `_id` | Single | Default MongoDB index |
| `sessionId_1` | `sessionId` | Single | Quick session lookup |
| `articleId_1` | `articleId` | Single | Article-based queries |
| `sessionId_1_createdAt_-1` | `sessionId, createdAt` | Compound | Session retrieval |
| `articleId_1_createdAt_-1` | `articleId, createdAt` | Compound | Article chat history |
| `updatedAt_-1` | `updatedAt` | Single | Recent chats |

### Features

- **Persistent Sessions**: Chat history preserved across page reloads
- **Article Linking**: Each chat tied to a specific article
- **Conversation History**: Complete message thread stored
- **User/AI Distinction**: Clear identification of message source

### Example Document

```json
{
  "_id": "699ced80f24021e8593b8bdd",
  "sessionId": "4e67a686-ecf4-49fb-b0f5-cca048e72425",
  "articleId": "699ced7ff24021e8593b8bd5",
  "articleTitle": "AI Breakthrough: New Model Achieves Human-Level Performance",
  "messages": [
    {
      "id": "575b3aba-f645-482c-a0a0-1c6cd27d76b8",
      "text": "What are the main implications of this AI breakthrough?",
      "isUser": true,
      "timestamp": "2026-02-24T00:14:56.113Z"
    },
    {
      "id": "17c68e04-06c4-46f5-90a9-b7b0479703f0",
      "text": "This breakthrough has several key implications...",
      "isUser": false,
      "timestamp": "2026-02-24T00:14:56.113Z"
    }
  ],
  "createdAt": "2026-02-24T00:14:56.119Z",
  "updatedAt": "2026-02-24T00:14:56.119Z"
}
```

---

## 🔌 API Endpoints

### Articles Endpoints

#### Get Saved Articles
```bash
GET /api/news/saved?page=1&limit=20&category=AI&search=breakthrough

Response:
{
  "success": true,
  "data": {
    "articles": [...],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 4,
      "pages": 1
    }
  }
}
```

#### Save Article
```bash
POST /api/news/save
Content-Type: application/json

{
  "title": "Article Title",
  "coverImage": "https://...",
  "publisherName": "Publisher",
  "publisherLogo": "https://...",
  "authorName": "Author Name",
  "datePosted": "2026-02-24T00:00:00Z",
  "quickSummary": "Quick summary...",
  "detailedSummary": "Detailed summary...",
  "whyItMatters": "Why it matters...",
  "sourceUrl": "https://unique-url.com",
  "originalContent": "Full content...",
  "category": "AI"
}
```

#### Delete Article
```bash
DELETE /api/news/saved/:articleId
```

---

### Chat Endpoints

#### Create Chat Session
```bash
POST /api/chats
Content-Type: application/json

{
  "articleId": "699ced7ff24021e8593b8bd5",
  "articleTitle": "AI Breakthrough...",
  "initialMessage": "What is this about?" // Optional
}

Response:
{
  "success": true,
  "data": {
    "sessionId": "uuid-here",
    "articleId": "...",
    "articleTitle": "...",
    "messages": [],
    ...
  }
}
```

#### Add Message to Chat
```bash
POST /api/chats/:sessionId/message
Content-Type: application/json

{
  "text": "Your message here",
  "isUser": true
}

Response:
{
  "success": true,
  "data": {
    "chat": {...},
    "newMessage": {
      "id": "uuid",
      "text": "...",
      "isUser": true,
      "timestamp": "..."
    }
  }
}
```

#### Get Chat by Session ID
```bash
GET /api/chats/session/:sessionId

Response:
{
  "success": true,
  "data": {
    "sessionId": "...",
    "articleId": {...},  // Populated article
    "messages": [...],
    ...
  }
}
```

#### Get Chats by Article
```bash
GET /api/chats/article/:articleId?page=1&limit=10

Response:
{
  "success": true,
  "data": {
    "chats": [...],
    "pagination": {...}
  }
}
```

#### Get Recent Chats
```bash
GET /api/chats/recent?page=1&limit=10

Response:
{
  "success": true,
  "data": {
    "chats": [...],  // With populated articleId
    "pagination": {...}
  }
}
```

#### Delete Chat Session
```bash
DELETE /api/chats/:sessionId

Response:
{
  "success": true,
  "message": "Chat session deleted successfully"
}
```

---

## 🛠️ Management Scripts

### Run Schema Migration
```bash
cd news-hub-backend
npm run migrate
```
Drops old collections and creates new ones with proper indexes.

### Test Schema
```bash
npm run test:schema
```
Creates sample data and verifies all features work correctly.

### Clear Test Data
```bash
npm run clear:test
```
Removes all test articles and chats from the database.

---

## 📈 Current Database Status

### Sample Data (Test Environment)

- **Total Articles**: 4
  - 1 AI article
  - 1 Technology article
  - 1 Startups article  
  - 1 Funding article

- **Total Chats**: 1
  - 1 chat session with 2 messages

### Indexes Status

✅ **Articles Collection**: 7 indexes  
✅ **Chats Collection**: 6 indexes  
✅ All indexes optimized for performance

---

## 🔒 Data Integrity

### Constraints

1. **Unique URLs**: `sourceUrl` prevents duplicate articles
2. **Required Fields**: All essential fields must be provided
3. **Category Validation**: Only accepts predefined categories
4. **URL Format**: All URLs validated with regex
5. **Reference Integrity**: `articleId` in chats must reference valid articles

### Validation

- URL fields: Must match `^https?:\/\/.+\..+` pattern
- Category: Must be one of 5 predefined values
- All required fields: Cannot be null or empty
- SessionId: Must be valid UUID v4

---

## 🚀 Performance Optimization

### Index Strategy

1. **Single Indexes**: Fast lookups for frequently queried fields
2. **Compound Indexes**: Optimized for multi-field queries
3. **Unique Indexes**: Ensure data integrity
4. **Sort Optimization**: Indexes support descending date sorts

### Query Patterns

**Optimized Queries:**
- Get articles by category + date
- Get recent chats for an article
- Find chat by session ID
- Prevent duplicate articles

**Index Coverage:**
- All common query patterns covered
- No table scans for typical operations
- Efficient pagination support

---

## 📝 Migration Notes

### Changes from Previous Schema

**Articles Collection:**
- ✅ Added: `coverImage`, `publisherLogo`, AI summaries
- ✅ Changed: `url` → `sourceUrl` (better naming)
- ✅ Removed: Old News API specific fields
- ✅ Updated: Category enum with new values
- ✅ Enhanced: Validation rules and constraints

**New Collection:**
- ✅ Created: `chats` collection for conversation management
- ✅ Implemented: Session-based chat system
- ✅ Added: Message threading capability

### Breaking Changes

⚠️ **Important**: The Article schema has been completely redesigned. Old articles are incompatible with the new schema.

**Solution**: Run `npm run migrate` to drop old data and start fresh.

---

## ✅ Verification Checklist

- [x] Articles collection created
- [x] Chat collection created  
- [x] All indexes created successfully
- [x] Sample data inserted
- [x] Queries tested and working
- [x] API endpoints functional
- [x] Data validation working
- [x] Reference integrity enforced

---

## 📞 Support

### Scripts Available

```bash
npm run migrate      # Migrate to new schema
npm run test:schema  # Test schema with sample data
npm run clear:test   # Clear test data
npm run dev          # Start development server
```

### MongoDB Connection

- **Database**: news_hub
- **Status**: ✅ Connected
- **Collections**: articles, chats
- **Documents**: 5 total (4 articles + 1 chat)

---

**Schema Version**: 2.0  
**Documentation Updated**: February 23, 2026  
**Status**: ✅ Production Ready
