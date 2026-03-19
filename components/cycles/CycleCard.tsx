"use client";

import { Cycle, Issue } from "@/lib/types";
import { useAppStore } from "@/lib/store";
import { IssueRow } from "@/components/issues/IssueRow";
import { StatusIcon } from "@/components/issues/StatusIcon";
import { STATUS_CONFIG, STATUS_ORDER } from "@/lib/constants";
import {
  ChevronDown, ChevronRight, RotateCcw, Trash2,
  CalendarDays, CheckCircle2, Plus, Zap
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function getDaysLeft(endDate: string) {
  const end = new Date(endDate);
  const now = new Date();
  const diff = Math.ceil((end.getTime() - now.getTime()) / 86400000);
  return diff;
}

function getDuration(startDate: string, endDate: string) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return Math.ceil((end.getTime() - start.getTime()) / 86400000) + 1;
}

const STATUS_BADGE: Record<Cycle["status"], { label: string; className: string }> = {
  active:    { label: "Active",    className: "bg-green-500/15 text-green-400 border border-green-500/25" },
  upcoming:  { label: "Upcoming",  className: "bg-blue-500/15 text-blue-400 border border-blue-500/25" },
  completed: { label: "Completed", className: "bg-[var(--bg-surface-2)] text-[var(--text-tertiary)] border border-[var(--border)]" },
};

export const CycleCard = ({ cycle }: { cycle: Cycle }) => {
  const { issues, updateIssue, deleteCycle, expandedCycleId, setExpandedCycle } = useAppStore();
  const [showAddIssues, setShowAddIssues] = useState(false);

  const cycleIssues = issues.filter(i => i.cycleId === cycle.id);
  const totalCount = cycleIssues.length;
  const doneCount = cycleIssues.filter(i => i.status === "done").length;
  const progressPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const isExpanded = expandedCycleId === cycle.id;
  const badge = STATUS_BADGE[cycle.status];
  const daysLeft = getDaysLeft(cycle.endDate);
  const duration = getDuration(cycle.startDate, cycle.endDate);

  // Issues not yet in any cycle (available to add)
  const unassignedIssues = issues.filter(
    i => !i.cycleId && i.status !== "done" && i.status !== "cancelled"
  );

  const countByStatus = STATUS_ORDER.reduce((acc, s) => {
    acc[s] = cycleIssues.filter(i => i.status === s).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl overflow-hidden hover:border-[var(--border-strong)] transition-colors">
      {/* Card header */}
      <div
        className="flex items-center gap-3 px-5 py-4 cursor-pointer select-none"
        onClick={() => setExpandedCycle(isExpanded ? null : cycle.id)}
      >
        {/* Expand chevron */}
        <div className="text-[var(--text-tertiary)] shrink-0">
          {isExpanded
            ? <ChevronDown className="w-4 h-4" />
            : <ChevronRight className="w-4 h-4" />
          }
        </div>

        {/* Cycle icon */}
        <div className="w-8 h-8 rounded-lg bg-[var(--bg-active)] flex items-center justify-center shrink-0">
          {cycle.status === "completed"
            ? <CheckCircle2 className="w-4 h-4 text-green-400" />
            : cycle.status === "active"
            ? <Zap className="w-4 h-4 text-[var(--accent)]" />
            : <RotateCcw className="w-4 h-4 text-[var(--text-tertiary)]" />
          }
        </div>

        {/* Name + dates */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2.5 mb-0.5">
            <h3 className="text-[14px] font-semibold text-[var(--text-primary)] truncate">{cycle.name}</h3>
            <span className={`text-[11px] font-medium px-1.5 py-0.5 rounded-full shrink-0 ${badge.className}`}>
              {badge.label}
            </span>
          </div>
          <div className="flex items-center gap-3 text-[12px] text-[var(--text-tertiary)]">
            <span className="flex items-center gap-1">
              <CalendarDays className="w-3 h-3" />
              {formatDate(cycle.startDate)} – {formatDate(cycle.endDate)}
            </span>
            <span>·</span>
            <span>{duration} days</span>
            {cycle.status === "active" && daysLeft > 0 && (
              <>
                <span>·</span>
                <span className={daysLeft <= 2 ? "text-red-400" : ""}>{daysLeft}d left</span>
              </>
            )}
            {cycle.status === "active" && daysLeft <= 0 && (
              <>
                <span>·</span>
                <span className="text-red-400">Overdue by {Math.abs(daysLeft)}d</span>
              </>
            )}
          </div>
        </div>

        {/* Progress + counts */}
        <div className="flex items-center gap-6 shrink-0">
          {/* Status breakdown */}
          <div className="hidden md:flex items-center gap-3 text-[12px] text-[var(--text-tertiary)]">
            {STATUS_ORDER.filter(s => countByStatus[s] > 0).map(s => (
              <span key={s} className="flex items-center gap-1">
                <StatusIcon status={s} className="w-3 h-3" />
                {countByStatus[s]}
              </span>
            ))}
            {totalCount === 0 && <span className="text-[var(--text-tertiary)]">No issues</span>}
          </div>

          {/* Progress ring / bar */}
          <div className="flex items-center gap-2.5">
            <div className="w-[80px] h-[6px] bg-[var(--bg-active)] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: progressPct === 100 ? "#10b981" : "var(--accent)",
                }}
              />
            </div>
            <span className="text-[12px] font-medium text-[var(--text-secondary)] w-[36px] text-right">
              {doneCount}/{totalCount}
            </span>
          </div>

          {/* Delete */}
          <button
            onClick={(e) => { e.stopPropagation(); deleteCycle(cycle.id); }}
            className="p-1.5 rounded hover:bg-[var(--bg-hover)] text-[var(--text-tertiary)] hover:text-red-400 transition-colors outline-none opacity-0 group-hover:opacity-100"
            title="Delete cycle"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Progress bar (full width, under header) */}
      {totalCount > 0 && (
        <div className="h-[2px] bg-[var(--bg-active)] mx-0">
          <div
            className="h-full transition-all duration-700"
            style={{
              width: `${progressPct}%`,
              backgroundColor: progressPct === 100 ? "#10b981" : "var(--accent)",
            }}
          />
        </div>
      )}

      {/* Expanded: issues list + add */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            {/* Description */}
            {cycle.description && (
              <div className="px-5 py-3 border-t border-[var(--border)] bg-[var(--bg-surface-2)]">
                <p className="text-[13px] text-[var(--text-secondary)]">{cycle.description}</p>
              </div>
            )}

            {/* Issues */}
            <div className="border-t border-[var(--border)]">
              {cycleIssues.length > 0 ? (
                <div>
                  {cycleIssues
                    .sort((a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status))
                    .map((issue, i) => (
                      <IssueRow key={issue.id} issue={issue} index={i} />
                    ))
                  }
                </div>
              ) : (
                <div className="py-6 text-center text-[13px] text-[var(--text-tertiary)]">
                  No issues in this cycle yet
                </div>
              )}
            </div>

            {/* Add issues section */}
            <div className="border-t border-[var(--border)] bg-[var(--bg-surface)]">
              {!showAddIssues ? (
                <button
                  onClick={() => setShowAddIssues(true)}
                  className="flex items-center gap-2 px-5 py-3 text-[13px] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors w-full text-left"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add issues to cycle
                </button>
              ) : (
                <div className="px-5 py-3">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[12px] font-medium text-[var(--text-secondary)]">
                      Available issues ({unassignedIssues.length})
                    </span>
                    <button
                      onClick={() => setShowAddIssues(false)}
                      className="text-[12px] text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                    >
                      Close
                    </button>
                  </div>
                  {unassignedIssues.length === 0 ? (
                    <p className="text-[13px] text-[var(--text-tertiary)] py-2">
                      All open issues are already in a cycle.
                    </p>
                  ) : (
                    <div className="flex flex-col gap-1 max-h-[200px] overflow-y-auto">
                      {unassignedIssues.map(issue => (
                        <div
                          key={issue.id}
                          onClick={() => updateIssue(issue.id, { cycleId: cycle.id })}
                          className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-[var(--bg-hover)] cursor-pointer text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                        >
                          <StatusIcon status={issue.status} className="w-3.5 h-3.5 shrink-0" />
                          <span className="font-mono text-[11px] text-[var(--text-tertiary)] shrink-0">{issue.identifier}</span>
                          <span className="truncate">{issue.title}</span>
                          <Plus className="w-3.5 h-3.5 shrink-0 ml-auto text-[var(--text-tertiary)]" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
