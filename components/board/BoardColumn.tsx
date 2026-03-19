"use client";

import { Status, Issue } from "@/lib/types";
import { STATUS_CONFIG } from "@/lib/constants";
import { StatusIcon } from "@/components/issues/StatusIcon";
import { Plus } from "lucide-react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { BoardCard } from "./BoardCard";
import { useAppStore } from "@/lib/store";

export const BoardColumn = ({ status, issues }: { status: Status; issues: Issue[] }) => {
  const config = STATUS_CONFIG[status];
  const { setNodeRef, isOver } = useDroppable({
    id: `column-${status}`,
  });
  const { openCreateModal } = useAppStore();

  const handleCreate = () => {
    openCreateModal();
  };

  return (
    <div className="w-[280px] shrink-0 flex flex-col h-full">
      <div className="flex items-center h-[36px] group mb-1 px-1">
        <StatusIcon status={status} className="w-[14px] h-[14px] mr-2 shrink-0" />
        <span className="text-[13px] font-medium text-[var(--text-primary)] mr-2 truncate">{config.label}</span>
        <span className="text-[12px] text-[var(--text-tertiary)] shrink-0">{issues.length}</span>
        
        <button 
          onClick={handleCreate}
          className="ml-auto opacity-0 group-hover:opacity-100 p-1 hover:bg-[var(--bg-hover)] rounded text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      <div 
        ref={setNodeRef}
        className={`flex-1 overflow-y-auto bg-[var(--bg-surface)] bg-opacity-40 rounded-[8px] p-2 min-h-[100px] border transition-colors ${isOver ? 'border-[var(--accent)] bg-[rgba(94,106,210,0.05)]' : 'border-transparent'}`}
      >
        <SortableContext items={issues.map(i => i.id)} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col gap-1.5 h-full">
            {issues.map(issue => (
              <BoardCard key={issue.id} issue={issue} />
            ))}
          </div>
        </SortableContext>
      </div>
    </div>
  );
};
