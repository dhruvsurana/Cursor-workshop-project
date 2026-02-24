import { GoogleGenerativeAI } from '@google/generative-ai';
import { logger } from '../utils/logger.js';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export class GeminiService {
  private model;

  constructor() {
    this.model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
  }

  async summarizeArticle(title: string, content: string): Promise<string> {
    try {
      const prompt = `Summarize the following news article in 2-3 concise sentences, highlighting the key points:

Title: ${title}

Content: ${content}

Summary:`;

      const result = await this.model.generateContent(prompt);
      const summary = result.response.text();
      
      logger.info('Article summarized successfully');
      return summary;
    } catch (error) {
      logger.error('Error summarizing article:', error);
      throw error;
    }
  }

  async analyzeMultipleArticles(articles: Array<{ title: string; description: string }>): Promise<string> {
    try {
      const articlesText = articles
        .map((article, index) => `${index + 1}. ${article.title}\n   ${article.description}`)
        .join('\n\n');

      const prompt = `Analyze the following news articles and provide:
1. Common themes or topics
2. Overall sentiment
3. Key insights

Articles:
${articlesText}

Analysis:`;

      const result = await this.model.generateContent(prompt);
      const analysis = result.response.text();
      
      logger.info('Articles analyzed successfully');
      return analysis;
    } catch (error) {
      logger.error('Error analyzing articles:', error);
      throw error;
    }
  }

  async categorizeArticle(title: string, description: string): Promise<string> {
    try {
      const prompt = `Categorize the following news article into ONE of these categories: 
business, entertainment, general, health, science, sports, technology

Title: ${title}
Description: ${description}

Category (respond with only the category name):`;

      const result = await this.model.generateContent(prompt);
      const category = result.response.text().trim().toLowerCase();
      
      logger.info(`Article categorized as: ${category}`);
      return category;
    } catch (error) {
      logger.error('Error categorizing article:', error);
      throw error;
    }
  }

  async generateNewsInsights(articles: Array<{ title: string; description: string; source: string }>): Promise<string> {
    try {
      const articlesText = articles
        .map((article, index) => 
          `${index + 1}. [${article.source}] ${article.title}\n   ${article.description}`
        )
        .join('\n\n');

      const prompt = `Based on these recent news articles, provide:
1. Top 3 trending topics
2. Notable developments or breaking news
3. Emerging patterns or trends

Articles:
${articlesText}

Insights:`;

      const result = await this.model.generateContent(prompt);
      const insights = result.response.text();
      
      logger.info('News insights generated successfully');
      return insights;
    } catch (error) {
      logger.error('Error generating insights:', error);
      throw error;
    }
  }

  async selectRelevantArticles(prompt: string): Promise<string> {
    try {
      const result = await this.model.generateContent(prompt);
      const selection = result.response.text();
      
      logger.info('Article selection completed with Gemini');
      return selection;
    } catch (error) {
      logger.error('Error selecting articles with Gemini:', error);
      throw error;
    }
  }

  async generateStructuredSummaries(prompt: string): Promise<string> {
    try {
      const result = await this.model.generateContent(prompt);
      const summaries = result.response.text();
      
      logger.info('Structured summaries generated with Gemini');
      return summaries;
    } catch (error) {
      logger.error('Error generating structured summaries with Gemini:', error);
      throw error;
    }
  }

  async generateChatbotContext(article: {
    title: string;
    content: string;
    quickSummary: string;
    detailedSummary: string;
    whyItMatters: string;
  }): Promise<string> {
    try {
      const prompt = `Create a comprehensive context for an AI chatbot to discuss this article knowledgeably:

Title: ${article.title}
Quick Summary: ${article.quickSummary}
Detailed Summary: ${article.detailedSummary}
Why It Matters: ${article.whyItMatters}
Full Content: ${article.content}

Provide a structured context that includes:
- Key facts and claims
- Technical details
- Industry implications
- Related concepts
- Potential discussion points`;

      const result = await this.model.generateContent(prompt);
      const context = result.response.text();
      
      logger.info('Chatbot context generated with Gemini');
      return context;
    } catch (error) {
      logger.error('Error generating chatbot context with Gemini:', error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
