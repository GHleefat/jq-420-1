import { Film, Plus } from "lucide-react";

interface EmptyStateProps {
  onAddShot: () => void;
}

export const EmptyState = ({ onAddShot }: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center animate-fade-in">
      <div className="w-24 h-24 mb-6 rounded-full bg-film-darker flex items-center justify-center border border-film-gray">
        <Film className="w-12 h-12 text-film-gold" />
      </div>
      <h3 className="text-2xl font-display text-film-gold mb-3">
        还没有镜头
      </h3>
      <p className="text-gray-400 mb-8 max-w-md">
        点击下方按钮添加第一个镜头，开始规划你的视频分镜
      </p>
      <button
        onClick={onAddShot}
        className="flex items-center gap-2 px-6 py-3 bg-film-gold text-film-black font-medium rounded hover:bg-yellow-500 transition-all duration-200 hover:scale-105 active:scale-95"
      >
        <Plus className="w-5 h-5" />
        添加第一个镜头
      </button>
    </div>
  );
};
