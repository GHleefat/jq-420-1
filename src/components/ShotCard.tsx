import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2, MessageSquare, FileText, Clock, StickyNote } from "lucide-react";
import type { Shot, ShotType } from "../types";
import { SHOT_TYPES, SCENE_TYPE_COLORS } from "../types";
import { useStoryboardStore } from "../store/useStoryboardStore";
import { cn } from "../lib/utils";

interface ShotCardProps {
  shot: Shot;
  index: number;
  isDragging?: boolean;
}

export const ShotCard = ({ shot, index, isDragging }: ShotCardProps) => {
  const { updateShot, deleteShot } = useStoryboardStore();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: shot.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const sceneColor = SCENE_TYPE_COLORS[shot.sceneType];
  const staggerClass = `stagger-${Math.min(index + 1, 10)}` as const;

  const handleSceneTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateShot(shot.id, { sceneType: e.target.value as ShotType });
  };

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateShot(shot.id, { description: e.target.value });
  };

  const handleDialogueChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateShot(shot.id, { dialogue: e.target.value });
  };

  const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0;
    updateShot(shot.id, { duration: Math.max(0, value) });
  };

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateShot(shot.id, { notes: e.target.value });
  };

  const handleDelete = () => {
    if (confirm("确定要删除这个镜头吗？")) {
      deleteShot(shot.id);
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group relative bg-film-darker border border-film-gray rounded-lg overflow-hidden animate-slide-up opacity-0",
        staggerClass,
        isSortableDragging && "opacity-50 scale-[1.02] shadow-2xl z-50",
        isDragging && "opacity-50"
      )}
    >
      <div className="flex">
        <div
          className="w-2 flex-shrink-0"
          style={{ backgroundColor: sceneColor }}
        />

        <div className="flex-1">
          <div className="flex items-center justify-between px-4 py-2 bg-film-dark/50 border-b border-film-gray">
            <div className="flex items-center gap-3">
              <div
                {...attributes}
                {...listeners}
                className="drag-handle p-1 -m-1 text-gray-500 hover:text-film-gold transition-colors"
              >
                <GripVertical className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-film-gray flex items-center justify-center text-xs font-mono font-bold text-film-gold">
                  {index + 1}
                </span>
                <select
                  value={shot.sceneType}
                  onChange={handleSceneTypeChange}
                  className="px-2 py-1 text-sm rounded font-medium"
                  style={{ color: sceneColor }}
                >
                  {SHOT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-gray-500" />
                <input
                  type="number"
                  value={shot.duration}
                  onChange={handleDurationChange}
                  className="w-14 px-1.5 py-1 text-sm rounded font-mono text-center"
                  min="0"
                />
                <span className="text-xs text-gray-500">秒</span>
              </div>
              <button
                onClick={handleDelete}
                className="p-1.5 text-gray-500 hover:text-film-red hover:bg-film-red/10 rounded transition-all opacity-0 group-hover:opacity-100"
                title="删除镜头"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-4 space-y-3">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-medium text-gray-400 mb-1.5">
                <FileText className="w-3.5 h-3.5" />
                画面描述
              </label>
              <textarea
                value={shot.description}
                onChange={handleDescriptionChange}
                placeholder="描述这个镜头的画面内容..."
                className="w-full px-3 py-2 text-sm rounded resize-none min-h-[60px]"
                rows={2}
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-medium text-gray-400 mb-1.5">
                <MessageSquare className="w-3.5 h-3.5" />
                台词
              </label>
              <textarea
                value={shot.dialogue}
                onChange={handleDialogueChange}
                placeholder="角色台词或旁白..."
                className="w-full px-3 py-2 text-sm rounded resize-none min-h-[50px]"
                rows={2}
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-medium text-gray-400 mb-1.5">
                <StickyNote className="w-3.5 h-3.5" />
                备注
              </label>
              <textarea
                value={shot.notes}
                onChange={handleNotesChange}
                placeholder="拍摄注意事项、运镜方式、特殊效果..."
                className="w-full px-3 py-2 text-sm rounded resize-none min-h-[40px]"
                rows={1}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
