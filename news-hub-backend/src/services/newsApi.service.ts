import NewsAPI from 'newsapi';
import type { NewsAPIResponse, SourcesResponse } from 'newsapi';
import { logger } from '../utils/logger.js';

let newsapi: NewsAPI;

const getNewsApiInstance = (): NewsAPI => {
  if (!newsapi) {
    const apiKey = process.env.NEWS_API_KEY;
    if (!apiKey) {
      throw new Error('NEWS_API_KEY is not defined in environment variables');
    }
    newsapi = new NewsAPI(apiKey);
  }
  return newsapi;
};

export interface NewsSearchParams {
  q?: string;
  sources?: string;
  language?: string;
  sortBy?: 'relevancy' | 'popularity' | 'publishedAt';
  pageSize?: number;
  page?: number;
  from?: string;
  to?: string;
}

export interface TopHeadlinesParams {
  country?: string;
  category?: 'business' | 'entertainment' | 'general' | 'health' | 'science' | 'sports' | 'technology';
  sources?: string;
  q?: string;
  pageSize?: number;
  page?: number;
}

export class NewsApiService {
  async searchEverything(params: NewsSearchParams): Promise<NewsAPIResponse> {
    try {
      logger.info('Searching news with params:', params);
      
      const api = getNewsApiInstance();
      const response = await api.v2.everything({
        q: params.q || '',
        sources: params.sources,
        language: params.language || 'en',
        sortBy: params.sortBy || 'publishedAt',
        pageSize: params.pageSize || 20,
        page: params.page || 1,
        from: params.from,
        to: params.to,
      });

      logger.info(`Found ${response.totalResults} articles`);
      return response;
    } catch (error) {
      logger.error('Error searching news:', error);
      throw error;
    }
  }

  async getTopHeadlines(params: TopHeadlinesParams): Promise<NewsAPIResponse> {
    try {
      logger.info('Fetching top headlines with params:', params);
      
      const api = getNewsApiInstance();
      const response = await api.v2.topHeadlines({
        country: params.country,
        category: params.category,
        sources: params.sources,
        q: params.q,
        pageSize: params.pageSize || 20,
        page: params.page || 1,
      });

      logger.info(`Found ${response.totalResults} top headlines`);
      return response;
    } catch (error) {
      logger.error('Error fetching top headlines:', error);
      throw error;
    }
  }

  async getSources(params?: { category?: string; language?: string; country?: string }): Promise<SourcesResponse> {
    try {
      logger.info('Fetching news sources with params:', params);
      
      const api = getNewsApiInstance();
      const response = await api.v2.sources({
        category: params?.category,
        language: params?.language,
        country: params?.country,
      });

      logger.info(`Found ${response.sources.length} sources`);
      return response;
    } catch (error) {
      logger.error('Error fetching sources:', error);
      throw error;
    }
  }

  async searchAppleNews(): Promise<NewsAPIResponse> {
    const today = new Date().toISOString().split('T')[0];
    return this.searchEverything({
      q: 'Apple',
      from: today,
      sortBy: 'popularity',
      pageSize: 20,
    });
  }

  async getUSTopHeadlines(): Promise<NewsAPIResponse> {
    return this.getTopHeadlines({
      country: 'us',
      pageSize: 20,
    });
  }

  async getBBCNews(): Promise<NewsAPIResponse> {
    return this.getTopHeadlines({
      sources: 'bbc-news',
      pageSize: 20,
    });
  }
}

export const newsApiService = new NewsApiService();
