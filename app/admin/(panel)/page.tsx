import Link from "next/link";
import { getAllArticles } from "@/lib/articles";
import { formatDate } from "@/lib/utils";
import { PlusCircle, Edit2, Eye, FileText, TrendingUp } from "lucide-react";
import { AdminDeleteButton } from "@/components/AdminDeleteButton";
import { AdminStatusToggle } from "@/components/AdminStatusToggle";

interface Props {
  searchParams: Promise<{ filter?: string; q?: string }>;
}

export default async function AdminDashboard({ searchParams }: Props) {
  const { filter = "all", q = "" } = await searchParams;
  const all = getAllArticles();
  let articles = all;
  if (filter === "published") articles = all.filter((a) => a.status === "published");
  if (filter === "draft") articles = all.filter((a) => a.status === "draft");
  if (q) articles = articles.filter((a) => a.title.toLowerCase().includes(q.toLowerCase()));

  const publishedCount = all.filter((a) => a.status === "published").length;
  const draftCount = all.filter((a) => a.status === "draft").length;

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-black text-white">記事管理</h1>
          <p className="text-xs text-gray-500 mt-0.5">記事の追加・編集・削除</p>
        </div>
        <Link
          href="/admin/new"
          className="flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-black transition-opacity hover:opacity-80"
        >
          <PlusCircle size={15} /> 新しい記事を書く
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <StatCard icon={<FileText size={16} />} label="総記事数" value={all.length} color="indigo" />
        <StatCard icon={<Eye size={16} />} label="公開中" value={publishedCount} color="emerald" />
        <StatCard icon={<TrendingUp size={16} />} label="下書き" value={draftCount} color="amber" />
      </div>

      {/* Filter + search */}
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <div className="flex gap-1 rounded-xl border border-white/5 bg-[#0d1018] p-1">
          {[
            { value: "all", label: `すべて (${all.length})` },
            { value: "published", label: `公開中 (${publishedCount})` },
            { value: "draft", label: `下書き (${draftCount})` },
          ].map((tab) => (
            <Link
              key={tab.value}
              href={`/admin?filter=${tab.value}`}
              className={`rounded-lg px-4 py-1.5 text-xs font-medium transition-colors ${
                filter === tab.value ? "bg-white/8 text-white" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
        <form method="get" action="/admin" className="flex-1 max-w-xs">
          <input type="hidden" name="filter" value={filter} />
          <input
            name="q"
            defaultValue={q}
            placeholder="タイトルで検索..."
            className="w-full rounded-xl border border-white/5 bg-[#0d1018] px-4 py-2 text-sm text-white placeholder:text-gray-600 outline-none focus:border-amber-500/30"
          />
        </form>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-white/5 overflow-hidden">
        {articles.length > 0 ? (
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5 bg-[#0d1018]">
                <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-600">タイトル</th>
                <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-600 hidden sm:table-cell">タグ</th>
                <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-600">状態</th>
                <th className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-600 hidden md:table-cell">更新日</th>
                <th className="px-4 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-gray-600">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.03]">
              {articles.map((a) => (
                <tr key={a.id} className="group bg-[#0a0d13] hover:bg-[#0d1018] transition-colors">
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-white group-hover:text-amber-400 transition-colors line-clamp-1 max-w-xs">
                      {a.title}
                    </p>
                    {a.excerpt && (
                      <p className="text-[10px] text-gray-600 mt-0.5 line-clamp-1 max-w-xs">{a.excerpt}</p>
                    )}
                  </td>
                  <td className="px-4 py-4 hidden sm:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {a.tags.slice(0, 3).map((t) => (
                        <span key={t} className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-gray-500">{t}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <AdminStatusToggle id={a.id} status={a.status} />
                  </td>
                  <td className="px-4 py-4 hidden md:table-cell">
                    <span className="text-xs text-gray-600">{formatDate(a.updatedAt)}</span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2 justify-end">
                      {a.status === "published" && (
                        <Link
                          href={`/articles/${a.slug}`}
                          target="_blank"
                          title="公開ページを開く"
                          className="rounded-lg p-1.5 text-gray-600 hover:text-gray-300 transition-colors"
                        >
                          <Eye size={13} />
                        </Link>
                      )}
                      <Link
                        href={`/admin/edit/${a.id}`}
                        className="flex items-center gap-1.5 rounded-lg border border-white/8 px-3 py-1.5 text-xs text-gray-400 hover:border-white/20 hover:text-white transition-colors"
                      >
                        <Edit2 size={12} /> 編集
                      </Link>
                      <AdminDeleteButton id={a.id} title={a.title} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="py-20 text-center">
            <p className="text-gray-600 text-sm mb-3">
              {q ? `「${q}」に一致する記事がありません` : "記事がありません"}
            </p>
            <Link href="/admin/new" className="text-amber-400 text-sm hover:text-amber-300">
              新しい記事を書く →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }: {
  icon: React.ReactNode; label: string; value: number; color: "indigo" | "emerald" | "amber";
}) {
  const styles = {
    indigo: "border-indigo-500/15 text-indigo-400",
    emerald: "border-emerald-500/15 text-emerald-400",
    amber: "border-amber-500/15 text-amber-400",
  };
  return (
    <div className={`rounded-xl border bg-[#0d1018] p-4 ${styles[color]}`}>
      <div className="flex items-center gap-2 mb-2 opacity-60">{icon}<span className="text-xs">{label}</span></div>
      <p className="text-2xl font-black text-white">{value}</p>
    </div>
  );
}
