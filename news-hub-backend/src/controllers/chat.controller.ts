import { Request, Response } from 'express';
import { Chat } from '../models/Chat.js';
import { Article } from '../models/Article.js';
import { openaiService } from '../services/openai.service.js';
import { geminiService } from '../services/gemini.service.js';
import { logger } from '../utils/logger.js';
import { v4 as uuidv4 } from 'uuid';

export class ChatController {
  // Create a new chat session
  async createChat(req: Request, res: Response) {
    try {
      const { articleId, articleTitle, initialMessage } = req.body;

      if (!articleId || !articleTitle) {
        return res.status(400).json({
          success: false,
          error: 'Article ID and title are required',
        });
      }

      // Verify article exists
      const article = await Article.findById(articleId);
      if (!article) {
        return res.status(404).json({
          success: false,
          error: 'Article not found',
        });
      }

      const sessionId = uuidv4();
      const messages = [];

      if (initialMessage) {
        messages.push({
          id: uuidv4(),
          text: initialMessage,
          isUser: true,
          timestamp: new Date(),
        });
      }

      const chat = new Chat({
        sessionId,
        articleId,
        articleTitle,
        messages,
      });

      await chat.save();

      logger.info(`Chat session created: ${sessionId}`);

      res.status(201).json({
        success: true,
        data: chat,
      });
    } catch (error: any) {
      logger.error('Error creating chat:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to create chat',
      });
    }
  }

  // Add message to existing chat
  async addMessage(req: Request, res: Response) {
    try {
      const { sessionId } = req.params;
      const { text, isUser } = req.body;

      if (!text || typeof isUser !== 'boolean') {
        return res.status(400).json({
          success: false,
          error: 'Message text and isUser flag are required',
        });
      }

      const chat = await Chat.findOne({ sessionId });
      if (!chat) {
        return res.status(404).json({
          success: false,
          error: 'Chat session not found',
        });
      }

      const message = {
        id: uuidv4(),
        text,
        isUser,
        timestamp: new Date(),
      };

      chat.messages.push(message);
      await chat.save();

      logger.info(`Message added to session: ${sessionId}`);

      res.json({
        success: true,
        data: { chat, newMessage: message },
      });
    } catch (error: any) {
      logger.error('Error adding message:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to add message',
      });
    }
  }

  // Generate AI response to user message with article context
  async generateResponse(req: Request, res: Response) {
    try {
      const { sessionId } = req.params;
      const { userMessage } = req.body;

      if (!userMessage) {
        return res.status(400).json({
          success: false,
          error: 'User message is required',
        });
      }

      const chat = await Chat.findOne({ sessionId });
      if (!chat) {
        return res.status(404).json({
          success: false,
          error: 'Chat session not found',
        });
      }

      const article = await Article.findById(chat.articleId);
      if (!article) {
        return res.status(404).json({
          success: false,
          error: 'Associated article not found',
        });
      }

      const userMsg = {
        id: uuidv4(),
        text: userMessage,
        isUser: true,
        timestamp: new Date(),
      };
      chat.messages.push(userMsg);

      const conversationHistory = chat.messages
        .slice(-10)
        .map(msg => `${msg.isUser ? 'User' : 'Assistant'}: ${msg.text}`)
        .join('\n');

      const contextPrompt = `You are an AI assistant helping users understand a tech news article. 

Article Title: ${article.title}
Article Summary: ${article.detailedSummary}
Why It Matters: ${article.whyItMatters}
Full Content: ${article.originalContent.substring(0, 2000)}

Previous conversation:
${conversationHistory}

User: ${userMessage}

Provide a helpful, informative response based on the article content. Be conversational but accurate.`;

      let aiResponse: string;
      try {
        aiResponse = await openaiService.summarizeArticle('Chat Response', contextPrompt);
      } catch (error) {
        logger.warn('OpenAI failed for chat, trying Gemini');
        aiResponse = await geminiService.summarizeArticle('Chat Response', contextPrompt);
      }

      const aiMsg = {
        id: uuidv4(),
        text: aiResponse,
        isUser: false,
        timestamp: new Date(),
      };
      chat.messages.push(aiMsg);

      await chat.save();

      logger.info(`AI response generated for session: ${sessionId}`);

      res.json({
        success: true,
        data: {
          userMessage: userMsg,
          aiResponse: aiMsg,
          chat: chat,
        },
      });
    } catch (error: any) {
      logger.error('Error generating response:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to generate response',
      });
    }
  }

  // Get chat by session ID
  async getChatBySession(req: Request, res: Response) {
    try {
      const { sessionId } = req.params;

      const chat = await Chat.findOne({ sessionId }).populate('articleId');

      if (!chat) {
        return res.status(404).json({
          success: false,
          error: 'Chat session not found',
        });
      }

      res.json({
        success: true,
        data: chat,
      });
    } catch (error: any) {
      logger.error('Error getting chat:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to get chat',
      });
    }
  }

  // Get all chats for an article
  async getChatsByArticle(req: Request, res: Response) {
    try {
      const { articleId } = req.params;
      const { limit = 10, page = 1 } = req.query;

      const chats = await Chat.find({ articleId })
        .sort({ updatedAt: -1 })
        .limit(parseInt(limit as string))
        .skip((parseInt(page as string) - 1) * parseInt(limit as string));

      const total = await Chat.countDocuments({ articleId });

      res.json({
        success: true,
        data: {
          chats,
          pagination: {
            page: parseInt(page as string),
            limit: parseInt(limit as string),
            total,
            pages: Math.ceil(total / parseInt(limit as string)),
          },
        },
      });
    } catch (error: any) {
      logger.error('Error getting chats by article:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to get chats',
      });
    }
  }

  // Get recent chats
  async getRecentChats(req: Request, res: Response) {
    try {
      const { limit = 10, page = 1 } = req.query;

      const chats = await Chat.find()
        .sort({ updatedAt: -1 })
        .limit(parseInt(limit as string))
        .skip((parseInt(page as string) - 1) * parseInt(limit as string))
        .populate('articleId');

      const total = await Chat.countDocuments();

      res.json({
        success: true,
        data: {
          chats,
          pagination: {
            page: parseInt(page as string),
            limit: parseInt(limit as string),
            total,
            pages: Math.ceil(total / parseInt(limit as string)),
          },
        },
      });
    } catch (error: any) {
      logger.error('Error getting recent chats:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to get chats',
      });
    }
  }

  // Delete chat session
  async deleteChat(req: Request, res: Response) {
    try {
      const { sessionId } = req.params;

      const chat = await Chat.findOneAndDelete({ sessionId });

      if (!chat) {
        return res.status(404).json({
          success: false,
          error: 'Chat session not found',
        });
      }

      logger.info(`Chat session deleted: ${sessionId}`);

      res.json({
        success: true,
        message: 'Chat session deleted successfully',
      });
    } catch (error: any) {
      logger.error('Error deleting chat:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to delete chat',
      });
    }
  }
}

export const chatController = new ChatController();
