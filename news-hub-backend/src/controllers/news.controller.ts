import { Request, Response } from 'express';
import { newsApiService } from '../services/newsApi.service.js';
import { geminiService } from '../services/gemini.service.js';
import { openaiService } from '../services/openai.service.js';
import { newsProcessorService } from '../services/newsProcessor.service.js';
import { Article } from '../models/Article.js';
import { logger } from '../utils/logger.js';

export class NewsController {
  async searchNews(req: Request, res: Response) {
    try {
      const { q, sources, language, sortBy, pageSize, page, from, to } = req.query;

      const result = await newsApiService.searchEverything({
        q: q as string,
        sources: sources as string,
        language: language as string,
        sortBy: sortBy as 'relevancy' | 'popularity' | 'publishedAt',
        pageSize: pageSize ? parseInt(pageSize as string) : undefined,
        page: page ? parseInt(page as string) : undefined,
        from: from as string,
        to: to as string,
      });

      res.json({
        success: true,
        data: result,
      });
    } catch (error: any) {
      logger.error('Error in searchNews:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to search news',
      });
    }
  }

  async getTopHeadlines(req: Request, res: Response) {
    try {
      const { country, category, sources, q, pageSize, page } = req.query;

      const result = await newsApiService.getTopHeadlines({
        country: country as string,
        category: category as any,
        sources: sources as string,
        q: q as string,
        pageSize: pageSize ? parseInt(pageSize as string) : undefined,
        page: page ? parseInt(page as string) : undefined,
      });

      res.json({
        success: true,
        data: result,
      });
    } catch (error: any) {
      logger.error('Error in getTopHeadlines:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to fetch top headlines',
      });
    }
  }

  async getSources(req: Request, res: Response) {
    try {
      const { category, language, country } = req.query;

      const result = await newsApiService.getSources({
        category: category as string,
        language: language as string,
        country: country as string,
      });

      res.json({
        success: true,
        data: result,
      });
    } catch (error: any) {
      logger.error('Error in getSources:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to fetch sources',
      });
    }
  }

  async getAppleNews(req: Request, res: Response) {
    try {
      const result = await newsApiService.searchAppleNews();
      res.json({
        success: true,
        data: result,
      });
    } catch (error: any) {
      logger.error('Error in getAppleNews:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to fetch Apple news',
      });
    }
  }

  async getUSTopHeadlines(req: Request, res: Response) {
    try {
      const result = await newsApiService.getUSTopHeadlines();
      res.json({
        success: true,
        data: result,
      });
    } catch (error: any) {
      logger.error('Error in getUSTopHeadlines:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to fetch US top headlines',
      });
    }
  }

  async getBBCNews(req: Request, res: Response) {
    try {
      const result = await newsApiService.getBBCNews();
      res.json({
        success: true,
        data: result,
      });
    } catch (error: any) {
      logger.error('Error in getBBCNews:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to fetch BBC news',
      });
    }
  }

  async saveArticle(req: Request, res: Response) {
    try {
      const articleData = req.body;

      const existingArticle = await Article.findOne({ url: articleData.url });
      if (existingArticle) {
        return res.json({
          success: true,
          data: existingArticle,
          message: 'Article already exists',
        });
      }

      const article = new Article(articleData);
      await article.save();

      res.status(201).json({
        success: true,
        data: article,
        message: 'Article saved successfully',
      });
    } catch (error: any) {
      logger.error('Error in saveArticle:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to save article',
      });
    }
  }

  async getSavedArticles(req: Request, res: Response) {
    try {
      const { page = 1, limit = 20, category, search } = req.query;
      
      const query: any = {};
      if (category) {
        query.category = category;
      }
      if (search) {
        query.$text = { $search: search as string };
      }

      const articles = await Article.find(query)
        .sort({ datePosted: -1 })
        .limit(parseInt(limit as string))
        .skip((parseInt(page as string) - 1) * parseInt(limit as string));

      const total = await Article.countDocuments(query);

      res.json({
        success: true,
        data: {
          articles,
          pagination: {
            page: parseInt(page as string),
            limit: parseInt(limit as string),
            total,
            pages: Math.ceil(total / parseInt(limit as string)),
          },
        },
      });
    } catch (error: any) {
      logger.error('Error in getSavedArticles:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to fetch saved articles',
      });
    }
  }

  async deleteArticle(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const article = await Article.findByIdAndDelete(id);
      if (!article) {
        return res.status(404).json({
          success: false,
          error: 'Article not found',
        });
      }

      res.json({
        success: true,
        message: 'Article deleted successfully',
      });
    } catch (error: any) {
      logger.error('Error in deleteArticle:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to delete article',
      });
    }
  }

  async summarizeArticle(req: Request, res: Response) {
    try {
      const { title, content } = req.body;

      if (!title || !content) {
        return res.status(400).json({
          success: false,
          error: 'Title and content are required',
        });
      }

      // Try OpenAI first, fallback to Gemini if it fails
      let summary: string;
      try {
        summary = await openaiService.summarizeArticle(title, content);
      } catch (openaiError) {
        logger.warn('OpenAI failed, trying Gemini:', openaiError);
        summary = await geminiService.summarizeArticle(title, content);
      }

      res.json({
        success: true,
        data: { summary },
      });
    } catch (error: any) {
      logger.error('Error in summarizeArticle:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to summarize article',
      });
    }
  }

  async analyzeArticles(req: Request, res: Response) {
    try {
      const { articles } = req.body;

      if (!articles || !Array.isArray(articles)) {
        return res.status(400).json({
          success: false,
          error: 'Articles array is required',
        });
      }

      // Try OpenAI first, fallback to Gemini if it fails
      let analysis: string;
      try {
        analysis = await openaiService.analyzeMultipleArticles(articles);
      } catch (openaiError) {
        logger.warn('OpenAI failed, trying Gemini:', openaiError);
        analysis = await geminiService.analyzeMultipleArticles(articles);
      }

      res.json({
        success: true,
        data: { analysis },
      });
    } catch (error: any) {
      logger.error('Error in analyzeArticles:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to analyze articles',
      });
    }
  }

  async getNewsInsights(req: Request, res: Response) {
    try {
      const { articles } = req.body;

      if (!articles || !Array.isArray(articles)) {
        return res.status(400).json({
          success: false,
          error: 'Articles array is required',
        });
      }

      // Try OpenAI first, fallback to Gemini if it fails
      let insights: string;
      try {
        insights = await openaiService.generateNewsInsights(articles);
      } catch (openaiError) {
        logger.warn('OpenAI failed, trying Gemini:', openaiError);
        insights = await geminiService.generateNewsInsights(articles);
      }

      res.json({
        success: true,
        data: { insights },
      });
    } catch (error: any) {
      logger.error('Error in getNewsInsights:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to generate insights',
      });
    }
  }

  async fetchAndProcessNews(req: Request, res: Response) {
    try {
      const { limit = 10 } = req.query;
      
      logger.info(`Starting news fetch and process pipeline for ${limit} articles...`);

      const results = await newsProcessorService.fetchProcessAndSave(parseInt(limit as string));

      res.json({
        success: true,
        data: results,
        message: `Successfully processed ${results.processed} articles, saved ${results.saved}, skipped ${results.skipped}, errors: ${results.errors}`,
      });
    } catch (error: any) {
      logger.error('Error in fetchAndProcessNews:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to fetch and process news',
      });
    }
  }

  async getArticleById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const article = await Article.findById(id);
      
      if (!article) {
        return res.status(404).json({
          success: false,
          error: 'Article not found',
        });
      }

      res.json({
        success: true,
        data: article,
      });
    } catch (error: any) {
      logger.error('Error in getArticleById:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to fetch article',
      });
    }
  }
}

export const newsController = new NewsController();
