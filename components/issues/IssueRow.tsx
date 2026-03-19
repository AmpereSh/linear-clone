"use client";

import { Issue } from "@/lib/types";
import { useAppStore } from "@/lib/store";
import { StatusIcon } from "./StatusIcon";
import { PriorityIcon } from "./PriorityIcon";
import { LabelBadge } from "./LabelBadge";
import { Avatar } from "@/components/ui/Avatar";
import { MoreHorizontal } from "lucide-react";

export const IssueRow = ({ issue, index }: { issue: Issue; index: number }) => {
  const { users, selectIssue } = useAppStore();
  const assignee = users.find(u => u.id === issue.assigneeId);
  const isOverdue = issue.dueDate ? new Date(issue.dueDate) < new Date() : false;

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <div 
      onClick={() => selectIssue(issue.id)}
      className="group flex items-center h-[36px] px-3 border-b border-[var(--border)] bg-transparent hover:bg-[var(--bg-hover)] cursor-pointer text-[13px] transition-colors last:border-b-0"
    >
      <div className="w-5 flex items-center justify-center shrink-0">
        <div className="group-hover:hidden">
          <PriorityIcon priority={issue.priority} />
        </div>
        {/* Simplified checkbox for hover state instead of true selectable */}
        <div className="hidden group-hover:flex w-3.5 h-3.5 border border-[var(--text-tertiary)] rounded-[3px] items-center justify-center"></div>
      </div>
      
      <div className="w-[52px] shrink-0 text-[12px] font-mono text-[var(--text-tertiary)] pl-1">
        {issue.identifier}
      </div>

      <div className="flex-1 flex items-center overflow-hidden pr-2">
        <StatusIcon status={issue.status} className="w-3.5 h-3.5 mr-2 shrink-0" />
        <span className="text-[var(--text-primary)] truncate font-medium">
          {issue.title}
        </span>
        <div className="flex items-center gap-1.5 ml-2 shrink-0">
          {issue.labelIds.map(labelId => (
            <LabelBadge key={labelId} labelId={labelId} />
          ))}
        </div>
      </div>

      {issue.dueDate && (
        <div className={`w-[90px] shrink-0 text-[11px] font-medium text-right pr-4 ${isOverdue ? 'text-red-400' : 'text-[var(--text-tertiary)]'}`}>
          {formatDate(issue.dueDate)}
        </div>
      )}

      <div className="w-7 shrink-0 flex justify-center opacity-60 group-hover:opacity-100 transition-opacity">
        <Avatar user={assignee} size={20} />
      </div>

      <div className="w-7 shrink-0 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="p-1 rounded hover:bg-[var(--bg-active)] text-[var(--text-secondary)]">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
