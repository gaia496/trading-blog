export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  tags: string[];
  category: string;
  status: "draft" | "published";
  publishedAt: string;
  updatedAt: string;
  author: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  author: string;
}

export interface ArticlesStore {
  articles: Article[];
}
