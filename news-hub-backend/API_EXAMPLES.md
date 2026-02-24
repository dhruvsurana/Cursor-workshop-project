# News Hub API Examples

Quick reference guide with curl examples for all endpoints.

## Base URL

```
http://localhost:5001
```

## 1. Health Check

Check if the API is running.

```bash
curl http://localhost:5001/health
```

**Response:**
```json
{
  "success": true,
  "message": "News Hub API is running",
  "timestamp": "2026-02-23T23:34:48.857Z"
}
```

---

## 2. Search All News

Search for articles using the `/everything` endpoint.

### Example: Search for "Bitcoin"

```bash
curl "http://localhost:5001/api/news/search?q=Bitcoin&pageSize=5&sortBy=popularity"
```

### Example: Search with date range

```bash
curl "http://localhost:5001/api/news/search?q=Tesla&from=2026-02-20&to=2026-02-23&sortBy=publishedAt"
```

### Example: Search specific sources

```bash
curl "http://localhost:5001/api/news/search?sources=bbc-news,cnn&pageSize=10"
```

### All Parameters

- `q` - Keywords to search for
- `sources` - Comma-separated source IDs
- `language` - Language code (e.g., en, es, fr)
- `sortBy` - Sort order: `relevancy`, `popularity`, or `publishedAt`
- `pageSize` - Number of results (max 100)
- `page` - Page number
- `from` - Start date (YYYY-MM-DD)
- `to` - End date (YYYY-MM-DD)

---

## 3. Top Headlines

Get top headlines by country or category.

### Example: US Headlines

```bash
curl "http://localhost:5001/api/news/top-headlines?country=us&pageSize=10"
```

### Example: Technology Category

```bash
curl "http://localhost:5001/api/news/top-headlines?category=technology&pageSize=10"
```

### Example: Business Headlines from Specific Source

```bash
curl "http://localhost:5001/api/news/top-headlines?sources=bloomberg&pageSize=5"
```

### All Parameters

- `country` - 2-letter country code (us, gb, ca, etc.)
- `category` - Category: `business`, `entertainment`, `general`, `health`, `science`, `sports`, `technology`
- `sources` - Comma-separated source IDs
- `q` - Keywords
- `pageSize` - Number of results
- `page` - Page number

**Note:** You can't combine `country`/`category` with `sources`.

---

## 4. Get News Sources

Get available news sources.

### Example: All Sources

```bash
curl "http://localhost:5001/api/news/sources"
```

### Example: Technology Sources in English

```bash
curl "http://localhost:5001/api/news/sources?category=technology&language=en"
```

### Example: US Business Sources

```bash
curl "http://localhost:5001/api/news/sources?country=us&category=business"
```

### All Parameters

- `category` - Filter by category
- `language` - Filter by language
- `country` - Filter by country

---

## 5. Pre-configured Endpoints

Convenient endpoints for common queries.

### Apple News (Today, Sorted by Popularity)

```bash
curl "http://localhost:5001/api/news/apple"
```

### US Top Headlines

```bash
curl "http://localhost:5001/api/news/us-headlines"
```

### BBC News

```bash
curl "http://localhost:5001/api/news/bbc"
```

---

## 6. Save Article (Requires MongoDB)

Save an article to the database.

```bash
curl -X POST http://localhost:5001/api/news/save \
  -H "Content-Type: application/json" \
  -d '{
    "source": {
      "id": "bbc-news",
      "name": "BBC News"
    },
    "author": "John Doe",
    "title": "Breaking News: Important Event",
    "description": "This is a description of the event.",
    "url": "https://example.com/article",
    "urlToImage": "https://example.com/image.jpg",
    "publishedAt": "2026-02-23T12:00:00Z",
    "content": "Full article content here...",
    "category": "technology"
  }'
```

---

## 7. Get Saved Articles (Requires MongoDB)

Retrieve saved articles with pagination and filters.

### Example: Get All Saved Articles

```bash
curl "http://localhost:5001/api/news/saved?page=1&limit=20"
```

### Example: Filter by Category

```bash
curl "http://localhost:5001/api/news/saved?category=technology&page=1&limit=10"
```

### Example: Search Saved Articles

```bash
curl "http://localhost:5001/api/news/saved?search=tesla&page=1&limit=10"
```

### All Parameters

- `page` - Page number (default: 1)
- `limit` - Results per page (default: 20)
- `category` - Filter by category
- `search` - Full-text search

---

## 8. Delete Saved Article (Requires MongoDB)

Delete an article by ID.

```bash
curl -X DELETE http://localhost:5001/api/news/saved/507f1f77bcf86cd799439011
```

---

## 9. AI Summarization (Requires Gemini API)

Summarize an article using AI.

```bash
curl -X POST http://localhost:5001/api/news/summarize \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Tesla Announces New Electric Vehicle Model",
    "content": "Tesla CEO Elon Musk announced today that the company will be releasing a new electric vehicle model next year. The new model, which is expected to be more affordable than previous Tesla models, is part of the company'\''s effort to make electric vehicles accessible to a wider range of consumers. The vehicle will feature the latest in autonomous driving technology and have a range of over 400 miles on a single charge. Industry analysts believe this could be a game-changer for the electric vehicle market."
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "summary": "Tesla is launching a more affordable EV next year with advanced autonomous features and a 400+ mile range. Analysts predict this could transform the EV market by making electric vehicles more accessible to mainstream consumers."
  }
}
```

---

## 10. Analyze Multiple Articles (Requires Gemini API)

Analyze common themes across multiple articles.

```bash
curl -X POST http://localhost:5001/api/news/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "articles": [
      {
        "title": "Tesla Stock Rises on New Model Announcement",
        "description": "Tesla shares jumped 5% following the announcement of a new affordable electric vehicle model."
      },
      {
        "title": "Electric Vehicle Sales Surge in Q1",
        "description": "Electric vehicle sales increased 40% compared to last year, driven by new model releases and government incentives."
      },
      {
        "title": "Ford Invests Billions in EV Production",
        "description": "Ford announces $5 billion investment in electric vehicle manufacturing facilities."
      }
    ]
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "analysis": "Common Themes:\n1. Electric vehicle market growth\n2. Major automaker investments\n3. Competitive pricing strategies\n\nSentiment: Positive\n\nKey Insights: The EV industry is experiencing rapid expansion with traditional automakers competing with Tesla..."
  }
}
```

---

## 11. Generate News Insights (Requires Gemini API)

Get AI-powered insights from recent news.

```bash
curl -X POST http://localhost:5001/api/news/insights \
  -H "Content-Type: application/json" \
  -d '{
    "articles": [
      {
        "title": "Apple Announces New iPhone Features",
        "description": "Apple reveals AI-powered features for the next iPhone.",
        "source": "TechCrunch"
      },
      {
        "title": "Google Launches New AI Assistant",
        "description": "Google introduces enhanced AI capabilities in its assistant.",
        "source": "The Verge"
      },
      {
        "title": "Microsoft Expands AI Services",
        "description": "Microsoft announces new AI tools for enterprise customers.",
        "source": "ZDNet"
      }
    ]
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "insights": "Top Trending Topics:\n1. AI Integration in Consumer Products\n2. Tech Giants' AI Competition\n3. Enterprise AI Solutions\n\nNotable Developments: Major tech companies are racing to integrate AI into their products...\n\nEmerging Patterns: Consumer-facing AI features are becoming a key differentiator..."
  }
}
```

---

## Using jq for Pretty JSON

Install jq for better JSON formatting:

```bash
# macOS
brew install jq

# Ubuntu/Debian
sudo apt-get install jq
```

### Examples with jq

**Get only titles and sources:**

```bash
curl -s "http://localhost:5001/api/news/us-headlines?pageSize=5" | \
  jq '.data.articles[] | {title, source: .source.name}'
```

**Count total results:**

```bash
curl -s "http://localhost:5001/api/news/search?q=bitcoin" | \
  jq '.data.totalResults'
```

**Extract specific fields:**

```bash
curl -s "http://localhost:5001/api/news/top-headlines?category=technology&pageSize=3" | \
  jq '.data.articles[] | {title, author, publishedAt}'
```

---

## Rate Limits

### News API (Free Tier)
- **Requests**: 100 per day
- **Response**: Articles from last 30 days

### Gemini API
- Check your Google Cloud Console for current quotas
- Default: 60 requests per minute

---

## Error Responses

### 400 Bad Request

```json
{
  "success": false,
  "error": "Title and content are required"
}
```

### 404 Not Found

```json
{
  "success": false,
  "error": "Article not found"
}
```

### 500 Internal Server Error

```json
{
  "success": false,
  "error": "Failed to fetch news"
}
```

---

## Testing Workflow

1. **Start with Health Check**
   ```bash
   curl http://localhost:5001/health
   ```

2. **Get Some Headlines**
   ```bash
   curl "http://localhost:5001/api/news/us-headlines?pageSize=3"
   ```

3. **Search for Specific Topic**
   ```bash
   curl "http://localhost:5001/api/news/search?q=artificial+intelligence&pageSize=5"
   ```

4. **Get Sources**
   ```bash
   curl "http://localhost:5001/api/news/sources?category=technology"
   ```

5. **Try AI Features** (once Gemini is set up)
   ```bash
   curl -X POST http://localhost:5001/api/news/summarize \
     -H "Content-Type: application/json" \
     -d '{"title":"Test","content":"Content to summarize..."}'
   ```

---

## Tips

1. **Use descriptive queries** - "machine learning" instead of just "AI"
2. **Combine filters** - Use pageSize, sortBy, and date ranges together
3. **Cache responses** - Implement caching to avoid rate limits
4. **Handle errors** - Always check the `success` field
5. **Monitor usage** - Track your API call count
