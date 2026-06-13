import { AlertTriangle, Clock, CheckCircle } from "lucide-react";
import { useDuration } from "../hooks/useDuration";

export const DurationPanel = () => {
  const {
    formattedTotal,
    formattedTarget,
    progress,
    overDuration,
    remainingSeconds,
    formattedRemaining,
    shotCount,
  } = useDuration();

  return (
    <div className="no-print bg-film-darker border border-film-gray rounded-lg p-6 mb-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        <div>
          <h2 className="text-lg font-display text-film-gold mb-1">时长统计</h2>
          <p className="text-sm text-gray-400">实时跟踪视频总时长</p>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-center">
            <div className="text-3xl font-mono font-bold text-white">
              {shotCount}
            </div>
            <div className="text-xs text-gray-400 mt-1">镜头数</div>
          </div>

          <div className="text-center">
            <div
              className={`text-3xl font-mono font-bold ${
                overDuration ? "text-film-red warning-pulse" : "text-film-gold"
              }`}
            >
              {formattedTotal}
            </div>
            <div className="text-xs text-gray-400 mt-1">总时长</div>
          </div>

          <div className="text-center">
            <div className="text-3xl font-mono font-bold text-gray-300">
              {formattedTarget}
            </div>
            <div className="text-xs text-gray-400 mt-1">目标时长</div>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="h-3 bg-film-gray rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 rounded-full ${
              overDuration ? "bg-film-red" : "bg-film-gold"
            }`}
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
          {overDuration && (
            <div
              className="absolute top-0 h-full bg-film-red/30 animate-pulse"
              style={{
                left: "100%",
                width: `${progress - 100}%`,
                maxWidth: `${progress > 200 ? 100 : progress - 100}%`,
              }}
            />
          )}
        </div>

        <div className="flex justify-between mt-2">
          <div className="text-xs text-gray-500">00:00</div>
          <div className="text-xs text-gray-500">{formattedTarget}</div>
        </div>
      </div>

      <div
        className={`mt-4 flex items-center gap-2 p-3 rounded ${
          overDuration
            ? "bg-film-red/10 border border-film-red/30"
            : "bg-green-900/20 border border-green-700/30"
        }`}
      >
        {overDuration ? (
          <>
            <AlertTriangle className="w-5 h-5 text-film-red flex-shrink-0" />
            <span className="text-film-red text-sm">
              已超出目标时长 <span className="font-mono font-bold">{formattedRemaining}</span>，请精简镜头或延长目标时长
            </span>
          </>
        ) : (
          <>
            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
            <span className="text-green-400 text-sm">
              剩余可用时长 <span className="font-mono font-bold">{formattedRemaining}</span>，节奏控制良好
            </span>
          </>
        )}
      </div>
    </div>
  );
};
