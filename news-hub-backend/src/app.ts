import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import newsRoutes from './routes/news.routes.js';
import chatRoutes from './routes/chat.routes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

export const createApp = (): Application => {
  const app = express();

  app.use(helmet());
  
  app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
  }));

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.get('/health', (req, res) => {
    res.json({
      success: true,
      message: 'News Hub API is running',
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api/news', newsRoutes);
  app.use('/api/chats', chatRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
