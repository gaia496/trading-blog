"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdminStatusToggle({ id, status }: { id: string; status: "draft" | "published" }) {
  const router = useRouter();
  const [current, setCurrent] = useState(status);
  const [loading, setLoading] = useState(false);

  async function toggle() {
    setLoading(true);
    const next = current === "published" ? "draft" : "published";
    await fetch(`/api/articles/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    setCurrent(next);
    setLoading(false);
    router.refresh();
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors disabled:opacity-50 ${
        current === "published"
          ? "bg-emerald-500/10 text-emerald-400 hover:bg-red-500/10 hover:text-red-400"
          : "bg-yellow-500/10 text-yellow-400 hover:bg-emerald-500/10 hover:text-emerald-400"
      }`}
      title={current === "published" ? "クリックで下書きに戻す" : "クリックで公開する"}
    >
      {loading ? "..." : current === "published" ? "公開中" : "下書き"}
    </button>
  );
}
