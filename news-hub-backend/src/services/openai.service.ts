import OpenAI from 'openai';
import { logger } from '../utils/logger.js';

let openai: OpenAI;

const getOpenAIInstance = (): OpenAI => {
  if (!openai) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error('OPENAI_API_KEY is not defined in environment variables');
    }
    openai = new OpenAI({ apiKey });
  }
  return openai;
};

export class OpenAIService {
  async summarizeArticle(title: string, content: string): Promise<string> {
    try {
      const client = getOpenAIInstance();
      
      const prompt = `Summarize the following news article in 2-3 concise sentences, highlighting the key points:

Title: ${title}

Content: ${content}

Summary:`;

      const completion = await client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a professional news summarizer. Provide concise, accurate summaries of news articles.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 150,
        temperature: 0.7,
      });

      const summary = completion.choices[0]?.message?.content || '';
      
      logger.info('Article summarized successfully with OpenAI');
      return summary.trim();
    } catch (error) {
      logger.error('Error summarizing article with OpenAI:', error);
      throw error;
    }
  }

  async analyzeMultipleArticles(articles: Array<{ title: string; description: string }>): Promise<string> {
    try {
      const client = getOpenAIInstance();
      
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

      const completion = await client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a news analyst providing insightful analysis of multiple news articles.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 300,
        temperature: 0.7,
      });

      const analysis = completion.choices[0]?.message?.content || '';
      
      logger.info('Articles analyzed successfully with OpenAI');
      return analysis.trim();
    } catch (error) {
      logger.error('Error analyzing articles with OpenAI:', error);
      throw error;
    }
  }

  async categorizeArticle(title: string, description: string): Promise<string> {
    try {
      const client = getOpenAIInstance();
      
      const prompt = `Categorize the following news article into ONE of these categories: 
business, entertainment, general, health, science, sports, technology

Title: ${title}
Description: ${description}

Category (respond with only the category name):`;

      const completion = await client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a news categorization expert. Respond with only one word: the category name.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 10,
        temperature: 0.3,
      });

      const category = completion.choices[0]?.message?.content?.trim().toLowerCase() || 'general';
      
      logger.info(`Article categorized as: ${category} with OpenAI`);
      return category;
    } catch (error) {
      logger.error('Error categorizing article with OpenAI:', error);
      throw error;
    }
  }

  async generateNewsInsights(articles: Array<{ title: string; description: string; source: string }>): Promise<string> {
    try {
      const client = getOpenAIInstance();
      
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

      const completion = await client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a news trends analyst providing insights on current events and emerging patterns.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 400,
        temperature: 0.7,
      });

      const insights = completion.choices[0]?.message?.content || '';
      
      logger.info('News insights generated successfully with OpenAI');
      return insights.trim();
    } catch (error) {
      logger.error('Error generating insights with OpenAI:', error);
      throw error;
    }
  }

  async selectRelevantArticles(prompt: string): Promise<string> {
    try {
      const client = getOpenAIInstance();
      
      const completion = await client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are an expert tech news curator. Respond only with comma-separated numbers.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 50,
        temperature: 0.3,
      });

      const result = completion.choices[0]?.message?.content || '1,2,3,4,5,6,7,8,9,10';
      
      logger.info('Article selection completed with OpenAI');
      return result.trim();
    } catch (error) {
      logger.error('Error selecting articles with OpenAI:', error);
      throw error;
    }
  }

  async generateStructuredSummaries(prompt: string): Promise<string> {
    try {
      const client = getOpenAIInstance();
      
      const completion = await client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a professional tech news editor. Follow the exact format requested in the prompt.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 500,
        temperature: 0.7,
      });

      const result = completion.choices[0]?.message?.content || '';
      
      logger.info('Structured summaries generated with OpenAI');
      return result.trim();
    } catch (error) {
      logger.error('Error generating structured summaries with OpenAI:', error);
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
      const client = getOpenAIInstance();
      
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

      const completion = await client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are preparing context for an AI assistant to discuss tech articles.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 600,
        temperature: 0.7,
      });

      const context = completion.choices[0]?.message?.content || article.detailedSummary;
      
      logger.info('Chatbot context generated with OpenAI');
      return context.trim();
    } catch (error) {
      logger.error('Error generating chatbot context with OpenAI:', error);
      throw error;
    }
  }
}

export const openaiService = new OpenAIService();
