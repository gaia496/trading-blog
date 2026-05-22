import { NextRequest, NextResponse } from "next/server";
import { getArticleById, saveArticle, deleteArticle } from "@/lib/articles";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = getArticleById(id);
  if (!article) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(article);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const existing = getArticleById(id);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const body = await req.json();
  const now = new Date().toISOString();
  const updated = {
    ...existing,
    ...body,
    id,
    updatedAt: now,
    publishedAt: body.status === "published" && existing.status !== "published" ? now : (body.publishedAt ?? existing.publishedAt),
  };
  saveArticle(updated);
  return NextResponse.json(updated);
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  deleteArticle(id);
  return NextResponse.json({ ok: true });
}
