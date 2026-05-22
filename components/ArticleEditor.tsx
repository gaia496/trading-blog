"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import type { Article } from "@/lib/types";
import { slugify } from "@/lib/utils";
import { marked } from "marked";
import {
  Save, Send, Image as ImageIcon, Bold, Italic, Heading2, Heading3,
  List, Link as LinkIcon, Quote, Code, ChevronDown, ChevronUp, ArrowLeft,
} from "lucide-react";

interface Props {
  initial?: Partial<Article>;
  isEdit?: boolean;
}

export function ArticleEditor({ initial = {}, isEdit = false }: Props) {
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(initial.title ?? "");
  const [slug, setSlug] = useState(initial.slug ?? "");
  const [excerpt, setExcerpt] = useState(initial.excerpt ?? "");
  const [content, setContent] = useState(initial.content ?? "");
  const [coverImage, setCoverImage] = useState(initial.coverImage ?? "");
  const [tagsInput, setTagsInput] = useState((initial.tags ?? []).join(", "));
  const [category, setCategory] = useState(initial.category ?? "");
  const [metaOpen, setMetaOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  const previewHtml = marked.parse(content) as string;

  function handleTitleChange(v: string) {
    setTitle(v);
    if (!isEdit || !initial.slug) setSlug(slugify(v));
  }

  // Insert markdown syntax around selection or at cursor
  function insertMarkdown(before: string, after = "", placeholder = "") {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = content.slice(start, end) || placeholder;
    const newContent =
      content.slice(0, start) + before + selected + after + content.slice(end);
    setContent(newContent);
    setTimeout(() => {
      el.focus();
      const cursor = start + before.length + selected.length;
      el.setSelectionRange(cursor, cursor);
    }, 0);
  }

  // Keyboard shortcuts
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === "b") { e.preventDefault(); insertMarkdown("**", "**", "太字"); }
        if (e.key === "i") { e.preventDefault(); insertMarkdown("*", "*", "斜体"); }
        if (e.key === "s") { e.preventDefault(); handleSave("draft"); }
      }
    },
    [content]
  );

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const form = new FormData();
    form.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: form });
    const { url } = await res.json();
    // Insert image markdown at cursor
    insertMarkdown(`![${file.name}](${url})`, "", "");
  }

  async function handleSave(targetStatus: "draft" | "published") {
    if (!title) return;
    setSaving(true);
    const tags = tagsInput.split(",").map((t) => t.trim()).filter(Boolean);
    const body = { title, slug, excerpt, content, coverImage, tags, category, status: targetStatus };
    const url = isEdit ? `/api/articles/${initial.id}` : "/api/articles";
    const method = isEdit ? "PUT" : "POST";
    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setSaving(false);
    setSavedAt(new Date().toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" }));
    if (targetStatus === "published") router.push("/admin");
  }

  // Auto-save draft every 60s
  useEffect(() => {
    if (!title || !isEdit) return;
    const timer = setInterval(() => handleSave("draft"), 60000);
    return () => clearInterval(timer);
  }, [title, content]);

  return (
    <div className="flex flex-col h-screen bg-[#0a0c10] overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-white/5 bg-[#0d1016] shrink-0">
        <button
          onClick={() => router.push("/admin")}
          className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-300 transition-colors mr-1"
        >
          <ArrowLeft size={13} /> 一覧
        </button>

        {/* Title */}
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="記事タイトルを入力..."
          className="flex-1 bg-transparent text-base font-bold text-white placeholder:text-gray-700 outline-none"
        />

        {/* Status */}
        {savedAt && (
          <span className="text-[10px] text-gray-600 shrink-0">{savedAt} 保存済み</span>
        )}

        {/* Meta toggle */}
        <button
          onClick={() => setMetaOpen(!metaOpen)}
          className="flex items-center gap-1 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-gray-400 hover:text-white transition-colors"
        >
          設定 {metaOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        </button>

        <button
          onClick={() => handleSave("draft")}
          disabled={saving || !title}
          className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-gray-300 hover:text-white transition-colors disabled:opacity-40"
        >
          <Save size={12} /> 下書き
        </button>
        <button
          onClick={() => handleSave("published")}
          disabled={saving || !title || !content}
          className="flex items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-1.5 text-xs font-bold text-black transition-opacity hover:opacity-80 disabled:opacity-40"
        >
          <Send size={12} /> 公開
        </button>
      </div>

      {/* Metadata panel */}
      {metaOpen && (
        <div className="border-b border-white/5 bg-[#0f1218] px-4 py-4 shrink-0">
          <div className="mx-auto max-w-4xl grid grid-cols-2 gap-3 sm:grid-cols-4">
            <MetaField label="スラッグ" value={slug} onChange={setSlug} placeholder="url-slug" />
            <MetaField label="カテゴリ" value={category} onChange={setCategory} placeholder="FX / テクニカル..." />
            <MetaField label="タグ（カンマ区切り）" value={tagsInput} onChange={setTagsInput} placeholder="FX, 初心者" className="sm:col-span-2" />
            <MetaField label="概要（記事一覧に表示）" value={excerpt} onChange={setExcerpt} placeholder="記事の概要..." className="sm:col-span-3" />
            <div>
              <label className="block text-[10px] text-gray-500 mb-1">カバー画像</label>
              <div className="flex gap-1">
                <input
                  type="text"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="/uploads/..."
                  className="flex-1 rounded-lg border border-white/10 bg-[#13161e] px-2 py-1.5 text-xs text-white placeholder:text-gray-600 outline-none focus:border-amber-500/50 min-w-0"
                />
                <button
                  onClick={() => fileRef.current?.click()}
                  className="rounded-lg border border-white/10 px-2 py-1.5 text-xs text-gray-400 hover:text-white transition-colors shrink-0"
                >
                  <ImageIcon size={12} />
                </button>
                <input ref={fileRef} type="file" accept="image/*" className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0]; if (!file) return;
                    const form = new FormData(); form.append("file", file);
                    const res = await fetch("/api/upload", { method: "POST", body: form });
                    const { url } = await res.json(); setCoverImage(url);
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div className="flex items-center gap-0.5 px-4 py-1.5 border-b border-white/5 bg-[#0d1016] shrink-0">
        <ToolBtn onClick={() => insertMarkdown("## ", "", "見出し2")} title="見出し2 (H2)"><Heading2 size={14} /></ToolBtn>
        <ToolBtn onClick={() => insertMarkdown("### ", "", "見出し3")} title="見出し3 (H3)"><Heading3 size={14} /></ToolBtn>
        <Divider />
        <ToolBtn onClick={() => insertMarkdown("**", "**", "太字")} title="太字 (Ctrl+B)"><Bold size={14} /></ToolBtn>
        <ToolBtn onClick={() => insertMarkdown("*", "*", "斜体")} title="斜体 (Ctrl+I)"><Italic size={14} /></ToolBtn>
        <ToolBtn onClick={() => insertMarkdown("`", "`", "コード")} title="インラインコード"><Code size={14} /></ToolBtn>
        <Divider />
        <ToolBtn onClick={() => insertMarkdown("\n- ", "", "リスト項目")} title="箇条書き"><List size={14} /></ToolBtn>
        <ToolBtn onClick={() => insertMarkdown("\n> ", "", "引用")} title="引用"><Quote size={14} /></ToolBtn>
        <ToolBtn onClick={() => insertMarkdown("[", "](URL)", "リンクテキスト")} title="リンク"><LinkIcon size={14} /></ToolBtn>
        <Divider />
        <ToolBtn onClick={() => fileRef.current?.click()} title="画像を挿入"><ImageIcon size={14} /></ToolBtn>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
        <span className="ml-auto text-[10px] text-gray-600">Ctrl+B 太字 / Ctrl+I 斜体 / Ctrl+S 保存</span>
      </div>

      {/* Split editor */}
      <div className="flex flex-1 overflow-hidden">
        {/* Write */}
        <div className="flex-1 overflow-hidden border-r border-white/5">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`## 見出しから始めましょう\n\n本文を入力してください。Markdown形式で書けます。\n\n- 箇条書き\n- こんな感じで\n\n**太字** や *斜体* も使えます。`}
            className="h-full w-full bg-[#0c0f15] px-8 py-6 font-mono text-sm leading-7 text-gray-200 placeholder:text-gray-700 outline-none resize-none"
            spellCheck={false}
          />
        </div>

        {/* Preview */}
        <div className="flex-1 overflow-y-auto bg-[#0a0c10] px-8 py-6">
          <div className="mx-auto max-w-2xl">
            {title && (
              <h1 className="mb-6 text-2xl font-black text-white leading-tight">{title}</h1>
            )}
            {content ? (
              <div
                className="article-body"
                dangerouslySetInnerHTML={{ __html: previewHtml }}
              />
            ) : (
              <p className="text-gray-700 text-sm">本文を入力するとここにプレビューが表示されます</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ToolBtn({ onClick, title, children }: { onClick: () => void; title: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className="rounded p-1.5 text-gray-500 hover:bg-white/5 hover:text-gray-200 transition-colors"
    >
      {children}
    </button>
  );
}

function Divider() {
  return <div className="mx-1 h-4 w-px bg-white/10" />;
}

function MetaField({ label, value, onChange, placeholder, className = "" }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-[10px] text-gray-500 mb-1">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-white/10 bg-[#13161e] px-2 py-1.5 text-xs text-white placeholder:text-gray-600 outline-none focus:border-amber-500/50 transition-colors"
      />
    </div>
  );
}
