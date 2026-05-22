import Link from "next/link";
import { TrendingUp } from "lucide-react";

interface Props {
  siteName: string;
  description: string;
}

export function Footer({ siteName, description }: Props) {
  return (
    <footer className="mt-20 border-t border-white/5 bg-[#080a0d]">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500">
                <TrendingUp size={15} className="text-black" strokeWidth={2.5} />
              </div>
              <span className="font-black text-white">{siteName}</span>
            </div>
            <p className="text-sm text-gray-500 max-w-md leading-relaxed">{description}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">リンク</h3>
            <nav className="flex flex-col gap-2">
              {[
                { href: "/", label: "ホーム" },
                { href: "/articles", label: "記事一覧" },
                ...(process.env.NODE_ENV !== "production" ? [{ href: "/admin", label: "管理画面" }] : []),
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-gray-400 hover:text-amber-400 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <div className="mt-10 border-t border-white/5 pt-6 text-center">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} {siteName}. All rights reserved.
          </p>
          <p className="mt-1 text-[10px] text-gray-700">
            ※ 当サイトの情報は投資の勧誘を目的とするものではありません。投資判断はご自身の責任でお願いします。
          </p>
        </div>
      </div>
    </footer>
  );
}
