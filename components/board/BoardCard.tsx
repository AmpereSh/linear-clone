"use client";

import { Issue } from "@/lib/types";
import { PriorityIcon } from "@/components/issues/PriorityIcon";
import { Avatar } from "@/components/ui/Avatar";
import { LABEL_CONFIG } from "@/lib/constants";
import { useAppStore } from "@/lib/store";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

export const BoardCard = ({ issue, isOverlay = false }: { issue: Issue; isOverlay?: boolean }) => {
  const { users, selectIssue } = useAppStore();
  const assignee = users.find(u => u.id === issue.assigneeId);
  const firstLabel = issue.labelIds[0];
  const labelConfig = firstLabel ? LABEL_CONFIG[firstLabel as keyof typeof LABEL_CONFIG] : null;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: issue.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition: transition || undefined,
    opacity: isDragging && !isOverlay ? 0.4 : 1,
    zIndex: isOverlay ? 999 : 1,
    boxShadow: isDragging || isOverlay ? "0 8px 32px rgba(0,0,0,0.4)" : "0 1px 2px rgba(0,0,0,0.1)",
    borderColor: isOverlay ? "var(--accent)" : "var(--border)",
    rotate: isOverlay ? "1deg" : "0deg",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => selectIssue(issue.id)}
      className="bg-[var(--bg-surface)] border rounded-[8px] p-2.5 pb-2 cursor-grab active:cursor-grabbing hover:bg-[var(--bg-hover)] hover:border-[var(--border-strong)] transition-colors group select-none"
    >
      <div className="flex justify-end mb-1">
        <PriorityIcon priority={issue.priority} className="w-3.5 h-3.5 text-[var(--text-tertiary)]" />
      </div>

      <div className="text-[13px] text-[var(--text-primary)] font-medium leading-[18px] mb-3 line-clamp-2 pr-1">
        {issue.title}
      </div>

      <div className="flex items-center justify-between mt-auto pt-1">
        <div className="text-[11px] font-mono text-[var(--text-tertiary)]">
          {issue.identifier}
        </div>
        
        <div className="flex items-center gap-1.5">
          {labelConfig && (
            <div 
              className="w-1.5 h-1.5 rounded-full" 
              style={{ backgroundColor: labelConfig.color }} 
              title={labelConfig.label}
            />
          )}
          {assignee && <Avatar user={assignee} size={18} />}
        </div>
      </div>
    </div>
  );
};
