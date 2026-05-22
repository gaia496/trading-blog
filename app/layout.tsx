import type { Metadata } from "next";
import "./globals.css";
import { readConfig } from "@/lib/articles";

export async function generateMetadata(): Promise<Metadata> {
  const config = readConfig();
  return {
    title: { default: config.name, template: `%s | ${config.name}` },
    description: config.description,
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
