import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { DurationPanel } from "@/components/DurationPanel";
import { ShotList } from "@/components/ShotList";
import { ExportModal } from "@/components/ExportModal";
import { useStoryboardStore } from "@/store/useStoryboardStore";
import { triggerPrint } from "@/utils/exportUtils";

export default function Home() {
  const { project, loadFromStorage } = useStoryboardStore();
  const [exportModalOpen, setExportModalOpen] = useState(false);

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  const handleExport = () => {
    setExportModalOpen(true);
  };

  const handlePrint = () => {
    setExportModalOpen(true);
    setTimeout(() => {
      triggerPrint();
    }, 300);
  };

  return (
    <div className="min-h-screen bg-film-black film-grain">
      <div className="relative z-10">
        <Header onExport={handleExport} onPrint={handlePrint} />

        <main className="max-w-7xl mx-auto px-4 py-6">
          <DurationPanel />
          <ShotList shots={project.shots} />
        </main>

        <footer className="no-print mt-12 py-6 border-t border-film-gray text-center text-sm text-gray-500">
          <p>分镜编辑器 · Storyboard Editor</p>
          <p className="mt-1">所有数据自动保存在本地浏览器中</p>
        </footer>
      </div>

      <ExportModal
        isOpen={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
      />
    </div>
  );
}
