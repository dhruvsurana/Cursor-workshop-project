# News Hub Setup Guide

## Overview

You have successfully set up a full-stack News Hub application with:

- **Frontend**: React + Vite + TypeScript + shadcn/ui (in `news-hub-front/`)
- **Backend**: Node.js + Express + TypeScript (in `news-hub-backend/`)
- **Database**: MongoDB Atlas
- **APIs**: News API, Google Gemini AI

## Current Status

✅ **Backend Server**: Running on `http://localhost:5001`
✅ **News API**: Working and fetching articles
✅ **API Endpoints**: Tested and functional
⚠️ **MongoDB**: Connection blocked (IP whitelist issue)
⚠️ **Gemini AI**: API key may need activation

## Backend API

### Server Info

- **URL**: http://localhost:5001
- **Health Check**: http://localhost:5001/health
- **Environment**: Development

### Available Endpoints

#### News Endpoints

1. **Search All News**
   ```bash
   GET /api/news/search?q=technology&pageSize=10&sortBy=popularity
   ```
   Parameters: `q`, `sources`, `language`, `sortBy`, `pageSize`, `page`, `from`, `to`

2. **Top Headlines**
   ```bash
   GET /api/news/top-headlines?country=us&category=technology&pageSize=10
   ```
   Parameters: `country`, `category`, `sources`, `q`, `pageSize`, `page`

3. **News Sources**
   ```bash
   GET /api/news/sources?language=en&category=technology
   ```
   Parameters: `category`, `language`, `country`

4. **Pre-configured Endpoints**
   - `GET /api/news/apple` - Apple news from today, sorted by popularity
   - `GET /api/news/us-headlines` - US top headlines
   - `GET /api/news/bbc` - BBC News headlines

#### Article Management (Requires MongoDB)

5. **Save Article**
   ```bash
   POST /api/news/save
   ```
   Body: Article object from News API

6. **Get Saved Articles**
   ```bash
   GET /api/news/saved?page=1&limit=20&category=technology
   ```

7. **Delete Article**
   ```bash
   DELETE /api/news/saved/:id
   ```

#### AI Features (Requires Gemini API)

8. **Summarize Article**
   ```bash
   POST /api/news/summarize
   Content-Type: application/json
   
   {
     "title": "Article title",
     "content": "Article content..."
   }
   ```

9. **Analyze Multiple Articles**
   ```bash
   POST /api/news/analyze
   Content-Type: application/json
   
   {
     "articles": [
       {"title": "...", "description": "..."},
       {"title": "...", "description": "..."}
     ]
   }
   ```

10. **Generate News Insights**
    ```bash
    POST /api/news/insights
    Content-Type: application/json
    
    {
      "articles": [
        {"title": "...", "description": "...", "source": "..."},
        {"title": "...", "description": "...", "source": "..."}
      ]
    }
    ```

### Test Examples

```bash
# Get US headlines
curl "http://localhost:5001/api/news/us-headlines?pageSize=5"

# Search for Tesla news
curl "http://localhost:5001/api/news/search?q=Tesla&pageSize=5"

# Get technology sources
curl "http://localhost:5001/api/news/sources?category=technology"

# Get BBC News
curl "http://localhost:5001/api/news/bbc?pageSize=5"
```

## Setup Instructions

### 1. Fix MongoDB Connection

Your MongoDB Atlas cluster is blocking the connection because your IP address isn't whitelisted.

**Steps to fix:**

1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Navigate to your cluster
3. Click on "Network Access" in the left sidebar
4. Click "Add IP Address"
5. Either:
   - Add your current IP address
   - Or add `0.0.0.0/0` to allow all IPs (less secure, only for development)
6. Restart the backend server

### 2. Fix Gemini AI API

The Gemini API key may need to be activated or enabled.

**Steps to fix:**

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Verify your API key is active
3. Make sure the Generative Language API is enabled in your Google Cloud project
4. Check if there are any quota or billing issues
5. Update the `.env` file with the correct API key if needed

### 3. Running the Backend

```bash
cd news-hub-backend

# Install dependencies (if not already done)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### 4. Running the Frontend

```bash
cd news-hub-front

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
Cursor workshop/
├── news-hub-backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # Express middleware
│   │   ├── models/          # MongoDB models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   │   ├── newsApi.service.ts    # News API integration
│   │   │   └── gemini.service.ts     # Gemini AI integration
│   │   ├── utils/           # Utilities
│   │   ├── app.ts           # Express app setup
│   │   └── server.ts        # Server entry point
│   ├── logs/                # Application logs
│   ├── .env                 # Environment variables
│   ├── package.json
│   └── tsconfig.json
│
└── news-hub-front/
    ├── src/
    │   ├── components/      # React components
    │   ├── pages/           # Page components
    │   ├── hooks/           # Custom hooks
    │   └── lib/             # Utilities
    └── package.json
```

## Features Implemented

### Backend Features

✅ **News API Integration**
- Search news articles with filters
- Get top headlines by country/category
- Get news sources
- Pre-configured endpoints for common queries

✅ **MongoDB Integration**
- Save/retrieve articles
- Search saved articles
- Category filtering

✅ **Gemini AI Integration**
- Article summarization
- Multi-article analysis
- News insights generation
- Automatic categorization

✅ **Logging**
- Winston logger for comprehensive logging
- Separate error and combined logs

✅ **Error Handling**
- Global error handler
- 404 handler
- Validation errors

✅ **Security**
- Helmet.js for security headers
- CORS configuration
- Environment variables

### API Endpoints Tested

✅ Health Check - Working
✅ US Top Headlines - Working
✅ Search News - Working
✅ Get Sources - Working
✅ BBC News - Working
⚠️ Article Save - Requires MongoDB
⚠️ AI Summarization - Requires Gemini API fix

## Environment Variables

Your current `.env` file contains:

```env
PORT=5001
NODE_ENV=development
NEWS_API_KEY=c248cb9d40cc442194157196ea824ad1
MONGODB_URI=mongodb+srv://...
MONGODB_DB_NAME=news_hub
GEMINI_API_KEY=AIzaSyBQ8otzgAKpomTYukF4-ce0NlBVHAUBLRU
CORS_ORIGIN=http://localhost:5173
```

## Next Steps

1. **Fix MongoDB Connection**: Follow the MongoDB setup instructions above
2. **Fix Gemini API**: Enable the API in Google Cloud Console
3. **Connect Frontend to Backend**: Update the frontend API URLs to point to `http://localhost:5001`
4. **Test All Features**: Once MongoDB and Gemini are working, test the full application
5. **Deploy**: Deploy both frontend and backend to production

## API Documentation

### Response Format

All API responses follow this format:

**Success:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Error:**
```json
{
  "success": false,
  "error": "Error message"
}
```

### Example: Get US Headlines

**Request:**
```bash
GET http://localhost:5001/api/news/us-headlines?pageSize=5
```

**Response:**
```json
{
  "success": true,
  "data": {
    "status": "ok",
    "totalResults": 38,
    "articles": [
      {
        "source": {
          "id": "the-washington-post",
          "name": "The Washington Post"
        },
        "author": "John Doe",
        "title": "Article Title",
        "description": "Article description...",
        "url": "https://...",
        "urlToImage": "https://...",
        "publishedAt": "2026-02-23T...",
        "content": "Full article content..."
      }
    ]
  }
}
```

## Troubleshooting

### Port Already in Use

If you get `EADDRINUSE` error:
```bash
# Find and kill the process
lsof -ti:5001 | xargs kill -9

# Or change the port in .env
PORT=5002
```

### MongoDB Connection Timeout

- Check if your IP is whitelisted
- Verify the connection string
- Check network connectivity

### News API Rate Limits

Free tier: 100 requests/day
- Monitor your usage
- Implement caching
- Consider upgrading the plan

### Gemini API Errors

- Verify API key is correct
- Check API is enabled in Google Cloud Console
- Verify billing is set up

## Resources

- **News API Docs**: https://newsapi.org/docs
- **MongoDB Atlas**: https://cloud.mongodb.com/
- **Google AI Studio**: https://makersuite.google.com/
- **Gemini API Docs**: https://ai.google.dev/docs

## Support

For issues or questions:
1. Check the logs in `news-hub-backend/logs/`
2. Review the API documentation
3. Check environment variables are correctly set
4. Verify all services (MongoDB, News API, Gemini) are accessible
