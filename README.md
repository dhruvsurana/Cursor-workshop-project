# News Hub Application

A full-stack news aggregation platform with AI-powered features, built with React, Node.js, MongoDB, and Google Gemini AI.

## 🌟 Features

### ✅ Working Now
- **News Aggregation** - Access 80,000+ news sources via News API
- **Smart Search** - Find articles by keyword, date, source, and popularity
- **Top Headlines** - Get breaking news by country and category
- **Source Directory** - Browse all available news sources
- **REST API** - Complete backend API with comprehensive documentation

### 🔧 Requires Setup
- **Database Storage** - Save and manage favorite articles (MongoDB)
- **AI Summaries** - Automatic article summarization (Gemini AI)
- **AI Analysis** - Trend analysis and insights generation (Gemini AI)

---

## 🚀 Quick Start

### Backend is Already Running! ✅

The server is live on **http://localhost:5001**

**Try it now:**
```bash
curl http://localhost:5001/health
curl "http://localhost:5001/api/news/us-headlines?pageSize=5"
```

### Start the Frontend

```bash
cd news-hub-front
npm install
npm run dev
```

---

## 📁 Project Structure

```
Cursor workshop/
├── 📖 README.md                    ← You are here
├── 🚀 QUICK_START.md               ← Quick start guide
├── 📘 SETUP_GUIDE.md               ← Complete setup docs
│
├── news-hub-backend/               ← Node.js + Express API
│   ├── src/
│   │   ├── controllers/            ← Request handlers
│   │   ├── services/
│   │   │   ├── newsApi.service.ts  ← News API integration
│   │   │   └── gemini.service.ts   ← AI features
│   │   ├── models/                 ← MongoDB schemas
│   │   └── routes/                 ← API endpoints
│   ├── logs/                       ← Application logs
│   ├── .env                        ← Your API keys
│   ├── 📖 README.md                ← Backend docs
│   ├── 📘 API_EXAMPLES.md          ← API examples
│   └── 📦 postman_collection.json  ← Postman collection
│
└── news-hub-front/                 ← React + Vite frontend
    └── src/                        ← React components
```

---

## 🎯 API Endpoints

### Base URL: `http://localhost:5001`

#### 🔍 News Endpoints
```bash
GET  /api/news/search              # Search all news
GET  /api/news/top-headlines       # Top headlines by country/category
GET  /api/news/sources             # Available news sources
GET  /api/news/apple               # Apple news (pre-configured)
GET  /api/news/us-headlines        # US headlines (pre-configured)
GET  /api/news/bbc                 # BBC News (pre-configured)
```

#### 💾 Database Endpoints (requires MongoDB setup)
```bash
POST   /api/news/save              # Save article
GET    /api/news/saved             # Get saved articles
DELETE /api/news/saved/:id         # Delete article
```

#### 🤖 AI Endpoints (requires Gemini setup)
```bash
POST /api/news/summarize           # Summarize article
POST /api/news/analyze             # Analyze multiple articles
POST /api/news/insights            # Generate insights
```

---

## 📖 Documentation

### For Users
- **[QUICK_START.md](QUICK_START.md)** - Get started in 5 minutes
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Complete setup instructions

### For Developers
- **[Backend README](news-hub-backend/README.md)** - Backend architecture
- **[API Examples](news-hub-backend/API_EXAMPLES.md)** - Code examples
- **[Postman Collection](news-hub-backend/postman_collection.json)** - API testing

---

## 🔧 Setup Requirements

### What You Have
- ✅ News API Key (working)
- ✅ MongoDB Connection String (needs IP whitelist)
- ✅ Gemini API Key (may need activation)

### Quick Fixes

#### 1. MongoDB (2 minutes)
1. Go to https://cloud.mongodb.com
2. Network Access → Add IP Address
3. Add `0.0.0.0/0` or your current IP
4. Restart backend

#### 2. Gemini AI (5 minutes)
1. Go to https://makersuite.google.com/app/apikey
2. Enable Generative Language API
3. Verify billing is set up
4. Test the endpoint

---

## 💻 Tech Stack

### Backend
- **Runtime**: Node.js + TypeScript
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **APIs**: News API, Google Gemini AI
- **Logging**: Winston
- **Security**: Helmet, CORS

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **UI**: shadcn/ui + Tailwind CSS
- **State**: TanStack Query
- **Router**: React Router

---

## 🧪 Test the API

### Example 1: Get Headlines
```bash
curl "http://localhost:5001/api/news/us-headlines?pageSize=5" | jq
```

### Example 2: Search News
```bash
curl "http://localhost:5001/api/news/search?q=AI&pageSize=10&sortBy=popularity" | jq
```

### Example 3: Get Tech Sources
```bash
curl "http://localhost:5001/api/news/sources?category=technology" | jq
```

### Example 4: AI Summary (once Gemini is set up)
```bash
curl -X POST http://localhost:5001/api/news/summarize \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Breaking News Title",
    "content": "Full article content here..."
  }' | jq
```

---

## 📊 Features by Status

### ✅ Fully Functional
- Health check endpoint
- News search with filters
- Top headlines by country/category
- News sources directory
- BBC News feed
- US headlines feed
- Apple news feed (today's articles)
- Error handling and logging
- CORS and security headers
- TypeScript support

### ⚠️ Requires MongoDB Setup
- Save favorite articles
- Retrieve saved articles
- Delete saved articles
- Full-text search on saved content
- Category filtering

### ⚠️ Requires Gemini API Setup
- Article summarization
- Multi-article analysis
- Trend insights generation
- Automatic categorization

---

## 🌐 Environment Variables

Located in `news-hub-backend/.env`:

```env
PORT=5001
NODE_ENV=development

NEWS_API_KEY=c248cb9d40cc442194157196ea824ad1
MONGODB_URI=mongodb+srv://...
GEMINI_API_KEY=AIzaSyBQ8otzgAKpomTYukF4-ce0NlBVHAUBLRU

CORS_ORIGIN=http://localhost:5173
```

---

## 📦 API Response Format

### Success Response
```json
{
  "success": true,
  "data": {
    // Response data here
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message here"
}
```

---

## 🎨 Frontend Setup

Once backend is ready, connect your frontend:

```javascript
// In your frontend config
const API_BASE_URL = 'http://localhost:5001';

// Example: Fetch headlines
const response = await fetch(`${API_BASE_URL}/api/news/us-headlines?pageSize=10`);
const data = await response.json();
```

---

## 🛠 Development Commands

### Backend
```bash
cd news-hub-backend

npm install          # Install dependencies
npm run dev          # Start dev server with hot reload
npm run build        # Build for production
npm start            # Start production server
```

### Frontend
```bash
cd news-hub-front

npm install          # Install dependencies
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
```

---

## 📈 Rate Limits & Quotas

### News API (Free Tier)
- **Requests**: 100 per day
- **Articles**: Last 30 days
- **Sources**: 80,000+

### MongoDB Atlas (Free Tier)
- **Storage**: 512 MB
- **RAM**: Shared
- **Bandwidth**: Unlimited

### Gemini API (Free Tier)
- **Requests**: 60 per minute
- **Rate**: 15 RPM for paid tier

---

## 🔍 Monitoring

### View Logs
```bash
cd news-hub-backend

# All logs
tail -f logs/combined.log

# Errors only
tail -f logs/error.log
```

### Check Status
```bash
curl http://localhost:5001/health
```

---

## 🆘 Troubleshooting

### Server Won't Start
```bash
# Kill existing process
lsof -ti:5001 | xargs kill -9

# Start fresh
cd news-hub-backend && npm run dev
```

### MongoDB Connection Fails
- Whitelist IP in MongoDB Atlas
- Check connection string in `.env`
- Wait 2-3 minutes after adding IP

### Gemini API Errors
- Verify API key is correct
- Enable Generative Language API
- Check billing is set up
- Review quotas in Google Cloud Console

---

## 📚 Resources

### Documentation
- [News API Docs](https://newsapi.org/docs)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [Gemini API Docs](https://ai.google.dev/docs)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)

### Your Accounts
- [News API Dashboard](https://newsapi.org/account)
- [MongoDB Atlas Dashboard](https://cloud.mongodb.com/)
- [Google AI Studio](https://makersuite.google.com/)

---

## 🎯 Next Steps

1. ✅ **Test the API** - Try the curl examples above
2. 🔧 **Setup MongoDB** - Whitelist your IP (5 minutes)
3. 🤖 **Setup Gemini** - Enable the API (5 minutes)
4. 🎨 **Start Frontend** - Connect React app to backend
5. 🚀 **Build Features** - Start developing your application!

---

## 📞 Support

For issues or questions:
1. Check the logs: `news-hub-backend/logs/`
2. Review the documentation files
3. Verify API keys and environment variables
4. Check service status (MongoDB, News API, Gemini)

---

## 📝 License

MIT License - Feel free to use this project for learning or production.

---

## 🎉 Ready to Go!

Your News Hub application is set up and ready. The backend is running, APIs are integrated, and comprehensive documentation is available.

**Happy coding! 🚀**

---

Made with ❤️ using Node.js, React, MongoDB, and AI
