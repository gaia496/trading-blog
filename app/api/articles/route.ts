import { NextRequest, NextResponse } from "next/server";
import { getAllArticles, saveArticle } from "@/lib/articles";
import { generateId } from "@/lib/utils";
import type { Article } from "@/lib/types";

export async function GET() {
  return NextResponse.json(getAllArticles());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const now = new Date().toISOString();
  const article: Article = {
    id: generateId(),
    title: body.title,
    slug: body.slug,
    excerpt: body.excerpt ?? "",
    content: body.content ?? "",
    coverImage: body.coverImage ?? "",
    tags: body.tags ?? [],
    category: body.category ?? "",
    status: body.status ?? "draft",
    publishedAt: body.status === "published" ? now : body.publishedAt ?? now,
    updatedAt: now,
    author: body.author ?? "編集部",
  };
  saveArticle(article);
  return NextResponse.json(article);
}
