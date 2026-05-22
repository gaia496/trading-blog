import { searchArticles } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { SearchForm } from "@/components/SearchForm";
import type { Metadata } from "next";

interface Props {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { q } = await searchParams;
  return { title: q ? `「${q}」の検索結果` : "サイト内検索" };
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q ?? "";
  const results = query ? searchArticles(query) : [];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-black text-white mb-6">サイト内検索</h1>

      <SearchForm initialQuery={query} />

      {query && (
        <div className="mt-8">
          <p className="text-sm text-gray-500 mb-5">
            「<span className="text-white">{query}</span>」の検索結果：{results.length}件
          </p>
          {results.length > 0 ? (
            <div className="space-y-3">
              {results.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 py-16 text-center">
              <p className="text-gray-500 text-sm">該当する記事が見つかりませんでした</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
