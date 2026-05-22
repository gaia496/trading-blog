import fs from "fs";
import path from "path";
import type { Article, ArticlesStore, SiteConfig } from "./types";

const ARTICLES_PATH = path.join(process.cwd(), "data", "articles.json");
const CONFIG_PATH = path.join(process.cwd(), "data", "config.json");

export function readArticles(): Article[] {
  const raw = fs.readFileSync(ARTICLES_PATH, "utf-8");
  const store: ArticlesStore = JSON.parse(raw);
  return store.articles;
}

function writeArticles(articles: Article[]): void {
  fs.writeFileSync(ARTICLES_PATH, JSON.stringify({ articles }, null, 2), "utf-8");
}

export function readConfig(): SiteConfig {
  return JSON.parse(fs.readFileSync(CONFIG_PATH, "utf-8"));
}

export function writeConfig(config: SiteConfig): void {
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), "utf-8");
}

export function getPublishedArticles(): Article[] {
  return readArticles()
    .filter((a) => a.status === "published")
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getAllArticles(): Article[] {
  return readArticles().sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export function getArticleBySlug(slug: string): Article | undefined {
  return readArticles().find((a) => a.slug === slug && a.status === "published");
}

export function getArticleById(id: string): Article | undefined {
  return readArticles().find((a) => a.id === id);
}

export function getArticlesByTag(tag: string): Article[] {
  return getPublishedArticles().filter((a) =>
    a.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
  );
}

export function searchArticles(query: string): Article[] {
  const q = query.toLowerCase();
  return getPublishedArticles().filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.content.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q)) ||
      a.category.toLowerCase().includes(q)
  );
}

export function getAllTags(): { tag: string; count: number }[] {
  const articles = getPublishedArticles();
  const counts: Record<string, number> = {};
  articles.forEach((a) => {
    a.tags.forEach((t) => {
      counts[t] = (counts[t] ?? 0) + 1;
    });
  });
  return Object.entries(counts)
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}

export function getAllCategories(): { category: string; count: number }[] {
  const articles = getPublishedArticles();
  const counts: Record<string, number> = {};
  articles.forEach((a) => {
    counts[a.category] = (counts[a.category] ?? 0) + 1;
  });
  return Object.entries(counts)
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);
}

export function saveArticle(article: Article): void {
  const articles = readArticles();
  const idx = articles.findIndex((a) => a.id === article.id);
  if (idx >= 0) {
    articles[idx] = article;
  } else {
    articles.push(article);
  }
  writeArticles(articles);
}

export function deleteArticle(id: string): void {
  const articles = readArticles().filter((a) => a.id !== id);
  writeArticles(articles);
}
