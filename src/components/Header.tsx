import { Plus, Download, Printer, Film, Clock } from "lucide-react";
import { useStoryboardStore } from "../store/useStoryboardStore";
import { useDuration } from "../hooks/useDuration";
import { formatDuration } from "../utils/timeUtils";

interface HeaderProps {
  onExport: () => void;
  onPrint: () => void;
}

export const Header = ({ onExport, onPrint }: HeaderProps) => {
  const { project, addShot, setTitle, setTargetDuration } = useStoryboardStore();
  const { formattedTotal, overDuration, shotCount } = useDuration();

  const handleAddShot = () => {
    addShot({
      sceneType: "中景",
      description: "",
      dialogue: "",
      duration: 3,
      notes: "",
    });
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleTargetDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0;
    setTargetDuration(value);
  };

  return (
    <header className="no-print sticky top-0 z-50 bg-film-black/95 backdrop-blur-sm border-b border-film-gray">
      <div className="film-grain">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-film-red rounded flex items-center justify-center">
                <Film className="w-6 h-6 text-white" />
              </div>
              <div>
                <input
                  type="text"
                  value={project.title}
                  onChange={handleTitleChange}
                  className="text-xl font-display text-film-gold bg-transparent border-none outline-none focus:ring-0 p-0 w-64"
                  placeholder="项目标题"
                />
                <div className="flex items-center gap-3 text-sm text-gray-400 mt-1">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    共 {shotCount} 个镜头
                  </span>
                  <span className="font-mono">
                    总时长:{" "}
                    <span
                      className={`font-semibold ${
                        overDuration ? "text-film-red warning-pulse" : "text-film-gold"
                      }`}
                    >
                      {formattedTotal}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-400">目标时长</label>
                <input
                  type="number"
                  value={project.targetDuration}
                  onChange={handleTargetDurationChange}
                  className="w-20 px-2 py-1.5 text-sm rounded font-mono"
                  min="1"
                />
                <span className="text-sm text-gray-400">秒 ({formatDuration(project.targetDuration)})</span>
              </div>

              <div className="h-8 w-px bg-film-gray mx-2" />

              <button
                onClick={handleAddShot}
                className="flex items-center gap-2 px-4 py-2 bg-film-gold text-film-black font-medium rounded hover:bg-yellow-500 transition-all duration-200 hover:scale-105 active:scale-95"
              >
                <Plus className="w-4 h-4" />
                添加镜头
              </button>

              <button
                onClick={onExport}
                className="flex items-center gap-2 px-4 py-2 bg-film-darker border border-film-gray text-white rounded hover:bg-film-gray transition-all duration-200"
              >
                <Download className="w-4 h-4" />
                导出图片
              </button>

              <button
                onClick={onPrint}
                className="flex items-center gap-2 px-4 py-2 bg-film-darker border border-film-gray text-white rounded hover:bg-film-gray transition-all duration-200"
              >
                <Printer className="w-4 h-4" />
                打印
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
