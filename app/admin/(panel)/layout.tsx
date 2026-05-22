import Link from "next/link";
import { readConfig, getAllArticles } from "@/lib/articles";
import {
  LayoutDashboard, FileText, PlusCircle, Settings,
  ExternalLink, TrendingUp,
} from "lucide-react";

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  const config = readConfig();
  const articles = getAllArticles();
  const published = articles.filter((a) => a.status === "published").length;
  const drafts = articles.filter((a) => a.status === "draft").length;

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-56 shrink-0 flex flex-col border-r border-white/5 bg-[#0d1018]">
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-white/5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 shrink-0">
            <TrendingUp size={15} className="text-black" strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-black text-white truncate">{config.name}</p>
            <p className="text-[10px] text-gray-600">管理画面</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          <NavLink href="/admin" icon={<LayoutDashboard size={14} />} label="ダッシュボード" />
          <NavLink href="/admin" icon={<FileText size={14} />} label={`記事一覧 (${articles.length})`} />

          <div className="pt-4 pb-1 px-2">
            <p className="text-[9px] font-semibold uppercase tracking-widest text-gray-600">記事</p>
          </div>
          <NavLink href="/admin/new" icon={<PlusCircle size={14} />} label="新しい記事を書く" accent />

          <div className="pt-4 pb-1 px-2">
            <p className="text-[9px] font-semibold uppercase tracking-widest text-gray-600">設定</p>
          </div>
          <NavLink href="/admin/settings" icon={<Settings size={14} />} label="サイト設定" />
        </nav>

        {/* Stats + site link */}
        <div className="px-4 pb-4 pt-3 border-t border-white/5 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <StatPill label="公開" value={published} color="emerald" />
            <StatPill label="下書き" value={drafts} color="amber" />
          </div>
          <a
            href="http://localhost:3002"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs text-gray-500 hover:text-gray-300 hover:bg-white/3 transition-colors"
          >
            <ExternalLink size={12} />
            サイトを確認する
          </a>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}

function NavLink({
  href, icon, label, accent = false,
}: {
  href: string; icon: React.ReactNode; label: string; accent?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
        accent
          ? "bg-amber-500/10 text-amber-400 hover:bg-amber-500/15"
          : "text-gray-400 hover:bg-white/4 hover:text-gray-200"
      }`}
    >
      {icon}
      <span className="truncate">{label}</span>
    </Link>
  );
}

function StatPill({ label, value, color }: { label: string; value: number; color: "emerald" | "amber" }) {
  const styles = {
    emerald: "bg-emerald-500/8 text-emerald-400",
    amber: "bg-amber-500/8 text-amber-400",
  };
  return (
    <div className={`rounded-lg px-2 py-1.5 text-center ${styles[color]}`}>
      <p className="text-sm font-bold">{value}</p>
      <p className="text-[9px]">{label}</p>
    </div>
  );
}
