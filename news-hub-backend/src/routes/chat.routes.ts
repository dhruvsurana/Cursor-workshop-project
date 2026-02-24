import { Router } from 'express';
import { chatController } from '../controllers/chat.controller.js';

const router = Router();

// Create new chat session
router.post('/', chatController.createChat);

// Add message to chat
router.post('/:sessionId/message', chatController.addMessage);

// Generate AI response with article context
router.post('/:sessionId/response', chatController.generateResponse);

// Get chat by session ID
router.get('/session/:sessionId', chatController.getChatBySession);

// Get all chats for an article
router.get('/article/:articleId', chatController.getChatsByArticle);

// Get recent chats
router.get('/recent', chatController.getRecentChats);

// Delete chat session
router.delete('/:sessionId', chatController.deleteChat);

export default router;
