import { getArticlesByTag, getAllTags } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import Link from "next/link";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ tag: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  return { title: `#${decoded}`, description: `${decoded} タグの記事一覧` };
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  const articles = getArticlesByTag(decoded);
  const allTags = getAllTags();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="rounded-full bg-amber-500/10 px-3 py-1 text-sm font-bold text-amber-400">
            #{decoded}
          </span>
        </div>
        <h1 className="text-2xl font-black text-white">タグ: {decoded}</h1>
        <p className="text-sm text-gray-500">{articles.length}件の記事</p>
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
              <p className="text-gray-500 text-sm">このタグの記事はまだありません</p>
            </div>
          )}
        </div>

        <aside>
          <div className="rounded-xl border border-white/5 bg-[#13161e] p-5">
            <h3 className="text-sm font-bold text-white mb-3">すべてのタグ</h3>
            <div className="flex flex-wrap gap-2">
              {allTags.map(({ tag: t, count }) => (
                <Link
                  key={t}
                  href={`/tag/${encodeURIComponent(t)}`}
                  className={`rounded-full px-2.5 py-1 text-xs transition-colors ${
                    t === decoded
                      ? "bg-amber-500 text-black font-semibold"
                      : "border border-white/10 text-gray-400 hover:border-amber-500/30 hover:text-amber-400"
                  }`}
                >
                  {t} ({count})
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
