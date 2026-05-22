import Link from "next/link";
import { getPublishedArticles, getAllTags, getAllCategories } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";

interface Props {
  searchParams: Promise<{ tag?: string; category?: string }>;
}

export default async function ArticlesPage({ searchParams }: Props) {
  const { tag, category } = await searchParams;
  let articles = getPublishedArticles();

  if (tag) {
    articles = articles.filter((a) =>
      a.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
    );
  }
  if (category) {
    articles = articles.filter((a) => a.category === category);
  }

  const tags = getAllTags();
  const categories = getAllCategories();
  const activeTag = tag ?? null;
  const activeCategory = category ?? null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white mb-1">記事一覧</h1>
        <p className="text-sm text-gray-500">{articles.length}件の記事</p>
      </div>

      {/* Tag filters */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          <Link
            href="/articles"
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              !activeTag && !activeCategory
                ? "bg-amber-500 text-black"
                : "border border-white/10 text-gray-400 hover:border-amber-500/30 hover:text-amber-400"
            }`}
          >
            すべて
          </Link>
          {tags.map(({ tag: t, count }) => (
            <Link
              key={t}
              href={`/articles?tag=${encodeURIComponent(t)}`}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                activeTag === t
                  ? "bg-amber-500 text-black"
                  : "border border-white/10 text-gray-400 hover:border-amber-500/30 hover:text-amber-400"
              }`}
            >
              {t} ({count})
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {articles.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {articles.map((a) => (
                <ArticleCard key={a.id} article={a} featured />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 py-20 text-center">
              <p className="text-gray-500 text-sm">
                {activeTag ? `「${activeTag}」の記事はまだありません` : "記事がありません"}
              </p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-5">
          <div className="rounded-xl border border-white/5 bg-[#13161e] p-5">
            <h3 className="text-sm font-bold text-white mb-3">カテゴリ</h3>
            <div className="space-y-1">
              {categories.map(({ category: c, count }) => (
                <Link
                  key={c}
                  href={`/articles?category=${encodeURIComponent(c)}`}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs transition-colors ${
                    activeCategory === c
                      ? "bg-amber-500/10 text-amber-400"
                      : "text-gray-400 hover:bg-white/3 hover:text-white"
                  }`}
                >
                  {c}
                  <span className="text-gray-600">{count}</span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
