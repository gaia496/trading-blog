"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function SearchForm({ initialQuery = "" }: { initialQuery?: string }) {
  const [q, setQ] = useState(initialQuery);
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <div className="relative flex-1">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="キーワードを入力..."
          className="w-full rounded-xl border border-white/10 bg-[#13161e] py-3 pl-10 pr-4 text-sm text-white placeholder:text-gray-500 outline-none focus:border-amber-500/50 transition-colors"
        />
      </div>
      <button
        type="submit"
        className="rounded-xl bg-amber-500 px-5 text-sm font-bold text-black transition-opacity hover:opacity-80"
      >
        検索
      </button>
    </form>
  );
}
