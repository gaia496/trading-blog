import { readConfig } from "@/lib/articles";
import { SettingsForm } from "@/components/SettingsForm";

export default function SettingsPage() {
  const config = readConfig();
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-xl font-black text-white">サイト設定</h1>
        <p className="text-xs text-gray-500 mt-0.5">サイト名・説明文・著者名を変更できます</p>
      </div>
      <div className="max-w-lg">
        <SettingsForm initial={config} />
      </div>
    </div>
  );
}
