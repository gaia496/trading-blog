"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Menu, X, TrendingUp } from "lucide-react";
import { useRouter } from "next/navigation";

interface Props {
  siteName: string;
  tagline: string;
}

export function Header({ siteName, tagline }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery("");
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-amber-900/30 bg-[#0a0c10]/95 backdrop-blur-md">
      {/* Top bar */}
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500">
              <TrendingUp size={18} className="text-black" strokeWidth={2.5} />
            </div>
            <div>
              <div className="text-lg font-black tracking-tight text-white leading-none">
                {siteName}
              </div>
              <div className="text-[10px] text-amber-400/70 leading-none mt-0.5">{tagline}</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { href: "/", label: "ホーム" },
              { href: "/articles", label: "記事一覧" },
              { href: "/tag/FX", label: "FX" },
              { href: "/tag/テクニカル分析", label: "テクニカル" },
              { href: "/tag/書籍", label: "書籍" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-1.5 text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: search + hamburger */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              <Search size={18} />
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/5 hover:text-white md:hidden"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-t border-white/5 pb-3 pt-2">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="記事を検索..."
                className="flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-gray-500 outline-none focus:border-amber-500/50"
              />
              <button
                type="submit"
                className="rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-black transition-opacity hover:opacity-80"
              >
                検索
              </button>
            </form>
          </div>
        )}

        {/* Mobile menu */}
        {menuOpen && (
          <div className="border-t border-white/5 pb-3 pt-2 md:hidden">
            <nav className="flex flex-col gap-1">
              {[
                { href: "/", label: "ホーム" },
                { href: "/articles", label: "記事一覧" },
                { href: "/tag/FX", label: "FX" },
                { href: "/tag/テクニカル分析", label: "テクニカル分析" },
                { href: "/tag/書籍", label: "書籍レビュー" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md px-3 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
