# News Hub Backend API

A comprehensive backend API for the News Hub application that integrates News API, MongoDB, and Google Gemini AI.

## Features

- **News API Integration**: Fetch news articles from various sources
  - Search all articles (`/everything` endpoint)
  - Get top headlines by country/category
  - Get news sources
  - Pre-configured endpoints for Apple news, US headlines, and BBC news

- **MongoDB Storage**: Store and manage saved articles
  - Save articles for later
  - Search saved articles
  - Filter by category

- **Gemini AI Integration**: AI-powered features
  - Summarize articles
  - Analyze multiple articles
  - Generate news insights
  - Categorize articles automatically

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **AI**: Google Gemini AI
- **News**: News API
- **Logging**: Winston

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
NODE_ENV=development

NEWS_API_KEY=your_news_api_key
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB_NAME=news_hub
GEMINI_API_KEY=your_gemini_api_key

CORS_ORIGIN=http://localhost:5173
```

## Running the Server

Development mode:
```bash
npm run dev
```

Production build:
```bash
npm run build
npm start
```

## API Endpoints

### Health Check
- `GET /health` - Check if the API is running

### News Endpoints

#### Search News
- `GET /api/news/search`
  - Query params: `q`, `sources`, `language`, `sortBy`, `pageSize`, `page`, `from`, `to`
  - Example: `/api/news/search?q=technology&sortBy=popularity`

#### Top Headlines
- `GET /api/news/top-headlines`
  - Query params: `country`, `category`, `sources`, `q`, `pageSize`, `page`
  - Example: `/api/news/top-headlines?country=us&category=technology`

#### News Sources
- `GET /api/news/sources`
  - Query params: `category`, `language`, `country`
  - Example: `/api/news/sources?language=en`

#### Pre-configured Endpoints
- `GET /api/news/apple` - Get Apple-related news from today, sorted by popularity
- `GET /api/news/us-headlines` - Get US top headlines
- `GET /api/news/bbc` - Get BBC News headlines

### Article Management

#### Save Article
- `POST /api/news/save`
  - Body: Article object from News API
  
#### Get Saved Articles
- `GET /api/news/saved`
  - Query params: `page`, `limit`, `category`, `search`
  - Example: `/api/news/saved?category=technology&page=1&limit=20`

#### Delete Article
- `DELETE /api/news/saved/:id`

### AI Features

#### Summarize Article
- `POST /api/news/summarize`
  - Body: `{ "title": "...", "content": "..." }`

#### Analyze Articles
- `POST /api/news/analyze`
  - Body: `{ "articles": [{ "title": "...", "description": "..." }] }`

#### Generate Insights
- `POST /api/news/insights`
  - Body: `{ "articles": [{ "title": "...", "description": "...", "source": "..." }] }`

## Project Structure

```
news-hub-backend/
├── src/
│   ├── config/
│   │   └── database.ts
│   ├── controllers/
│   │   └── news.controller.ts
│   ├── middleware/
│   │   └── errorHandler.ts
│   ├── models/
│   │   ├── Article.ts
│   │   └── Source.ts
│   ├── routes/
│   │   └── news.routes.ts
│   ├── services/
│   │   ├── newsApi.service.ts
│   │   └── gemini.service.ts
│   ├── utils/
│   │   └── logger.ts
│   ├── app.ts
│   └── server.ts
├── logs/
├── .env
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## License

MIT
