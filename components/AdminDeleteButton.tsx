"use client";

import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

export function AdminDeleteButton({ id, title }: { id: string; title: string }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm(`「${title}」を削除しますか？`)) return;
    await fetch(`/api/articles/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <button
      onClick={handleDelete}
      className="flex items-center gap-1 rounded-lg border border-red-500/20 px-3 py-1.5 text-xs text-red-400/60 transition-colors hover:border-red-500/40 hover:text-red-400"
    >
      <Trash2 size={12} />
    </button>
  );
}
