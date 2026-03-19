"use client";

import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { Status, Issue } from "@/lib/types";
import { STATUS_ORDER, STATUS_CONFIG } from "@/lib/constants";
import { IssueRow } from "./IssueRow";
import { StatusIcon } from "./StatusIcon";
import { ChevronRight, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const IssueList = () => {
  const { issues, filterStatus, filterPriority, filterAssignee } = useAppStore();

  const filtered = issues.filter(issue => {
    if (filterStatus && issue.status !== filterStatus) return false;
    if (filterPriority && issue.priority !== filterPriority) return false;
    if (filterAssignee) {
      if (filterAssignee === "unassigned") {
        if (issue.assigneeId !== null) return false;
      } else {
        if (issue.assigneeId !== filterAssignee) return false;
      }
    }
    return true;
  });

  const grouped = STATUS_ORDER.reduce((acc, status) => {
    acc[status] = filtered.filter(i => i.status === status);
    return acc;
  }, {} as Record<Status, Issue[]>);

  return (
    <div className="flex-1 overflow-y-auto h-[calc(100vh-44px)] pb-20">
      <div className="pt-6">
        {STATUS_ORDER.map((status) => (
          <IssueGroup 
            key={status} 
            status={status} 
            issues={grouped[status]} 
          />
        ))}
      </div>
    </div>
  );
};

const IssueGroup = ({ status, issues }: { status: Status; issues: Issue[] }) => {
  // Backlog and Done are collapsed by default usually, but we expand all for demo
  const [collapsed, setCollapsed] = useState(false);
  const config = STATUS_CONFIG[status];
  const { openCreateModal } = useAppStore();

  const handleCreate = (e: React.MouseEvent) => {
    e.stopPropagation();
    openCreateModal();
  };

  return (
    <div className="mb-4">
      <div 
        className="sticky top-0 z-10 flex items-center h-[32px] px-4 group cursor-pointer bg-[var(--bg-app)]"
        onClick={() => setCollapsed(!collapsed)}
      >
        <ChevronRight 
          className={`w-3.5 h-3.5 mr-2 text-[var(--text-tertiary)] transition-transform ${collapsed ? '' : 'rotate-90'}`}
        />
        <StatusIcon status={status} className="w-3.5 h-3.5 mr-2" />
        <span className="text-[13px] font-medium text-[var(--text-primary)] mr-2">
          {config.label}
        </span>
        <span className="text-[12px] font-medium text-[var(--text-tertiary)] bg-[var(--bg-surface-2)] px-1.5 py-0.5 rounded-full transition-colors group-hover:bg-[var(--bg-hover)]">
          {issues.length}
        </span>
        
        <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={handleCreate}
            className="flex items-center text-[12px] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors p-1 outline-none"
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            Add issue
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            {issues.length > 0 ? (
              <div className="flex flex-col mt-1">
                {issues.map((issue, i) => (
                  <motion.div
                    key={issue.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.025 }}
                  >
                    <IssueRow issue={issue} index={i} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="py-2 px-[50px] text-[12px] text-[var(--text-tertiary)] border-b border-[var(--border)]">
                No issues
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
