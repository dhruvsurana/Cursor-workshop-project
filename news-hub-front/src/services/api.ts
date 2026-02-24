const API_BASE_URL = "http://localhost:5001";

export interface Article {
  _id: string;
  title: string;
  coverImage: string;
  publisherName: string;
  publisherLogo: string;
  authorName: string;
  datePosted: string;
  quickSummary: string;
  detailedSummary: string;
  whyItMatters: string;
  sourceUrl: string;
  originalContent: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

interface ArticlesResponse {
  success: boolean;
  data: {
    articles: Article[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      pages: number;
    };
  };
}

interface SingleArticleResponse {
  success: boolean;
  data: Article;
}

interface ChatSession {
  sessionId: string;
  articleId: string;
  articleTitle: string;
  messages: ChatMessage[];
  _id: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
}

interface CreateChatResponse {
  success: boolean;
  data: ChatSession;
}

interface ChatResponseData {
  success: boolean;
  data: {
    userMessage: ChatMessage;
    aiResponse: ChatMessage;
    chat: ChatSession;
  };
}

export async function fetchArticles(
  page = 1,
  limit = 20,
  category?: string
): Promise<ArticlesResponse["data"]> {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });
  if (category) params.set("category", category);

  const res = await fetch(`${API_BASE_URL}/api/news/saved?${params}`);
  if (!res.ok) throw new Error("Failed to fetch articles");
  const json: ArticlesResponse = await res.json();
  return json.data;
}

export async function fetchArticleById(id: string): Promise<Article> {
  const res = await fetch(`${API_BASE_URL}/api/news/article/${id}`);
  if (!res.ok) throw new Error("Failed to fetch article");
  const json: SingleArticleResponse = await res.json();
  return json.data;
}

export async function createChatSession(
  articleId: string,
  articleTitle: string
): Promise<ChatSession> {
  const res = await fetch(`${API_BASE_URL}/api/chats`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ articleId, articleTitle }),
  });
  if (!res.ok) throw new Error("Failed to create chat session");
  const json: CreateChatResponse = await res.json();
  return json.data;
}

export async function sendChatMessage(
  sessionId: string,
  userMessage: string
): Promise<ChatResponseData["data"]> {
  const res = await fetch(
    `${API_BASE_URL}/api/chats/${sessionId}/response`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userMessage }),
    }
  );
  if (!res.ok) throw new Error("Failed to send message");
  const json: ChatResponseData = await res.json();
  return json.data;
}
