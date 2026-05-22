import Link from "next/link";
import { getPublishedArticles, getAllTags } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { TrendingUp, ArrowRight } from "lucide-react";

export default function HomePage() {
  const articles = getPublishedArticles();
  const featured = articles.slice(0, 3);
  const recent = articles.slice(3, 8);
  const tags = getAllTags();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent" />
        <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-amber-500/3 blur-3xl" />
        <div className="mx-auto max-w-6xl px-4 py-16 relative">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-amber-500" />
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-500">
              Trading Media
            </span>
          </div>
          <h1 className="text-4xl font-black text-white mb-3 leading-tight md:text-5xl">
            トレードの<span className="text-amber-400">勝ち方</span>を、<br />
            データで学ぶ。
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mb-8">
            FX・株式・仮想通貨のトレード手法、ツール、書籍レビューを実践ベースで発信するメディア。
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/articles"
              className="flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-black transition-opacity hover:opacity-80"
            >
              記事一覧を見る <ArrowRight size={15} />
            </Link>
            <Link
              href="/tag/FX"
              className="flex items-center gap-2 rounded-xl border border-white/10 px-5 py-2.5 text-sm font-semibold text-gray-300 transition-colors hover:border-white/20 hover:text-white"
            >
              FXを学ぶ
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Featured */}
            {featured.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <TrendingUp size={16} className="text-amber-400" />
                    注目の記事
                  </h2>
                  <Link href="/articles" className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1">
                    すべて見る <ArrowRight size={12} />
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {featured.map((a, i) => (
                    <div key={a.id} className={i === 0 ? "sm:col-span-2 xl:col-span-2" : ""}>
                      <ArticleCard article={a} featured={i === 0} />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Recent */}
            {recent.length > 0 && (
              <section>
                <h2 className="text-base font-bold text-white mb-4">最新記事</h2>
                <div className="space-y-3">
                  {recent.map((a) => (
                    <ArticleCard key={a.id} article={a} />
                  ))}
                </div>
              </section>
            )}

            {articles.length === 0 && (
              <div className="rounded-2xl border border-dashed border-white/10 py-20 text-center">
                <p className="text-gray-500 text-sm mb-3">記事がまだありません</p>
                <Link
                  href="/admin/new"
                  className="text-amber-400 text-sm hover:text-amber-300"
                >
                  最初の記事を書く →
                </Link>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Tags */}
            <div className="rounded-xl border border-white/5 bg-[#13161e] p-5">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                タグ一覧
              </h3>
              {tags.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {tags.map(({ tag, count }) => (
                    <Link
                      key={tag}
                      href={`/tag/${encodeURIComponent(tag)}`}
                      className="flex items-center gap-1 rounded-full border border-white/5 bg-white/3 px-3 py-1 text-xs text-gray-400 transition-colors hover:border-amber-500/30 hover:text-amber-400"
                    >
                      {tag}
                      <span className="text-[10px] text-gray-600">{count}</span>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-600">タグがまだありません</p>
              )}
            </div>

            {/* About */}
            <div className="rounded-xl border border-white/5 bg-[#13161e] p-5">
              <h3 className="text-sm font-bold text-white mb-3">このサイトについて</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                FX・株式・仮想通貨のトレード手法、ツール紹介、書籍レビューを中心に発信しています。
                実践的な情報を届けることを目指しています。
              </p>
            </div>

            {/* Categories quick links */}
            <div className="rounded-xl border border-white/5 bg-[#13161e] p-5">
              <h3 className="text-sm font-bold text-white mb-4">カテゴリ</h3>
              <nav className="space-y-2">
                {[
                  { label: "FX基礎", href: "/tag/FX" },
                  { label: "テクニカル分析", href: "/tag/テクニカル分析" },
                  { label: "ファンダメンタルズ", href: "/tag/ファンダメンタルズ" },
                  { label: "書籍レビュー", href: "/tag/書籍" },
                  { label: "ツール・アプリ", href: "/tag/ツール" },
                  { label: "メンタル・心理", href: "/tag/メンタル" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-xs text-gray-400 transition-colors hover:bg-white/3 hover:text-amber-400"
                  >
                    {item.label}
                    <ArrowRight size={10} />
                  </Link>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
