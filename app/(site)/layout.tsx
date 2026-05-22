import { readConfig } from "@/lib/articles";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const config = readConfig();
  return (
    <div className="flex flex-col min-h-screen">
      <Header siteName={config.name} tagline={config.tagline} />
      <main className="flex-1">{children}</main>
      <Footer siteName={config.name} description={config.description} />
    </div>
  );
}
