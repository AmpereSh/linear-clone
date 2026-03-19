"use client";

import { useAppStore } from "@/lib/store";
import { STATUS_ORDER } from "@/lib/constants";
import { BoardColumn } from "./BoardColumn";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
} from "@dnd-kit/core";
import { useState } from "react";
import { Issue, Status } from "@/lib/types";
import { BoardCard } from "./BoardCard";

export const BoardView = () => {
  const { issues, updateIssue } = useAppStore();
  const [activeIssue, setActiveIssue] = useState<Issue | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor)
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const issue = issues.find(i => i.id === active.id);
    if (issue) setActiveIssue(issue);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveIssue(null);

    if (!over) return;

    const issueId = active.id as string;
    const overId = over.id as string;
    
    let newStatus: Status | null = null;
    
    if (String(overId).startsWith('column-')) {
      newStatus = String(overId).replace('column-', '') as Status;
    } else {
      const overIssue = issues.find(i => i.id === overId);
      if (overIssue) newStatus = overIssue.status;
    }

    if (newStatus && activeIssue?.status !== newStatus) {
      updateIssue(issueId, { status: newStatus });
    }
  };

  return (
    <div className="flex-1 overflow-x-auto h-[calc(100vh-44px)] flex gap-3 p-5 items-start">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        {STATUS_ORDER.map((status) => (
          <BoardColumn 
            key={status} 
            status={status} 
            issues={issues.filter(i => i.status === status).sort((a,b) => a.order - b.order)} 
          />
        ))}
        
        <DragOverlay dropAnimation={{ duration: 150, easing: 'ease-out' }}>
          {activeIssue ? <BoardCard issue={activeIssue} isOverlay /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
};
