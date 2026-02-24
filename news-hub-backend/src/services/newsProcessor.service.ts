import { newsApiService } from './newsApi.service.js';
import { geminiService } from './gemini.service.js';
import { openaiService } from './openai.service.js';
import { Article, ArticleCategory } from '../models/Article.js';
import { logger } from '../utils/logger.js';

interface RawArticle {
  title: string;
  description: string;
  content: string;
  url: string;
  urlToImage: string;
  publishedAt: string;
  source: {
    name: string;
  };
  author: string | null;
}

interface ProcessedArticle {
  title: string;
  coverImage: string;
  publisherName: string;
  publisherLogo: string;
  authorName: string;
  datePosted: Date;
  quickSummary: string;
  detailedSummary: string;
  whyItMatters: string;
  sourceUrl: string;
  originalContent: string;
  category: ArticleCategory;
}

const TOP_TECH_PUBLISHERS = [
  'techcrunch',
  'wired',
  'the-verge',
  'ars-technica',
  'engadget',
  'the-next-web',
  'hacker-news',
  'mashable',
  'recode',
  'venturebeat'
];

const PUBLISHER_LOGOS: { [key: string]: string } = {
  'techcrunch': 'https://s.w-x.co/techcrunch_logo_0.png',
  'wired': 'https://www.wired.com/apple-touch-icon.png',
  'the-verge': 'https://cdn.vox-cdn.com/uploads/chorus_asset/file/7395359/ios-icon.0.png',
  'ars-technica': 'https://cdn.arstechnica.net/wp-content/uploads/2016/10/cropped-ars-logo-512_480-192x192.png',
  'engadget': 'https://s.aolcdn.com/hss/storage/midas/8a88a61de269e88de0ea94e4ffb9e7f0/206210055/apple-touch-icon.png',
  'the-next-web': 'https://cdn0.tnwcdn.com/wp-content/themes/cyberdelia/assets/icons/apple-touch-icon.png',
  'hacker-news': 'https://news.ycombinator.com/y18.gif',
  'mashable': 'https://mashable.com/apple-touch-icon-180x180.png',
  'recode': 'https://www.vox.com/recode/apple-touch-icon.png',
  'venturebeat': 'https://venturebeat.com/wp-content/themes/vb-news/img/favicon.ico',
  'default': 'https://via.placeholder.com/150x150?text=News'
};

export class NewsProcessorService {
  async fetchAndProcessNews(limit: number = 10): Promise<ProcessedArticle[]> {
    try {
      logger.info('Starting news fetch and processing...');

      const sources = TOP_TECH_PUBLISHERS.join(',');
      
      const newsResponse = await newsApiService.searchEverything({
        sources: sources,
        q: 'AI OR "artificial intelligence" OR "machine learning" OR technology',
        sortBy: 'publishedAt',
        pageSize: 50,
        language: 'en'
      });

      if (!newsResponse.articles || newsResponse.articles.length === 0) {
        logger.warn('No articles fetched from News API');
        return [];
      }

      logger.info(`Fetched ${newsResponse.articles.length} articles from News API`);

      const relevantArticles = await this.filterRelevantArticles(
        newsResponse.articles as RawArticle[]
      );

      logger.info(`Filtered to ${relevantArticles.length} relevant articles`);

      const topArticles = relevantArticles.slice(0, limit);

      const processedArticles: ProcessedArticle[] = [];

      for (const article of topArticles) {
        try {
          const processed = await this.processArticle(article);
          if (processed) {
            processedArticles.push(processed);
          }
        } catch (error) {
          logger.error(`Failed to process article: ${article.title}`, error);
        }
      }

      logger.info(`Successfully processed ${processedArticles.length} articles`);
      return processedArticles;

    } catch (error) {
      logger.error('Error in fetchAndProcessNews:', error);
      throw error;
    }
  }

  private async filterRelevantArticles(articles: RawArticle[]): Promise<RawArticle[]> {
    try {
      const articlesText = articles
        .slice(0, 20)
        .map((article, index) => 
          `${index + 1}. ${article.title}\n   ${article.description || ''}`
        )
        .join('\n\n');

      const prompt = `You are a tech news curator specializing in AI and technology news. 
      
Review these articles and return ONLY the numbers (e.g., "1,3,5,7") of articles that are:
- Directly related to AI, machine learning, or cutting-edge technology
- Newsworthy and significant (not just product reviews or minor updates)
- Would interest tech professionals and AI enthusiasts

Articles:
${articlesText}

Respond with ONLY comma-separated numbers of the most relevant articles (e.g., "1,5,12,15"). Select up to 10 articles.`;

      let relevantIndices: number[];
      
      try {
        const response = await openaiService.selectRelevantArticles(prompt);
        relevantIndices = this.parseIndices(response);
      } catch (error) {
        logger.warn('OpenAI failed for article filtering, trying Gemini');
        const response = await geminiService.selectRelevantArticles(prompt);
        relevantIndices = this.parseIndices(response);
      }

      const filtered = relevantIndices
        .map(index => articles[index - 1])
        .filter(article => article != null);

      return filtered.length > 0 ? filtered : articles.slice(0, 10);
      
    } catch (error) {
      logger.error('Error filtering articles, returning top 10:', error);
      return articles.slice(0, 10);
    }
  }

  private parseIndices(response: string): number[] {
    try {
      const numbers = response
        .replace(/[^\d,]/g, '')
        .split(',')
        .map(n => parseInt(n.trim()))
        .filter(n => !isNaN(n) && n > 0);
      
      return numbers.length > 0 ? numbers : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    } catch (error) {
      logger.error('Error parsing indices:', error);
      return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    }
  }

  private async processArticle(article: RawArticle): Promise<ProcessedArticle | null> {
    try {
      logger.info(`Processing article: ${article.title}`);

      const content = article.content || article.description || '';
      
      if (!content || content.length < 100) {
        logger.warn(`Skipping article with insufficient content: ${article.title}`);
        return null;
      }

      const summaries = await this.generateSummaries(article.title, content);

      const category = await this.determineCategory(article.title, article.description || '');

      const sourceId = this.getSourceId(article.source.name);
      const publisherLogo = PUBLISHER_LOGOS[sourceId] || PUBLISHER_LOGOS['default'];

      const processed: ProcessedArticle = {
        title: article.title,
        coverImage: article.urlToImage || 'https://via.placeholder.com/1200x630?text=Tech+News',
        publisherName: article.source.name,
        publisherLogo: publisherLogo,
        authorName: article.author || 'Unknown Author',
        datePosted: new Date(article.publishedAt),
        quickSummary: summaries.quickSummary,
        detailedSummary: summaries.detailedSummary,
        whyItMatters: summaries.whyItMatters,
        sourceUrl: article.url,
        originalContent: content,
        category: category
      };

      logger.info(`Successfully processed: ${article.title}`);
      return processed;

    } catch (error) {
      logger.error(`Error processing article: ${article.title}`, error);
      return null;
    }
  }

  private async generateSummaries(title: string, content: string): Promise<{
    quickSummary: string;
    detailedSummary: string;
    whyItMatters: string;
  }> {
    try {
      const prompt = `You are a professional tech news editor. Analyze this article and provide three distinct summaries:

Title: ${title}

Content: ${content.substring(0, 3000)}

Please provide:

1. QUICK SUMMARY (1-2 sentences, max 150 characters): A brief, engaging summary for the article card
2. DETAILED SUMMARY (3-4 sentences, ~200-300 words): A comprehensive summary covering key points
3. WHY IT MATTERS (2-3 sentences, ~150 words): Explain the significance and implications for the tech industry

Format your response EXACTLY as:
QUICK: [your quick summary]
DETAILED: [your detailed summary]
MATTERS: [why it matters]`;

      let response: string;
      
      try {
        response = await openaiService.generateStructuredSummaries(prompt);
      } catch (error) {
        logger.warn('OpenAI failed for summaries, trying Gemini');
        response = await geminiService.generateStructuredSummaries(prompt);
      }

      const summaries = this.parseSummaries(response);
      
      return summaries;

    } catch (error) {
      logger.error('Error generating summaries:', error);
      return {
        quickSummary: title,
        detailedSummary: content.substring(0, 300),
        whyItMatters: 'Significant development in the tech industry.'
      };
    }
  }

  private parseSummaries(response: string): {
    quickSummary: string;
    detailedSummary: string;
    whyItMatters: string;
  } {
    try {
      const quickMatch = response.match(/QUICK:\s*(.+?)(?=DETAILED:|$)/s);
      const detailedMatch = response.match(/DETAILED:\s*(.+?)(?=MATTERS:|$)/s);
      const mattersMatch = response.match(/MATTERS:\s*(.+?)$/s);

      return {
        quickSummary: quickMatch?.[1]?.trim() || 'Breaking tech news',
        detailedSummary: detailedMatch?.[1]?.trim() || response.substring(0, 300),
        whyItMatters: mattersMatch?.[1]?.trim() || 'Important industry development'
      };
    } catch (error) {
      logger.error('Error parsing summaries:', error);
      return {
        quickSummary: 'Breaking tech news',
        detailedSummary: response.substring(0, 300),
        whyItMatters: 'Important industry development'
      };
    }
  }

  private async determineCategory(title: string, description: string): Promise<ArticleCategory> {
    try {
      const text = `${title} ${description}`.toLowerCase();
      
      if (text.includes('ai') || 
          text.includes('artificial intelligence') || 
          text.includes('chatgpt') || 
          text.includes('gpt') ||
          text.includes('openai')) {
        return ArticleCategory.AI;
      }
      
      if (text.includes('machine learning') || 
          text.includes('deep learning') || 
          text.includes('neural network') ||
          text.includes('ml model')) {
        return ArticleCategory.MACHINE_LEARNING;
      }
      
      if (text.includes('startup') || 
          text.includes('founder') || 
          text.includes('entrepreneur')) {
        return ArticleCategory.STARTUPS;
      }
      
      if (text.includes('funding') || 
          text.includes('investment') || 
          text.includes('venture capital') ||
          text.includes('series a') ||
          text.includes('series b')) {
        return ArticleCategory.FUNDING;
      }
      
      return ArticleCategory.TECHNOLOGY;

    } catch (error) {
      logger.error('Error determining category:', error);
      return ArticleCategory.TECHNOLOGY;
    }
  }

  private getSourceId(sourceName: string): string {
    const normalized = sourceName.toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');
    
    for (const publisher of TOP_TECH_PUBLISHERS) {
      if (normalized.includes(publisher) || publisher.includes(normalized)) {
        return publisher;
      }
    }
    
    return 'default';
  }

  async saveProcessedArticles(articles: ProcessedArticle[]): Promise<{
    saved: number;
    skipped: number;
    errors: number;
  }> {
    let saved = 0;
    let skipped = 0;
    let errors = 0;

    for (const articleData of articles) {
      try {
        const existing = await Article.findOne({ sourceUrl: articleData.sourceUrl });
        
        if (existing) {
          logger.info(`Article already exists: ${articleData.title}`);
          skipped++;
          continue;
        }

        const article = new Article(articleData);
        await article.save();
        
        logger.info(`Saved article: ${articleData.title}`);
        saved++;

      } catch (error: any) {
        logger.error(`Error saving article: ${articleData.title}`, error);
        errors++;
      }
    }

    return { saved, skipped, errors };
  }

  async fetchProcessAndSave(limit: number = 10): Promise<{
    processed: number;
    saved: number;
    skipped: number;
    errors: number;
  }> {
    try {
      logger.info(`Starting full news pipeline for ${limit} articles...`);

      const processedArticles = await this.fetchAndProcessNews(limit);
      
      if (processedArticles.length === 0) {
        return { processed: 0, saved: 0, skipped: 0, errors: 0 };
      }

      const saveResults = await this.saveProcessedArticles(processedArticles);

      logger.info('News processing pipeline completed', {
        processed: processedArticles.length,
        ...saveResults
      });

      return {
        processed: processedArticles.length,
        ...saveResults
      };

    } catch (error) {
      logger.error('Error in fetchProcessAndSave:', error);
      throw error;
    }
  }
}

export const newsProcessorService = new NewsProcessorService();
