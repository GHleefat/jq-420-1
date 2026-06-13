import { useMemo } from "react";
import { useStoryboardStore } from "../store/useStoryboardStore";
import { formatDuration, getProgressPercentage } from "../utils/timeUtils";

export const useDuration = () => {
  const { project, getTotalDuration, isOverDuration } = useStoryboardStore();

  const totalDuration = useMemo(() => getTotalDuration(), [project.shots]);
  const formattedTotal = useMemo(
    () => formatDuration(totalDuration),
    [totalDuration]
  );
  const formattedTarget = useMemo(
    () => formatDuration(project.targetDuration),
    [project.targetDuration]
  );
  const progress = useMemo(
    () => getProgressPercentage(totalDuration, project.targetDuration),
    [totalDuration, project.targetDuration]
  );
  const overDuration = useMemo(
    () => isOverDuration(),
    [totalDuration, project.targetDuration]
  );
  const remainingSeconds = useMemo(
    () => project.targetDuration - totalDuration,
    [totalDuration, project.targetDuration]
  );
  const formattedRemaining = useMemo(
    () => formatDuration(Math.abs(remainingSeconds)),
    [remainingSeconds]
  );

  return {
    totalDuration,
    formattedTotal,
    formattedTarget,
    progress,
    overDuration,
    remainingSeconds,
    formattedRemaining,
    shotCount: project.shots.length,
  };
};
