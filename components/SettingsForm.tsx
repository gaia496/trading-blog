"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { SiteConfig } from "@/lib/types";
import { Save } from "lucide-react";

export function SettingsForm({ initial }: { initial: SiteConfig }) {
  const router = useRouter();
  const [name, setName] = useState(initial.name);
  const [tagline, setTagline] = useState(initial.tagline);
  const [description, setDescription] = useState(initial.description);
  const [author, setAuthor] = useState(initial.author);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave() {
    setSaving(true);
    await fetch("/api/config", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, tagline, description, author }),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    router.refresh();
  }

  return (
    <div className="space-y-5">
      <Field label="サイト名" value={name} onChange={setName} placeholder="トレードラボ" />
      <Field label="サブタイトル（ヘッダー下）" value={tagline} onChange={setTagline} placeholder="トレーダーのための実践情報メディア" />
      <Field label="サイト説明文（フッター・SEO）" value={description} onChange={setDescription} placeholder="サイトの説明..." textarea />
      <Field label="著者名" value={author} onChange={setAuthor} placeholder="編集部" />

      <button
        onClick={handleSave}
        disabled={saving}
        className="flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-black transition-opacity hover:opacity-80 disabled:opacity-50"
      >
        <Save size={14} />
        {saved ? "保存しました！" : saving ? "保存中..." : "設定を保存"}
      </button>
    </div>
  );
}

function Field({
  label, value, onChange, placeholder, textarea = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  textarea?: boolean;
}) {
  const cls = "w-full rounded-xl border border-white/10 bg-[#13161e] px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-amber-500/50 transition-colors";
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-300 mb-1.5">{label}</label>
      {textarea ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={3} className={`${cls} resize-none`} />
      ) : (
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={cls} />
      )}
    </div>
  );
}
