import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  DragStartEvent,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { useState } from "react";
import { ShotCard } from "./ShotCard";
import { EmptyState } from "./EmptyState";
import type { Shot } from "../types";
import { useStoryboardStore } from "../store/useStoryboardStore";

interface ShotListProps {
  shots: Shot[];
}

export const ShotList = ({ shots }: ShotListProps) => {
  const { reorderShots, addShot } = useStoryboardStore();
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (over && active.id !== over.id) {
      const oldIndex = shots.findIndex((s) => s.id === active.id);
      const newIndex = shots.findIndex((s) => s.id === over.id);
      reorderShots(oldIndex, newIndex);
    }
  };

  const activeShot = activeId
    ? shots.find((s) => s.id === activeId)
    : null;

  const handleAddShot = () => {
    addShot({
      sceneType: "中景",
      description: "",
      dialogue: "",
      duration: 3,
      notes: "",
    });
  };

  if (shots.length === 0) {
    return <EmptyState onAddShot={handleAddShot} />;
  }

  return (
    <div>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={shots.map((s) => s.id)} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {shots.map((shot, index) => (
              <ShotCard
                key={shot.id}
                shot={shot}
                index={index}
                isDragging={activeId === shot.id}
              />
            ))}
          </div>
        </SortableContext>

        <DragOverlay>
          {activeShot && (
            <div className="opacity-90 scale-105 rotate-2">
              <ShotCard
                shot={activeShot}
                index={shots.findIndex((s) => s.id === activeId)}
                isDragging
              />
            </div>
          )}
        </DragOverlay>
      </DndContext>
    </div>
  );
};
