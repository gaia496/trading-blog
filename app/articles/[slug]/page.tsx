import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getArticleBySlug, getPublishedArticles } from "@/lib/articles";
import { formatDate } from "@/lib/utils";
import { marked } from "marked";
import { Calendar, Tag, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const html = await marked(article.content);
  const related = getPublishedArticles()
    .filter((a) => a.id !== article.id && a.tags.some((t) => article.tags.includes(t)))
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Article */}
        <article className="lg:col-span-2">
          {/* Back */}
          <Link
            href="/articles"
            className="mb-6 flex items-center gap-1.5 text-xs text-gray-500 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft size={12} /> 記事一覧に戻る
          </Link>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {article.tags.map((tag) => (
              <Link
                key={tag}
                href={`/tag/${encodeURIComponent(tag)}`}
                className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-400 hover:bg-amber-500/20 transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-2xl font-black text-white leading-tight mb-4 md:text-3xl">
            {article.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 mb-6 pb-6 border-b border-white/5">
            <span className="flex items-center gap-1">
              <Calendar size={11} /> {formatDate(article.publishedAt)}
            </span>
            <span>{article.author}</span>
          </div>

          {/* Cover image */}
          {article.coverImage && (
            <div className="relative mb-8 h-64 w-full overflow-hidden rounded-2xl md:h-80">
              <Image src={article.coverImage} alt={article.title} fill className="object-cover" />
            </div>
          )}

          {/* Content */}
          <div
            className="article-body"
            dangerouslySetInnerHTML={{ __html: html }}
          />

          {/* Bottom tags */}
          <div className="mt-10 pt-6 border-t border-white/5">
            <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
              <Tag size={11} /> タグ
            </p>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/tag/${encodeURIComponent(tag)}`}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400 hover:border-amber-500/30 hover:text-amber-400 transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="space-y-5">
          {related.length > 0 && (
            <div className="rounded-xl border border-white/5 bg-[#13161e] p-5">
              <h3 className="text-sm font-bold text-white mb-4">関連記事</h3>
              <div className="space-y-4">
                {related.map((a) => (
                  <Link key={a.id} href={`/articles/${a.slug}`} className="group block">
                    <p className="text-xs font-semibold text-gray-300 group-hover:text-amber-400 transition-colors line-clamp-2 mb-1">
                      {a.title}
                    </p>
                    <p className="text-[10px] text-gray-600">{formatDate(a.publishedAt)}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-xl border border-amber-500/10 bg-amber-500/3 p-5">
            <p className="text-xs font-bold text-amber-400 mb-2">免責事項</p>
            <p className="text-[10px] text-gray-500 leading-relaxed">
              当サイトの情報は教育目的であり、投資の勧誘を目的とするものではありません。
              投資判断はご自身の責任でお願いします。
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
