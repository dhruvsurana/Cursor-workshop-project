declare module 'newsapi' {
  export interface NewsAPIOptions {
    q?: string;
    sources?: string;
    language?: string;
    sortBy?: 'relevancy' | 'popularity' | 'publishedAt';
    pageSize?: number;
    page?: number;
    from?: string;
    to?: string;
  }

  export interface TopHeadlinesOptions {
    country?: string;
    category?: 'business' | 'entertainment' | 'general' | 'health' | 'science' | 'sports' | 'technology';
    sources?: string;
    q?: string;
    pageSize?: number;
    page?: number;
  }

  export interface SourcesOptions {
    category?: string;
    language?: string;
    country?: string;
  }

  export interface Article {
    source: {
      id: string | null;
      name: string;
    };
    author: string | null;
    title: string;
    description: string;
    url: string;
    urlToImage: string;
    publishedAt: string;
    content: string;
  }

  export interface Source {
    id: string;
    name: string;
    description: string;
    url: string;
    category: string;
    language: string;
    country: string;
  }

  export interface NewsAPIResponse {
    status: string;
    totalResults: number;
    articles: Article[];
  }

  export interface SourcesResponse {
    status: string;
    sources: Source[];
  }

  class NewsAPI {
    constructor(apiKey: string);
    v2: {
      everything(options: NewsAPIOptions): Promise<NewsAPIResponse>;
      topHeadlines(options: TopHeadlinesOptions): Promise<NewsAPIResponse>;
      sources(options?: SourcesOptions): Promise<SourcesResponse>;
    };
  }

  export = NewsAPI;
}
