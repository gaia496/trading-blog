import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { Calendar, Tag } from "lucide-react";

interface Props {
  article: Article;
  featured?: boolean;
}

export function ArticleCard({ article, featured = false }: Props) {
  if (featured) {
    return (
      <Link href={`/articles/${article.slug}`} className="group block">
        <article className="relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-[#13161e] to-[#0f1118] transition-all duration-300 hover:border-amber-500/20 hover:shadow-xl hover:shadow-amber-500/5">
          {article.coverImage ? (
            <div className="relative h-52 w-full overflow-hidden">
              <Image
                src={article.coverImage}
                alt={article.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f1118] to-transparent" />
            </div>
          ) : (
            <div className="flex h-52 items-center justify-center bg-gradient-to-br from-amber-500/10 to-amber-900/5">
              <span className="text-5xl opacity-20">📈</span>
            </div>
          )}
          <div className="p-5">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {article.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-400"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="text-base font-bold text-white leading-snug mb-2 group-hover:text-amber-400 transition-colors line-clamp-2">
              {article.title}
            </h2>
            <p className="text-sm text-gray-500 line-clamp-2 mb-4">{article.excerpt}</p>
            <div className="flex items-center gap-1 text-xs text-gray-600">
              <Calendar size={11} />
              <span>{formatDate(article.publishedAt)}</span>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/articles/${article.slug}`} className="group block">
      <article className="flex gap-4 rounded-xl border border-white/5 bg-[#13161e] p-4 transition-all hover:border-amber-500/20 hover:bg-[#15181f]">
        {article.coverImage && (
          <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg">
            <Image src={article.coverImage} alt={article.title} fill className="object-cover" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap gap-1 mb-1.5">
            {article.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-400">
                {tag}
              </span>
            ))}
          </div>
          <h2 className="text-sm font-semibold text-white leading-snug mb-1.5 group-hover:text-amber-400 transition-colors line-clamp-2">
            {article.title}
          </h2>
          <p className="text-xs text-gray-500 line-clamp-1 mb-2">{article.excerpt}</p>
          <div className="flex items-center gap-1 text-[10px] text-gray-600">
            <Calendar size={10} />
            <span>{formatDate(article.publishedAt)}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
