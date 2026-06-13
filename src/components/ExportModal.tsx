import { useState, useRef, useEffect } from "react";
import { X, Download, Printer, Image, FileText } from "lucide-react";
import { useStoryboardStore } from "../store/useStoryboardStore";
import { useDuration } from "../hooks/useDuration";
import { formatDuration } from "../utils/timeUtils";
import { exportAsImage, triggerPrint } from "../utils/exportUtils";
import { SCENE_TYPE_COLORS } from "../types";

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal = ({ isOpen, onClose }: ExportModalProps) => {
  const { project } = useStoryboardStore();
  const { formattedTotal, shotCount } = useDuration();
  const printRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleExportImage = async () => {
    if (!printRef.current) return;
    setExporting(true);
    try {
      await exportAsImage(printRef.current, `${project.title || "分镜表"}`);
    } catch (e) {
      console.error("Export failed:", e);
      alert("导出失败，请重试");
    } finally {
      setExporting(false);
    }
  };

  const handlePrint = () => {
    triggerPrint();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-film-darker border border-film-gray rounded-lg w-full max-w-6xl max-h-[90vh] flex flex-col animate-slide-up">
        <div className="no-print flex items-center justify-between px-6 py-4 border-b border-film-gray">
          <h2 className="text-xl font-display text-film-gold">导出分镜表</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={handleExportImage}
              disabled={exporting}
              className="flex items-center gap-2 px-4 py-2 bg-film-gold text-film-black font-medium rounded hover:bg-yellow-500 transition-all disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              {exporting ? "导出中..." : "下载图片"}
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-film-gray text-white rounded hover:bg-film-light transition-all"
            >
              <Printer className="w-4 h-4" />
              打印
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white hover:bg-film-gray rounded transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="no-print px-6 py-3 bg-film-dark/50 border-b border-film-gray text-sm text-gray-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Image className="w-4 h-4" />
              预览内容即为导出效果
            </span>
            <span className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              共 {shotCount} 个镜头，总时长 {formattedTotal}
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6">
          <div
            ref={printRef}
            className="bg-white text-black mx-auto"
            style={{ width: "1000px", minHeight: "1414px", padding: "40px" }}
          >
            <div className="text-center mb-8 pb-6 border-b-2 border-black">
              <h1 className="text-3xl font-bold mb-2">{project.title}</h1>
              <div className="flex justify-center gap-8 text-sm text-gray-600">
                <span>目标时长: {formatDuration(project.targetDuration)}</span>
                <span>总时长: {formattedTotal}</span>
                <span>镜头数: {shotCount}</span>
                <span>导出日期: {new Date().toLocaleDateString("zh-CN")}</span>
              </div>
            </div>

            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-3 py-2 w-16">镜头</th>
                  <th className="border border-gray-300 px-3 py-2 w-20">景别</th>
                  <th className="border border-gray-300 px-3 py-2 text-left">画面描述</th>
                  <th className="border border-gray-300 px-3 py-2 text-left">台词</th>
                  <th className="border border-gray-300 px-3 py-2 w-16">时长</th>
                  <th className="border border-gray-300 px-3 py-2 text-left">备注</th>
                </tr>
              </thead>
              <tbody>
                {project.shots.map((shot, index) => (
                  <tr key={shot.id} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-3 py-2 text-center font-bold">
                      {index + 1}
                    </td>
                    <td
                      className="border border-gray-300 px-3 py-2 text-center font-medium"
                      style={{ color: SCENE_TYPE_COLORS[shot.sceneType] }}
                    >
                      {shot.sceneType}
                    </td>
                    <td className="border border-gray-300 px-3 py-2 text-left whitespace-pre-wrap">
                      {shot.description || "-"}
                    </td>
                    <td className="border border-gray-300 px-3 py-2 text-left whitespace-pre-wrap">
                      {shot.dialogue || "-"}
                    </td>
                    <td className="border border-gray-300 px-3 py-2 text-center font-mono">
                      {shot.duration}s
                    </td>
                    <td className="border border-gray-300 px-3 py-2 text-left whitespace-pre-wrap">
                      {shot.notes || "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-8 pt-6 border-t border-gray-200 text-center text-sm text-gray-500">
              分镜表由 Storyboard Editor 生成
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
