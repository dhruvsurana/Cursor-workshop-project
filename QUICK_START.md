# News Hub - Quick Start Guide

## 🚀 Your Application is Ready!

The backend server is **already running** on `http://localhost:5001`

## ✅ What's Working

- ✅ **News API** - Fetching articles from 80,000+ sources
- ✅ **Search** - Find articles by keyword, date, source
- ✅ **Top Headlines** - Get breaking news by country/category
- ✅ **Sources** - Browse all available news sources
- ✅ **Server** - Running on port 5001

## ⚠️ What Needs Setup

- ⚠️ **MongoDB** - Your IP needs to be whitelisted (see below)
- ⚠️ **Gemini AI** - API key may need activation (see below)

---

## 🎯 Test It Right Now

Open a new terminal and try these commands:

### 1. Check Health

```bash
curl http://localhost:5001/health
```

### 2. Get US Headlines

```bash
curl "http://localhost:5001/api/news/us-headlines?pageSize=5" | jq
```

### 3. Search for Technology News

```bash
curl "http://localhost:5001/api/news/search?q=technology&pageSize=5" | jq
```

### 4. Get BBC News

```bash
curl "http://localhost:5001/api/news/bbc?pageSize=5" | jq
```

### 5. Browse Tech News Sources

```bash
curl "http://localhost:5001/api/news/sources?category=technology" | jq
```

---

## 📁 Project Structure

```
Cursor workshop/
├── news-hub-backend/          ← Backend API (Running on :5001)
│   ├── src/                   ← Source code
│   ├── logs/                  ← Application logs
│   ├── .env                   ← Your API keys
│   ├── API_EXAMPLES.md        ← Detailed API examples
│   └── postman_collection.json ← Import into Postman
│
├── news-hub-front/            ← Frontend (React + Vite)
│   └── src/                   ← React components
│
├── SETUP_GUIDE.md             ← Complete setup documentation
└── QUICK_START.md             ← This file
```

---

## 🔧 Fix MongoDB Connection

Your MongoDB Atlas cluster is blocking the connection. Here's how to fix it:

### Steps:

1. Go to https://cloud.mongodb.com/
2. Click on your cluster
3. Click **"Network Access"** in the left menu
4. Click **"Add IP Address"**
5. Choose one:
   - **Add Current IP Address** (more secure)
   - **Allow Access from Anywhere** (`0.0.0.0/0`) - for development only
6. Click **"Confirm"**
7. Wait 2-3 minutes for changes to apply

### Then restart the backend:

```bash
cd news-hub-backend
pkill -f "tsx watch"  # Stop current server
npm run dev           # Start again
```

---

## 🤖 Fix Gemini AI (Optional)

The Gemini API key may need to be activated:

### Steps:

1. Go to https://makersuite.google.com/app/apikey
2. Verify your API key is active
3. Enable the **Generative Language API** in Google Cloud Console
4. Check billing is set up (free tier available)

### Test it:

```bash
curl -X POST http://localhost:5001/api/news/summarize \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Article",
    "content": "This is a test article about artificial intelligence and machine learning technologies that are transforming the tech industry."
  }'
```

---

## 📖 Available Endpoints

### News API

| Endpoint | Description | Example |
|----------|-------------|---------|
| `GET /health` | Health check | `curl http://localhost:5001/health` |
| `GET /api/news/search` | Search all news | `?q=bitcoin&pageSize=10` |
| `GET /api/news/top-headlines` | Top headlines | `?country=us&category=tech` |
| `GET /api/news/sources` | News sources | `?category=technology` |
| `GET /api/news/apple` | Apple news (today) | - |
| `GET /api/news/us-headlines` | US headlines | - |
| `GET /api/news/bbc` | BBC News | - |

### Database (Requires MongoDB Fix)

| Endpoint | Description |
|----------|-------------|
| `POST /api/news/save` | Save article |
| `GET /api/news/saved` | Get saved articles |
| `DELETE /api/news/saved/:id` | Delete article |

### AI Features (Requires Gemini Fix)

| Endpoint | Description |
|----------|-------------|
| `POST /api/news/summarize` | Summarize article |
| `POST /api/news/analyze` | Analyze articles |
| `POST /api/news/insights` | Generate insights |

---

## 📚 Documentation Files

- **`SETUP_GUIDE.md`** - Complete setup and troubleshooting
- **`API_EXAMPLES.md`** - Detailed API examples with curl commands
- **`postman_collection.json`** - Import into Postman for testing
- **`news-hub-backend/README.md`** - Backend documentation

---

## 🎨 Start the Frontend

```bash
cd news-hub-front
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

### Connect Frontend to Backend

Update your frontend API calls to use:
```javascript
const API_BASE_URL = 'http://localhost:5001';
```

---

## 🔍 Monitoring & Logs

### View Logs

```bash
# Real-time logs
cd news-hub-backend
tail -f logs/combined.log

# Error logs only
tail -f logs/error.log
```

### Check Server Status

```bash
curl http://localhost:5001/health | jq
```

---

## 🎯 Next Steps

1. ✅ **Test the API** - Use the curl examples above
2. ⚙️ **Fix MongoDB** - Whitelist your IP address
3. 🤖 **Fix Gemini** - Activate the API (optional)
4. 🎨 **Start Frontend** - Run the React app
5. 🔗 **Connect Apps** - Link frontend to backend
6. 📱 **Build Features** - Start developing!

---

## 💡 Quick Tips

### Use jq for Pretty JSON

```bash
# Install jq
brew install jq  # macOS
sudo apt install jq  # Linux

# Use it
curl http://localhost:5001/api/news/us-headlines | jq
```

### Get Only Titles

```bash
curl -s "http://localhost:5001/api/news/us-headlines?pageSize=5" | \
  jq '.data.articles[] | .title'
```

### Search News from Last Week

```bash
FROM_DATE=$(date -v-7d +%Y-%m-%d)  # macOS
# FROM_DATE=$(date -d '7 days ago' +%Y-%m-%d)  # Linux
curl "http://localhost:5001/api/news/search?q=AI&from=$FROM_DATE"
```

---

## 🆘 Troubleshooting

### Server Not Responding

```bash
# Check if server is running
lsof -i :5001

# Restart server
cd news-hub-backend
pkill -f "tsx watch"
npm run dev
```

### Port Already in Use

```bash
# Kill process on port 5001
lsof -ti:5001 | xargs kill -9

# Start server again
cd news-hub-backend
npm run dev
```

### MongoDB Connection Error

- Whitelist your IP in MongoDB Atlas
- Check connection string in `.env`
- Verify network connectivity

---

## 📞 Support & Resources

### Documentation
- [News API Docs](https://newsapi.org/docs)
- [MongoDB Atlas](https://docs.atlas.mongodb.com/)
- [Gemini API](https://ai.google.dev/docs)

### Your API Keys
- **News API**: Working ✅
- **MongoDB**: Connection blocked (fix above)
- **Gemini AI**: May need activation

### Logs Location
```
news-hub-backend/logs/
  ├── combined.log    # All logs
  └── error.log       # Errors only
```

---

## 🎉 You're All Set!

Your News Hub backend is running and ready to use. Start testing the endpoints and building your application!

**Happy Coding! 🚀**
