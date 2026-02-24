import { Router } from 'express';
import { newsController } from '../controllers/news.controller.js';

const router = Router();

router.get('/search', newsController.searchNews);

router.get('/top-headlines', newsController.getTopHeadlines);

router.get('/sources', newsController.getSources);

router.get('/apple', newsController.getAppleNews);

router.get('/us-headlines', newsController.getUSTopHeadlines);

router.get('/bbc', newsController.getBBCNews);

router.post('/save', newsController.saveArticle);

router.get('/saved', newsController.getSavedArticles);

router.delete('/saved/:id', newsController.deleteArticle);

router.post('/summarize', newsController.summarizeArticle);

router.post('/analyze', newsController.analyzeArticles);

router.post('/insights', newsController.getNewsInsights);

router.post('/fetch-and-process', newsController.fetchAndProcessNews);

router.get('/article/:id', newsController.getArticleById);

export default router;
