"use client";

import { useAppStore } from "@/lib/store";
import { useIssues } from "@/hooks/useIssues";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, CalendarDays, RotateCcw, Tag, ChevronDown,
  Plus, MessageSquare, Clock
} from "lucide-react";
import { Dropdown, DropdownItem } from "@/components/ui/Dropdown";
import { StatusIcon } from "./StatusIcon";
import { PriorityIcon } from "./PriorityIcon";
import { Avatar } from "@/components/ui/Avatar";
import { STATUS_CONFIG, PRIORITY_CONFIG, STATUS_ORDER, LABEL_CONFIG } from "@/lib/constants";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { useEffect, useState, useRef } from "react";
import { Status, Priority, LabelType, ActivityEvent, User, Cycle } from "@/lib/types";

// Fixed base date — keeps SSR/client hydration in sync
const BASE_DATE = new Date(1742342400000);

// ── helpers ────────────────────────────────────────────────────────
function timeAgo(ts: number) {
  const diff = Date.now() - ts;
  if (diff < 60000) return "just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  if (diff < 86400000 * 7) return `${Math.floor(diff / 86400000)}d ago`;
  return new Date(ts).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function formatDisplayDate(dateStr: string) {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
  });
}

const LABEL_KEYS = Object.keys(LABEL_CONFIG) as LabelType[];

// ── Activity item renderer ──────────────────────────────────────────
function ActivityItem({ event, users, cycles }: {
  event: ActivityEvent;
  users: User[];
  cycles: Cycle[];
}) {
  const actor = users.find(u => u.id === event.userId);

  const getLabel = () => {
    const getName = (id?: string) => {
      if (!id) return "nobody";
      const u = users.find(u => u.id === id);
      return u ? u.name : id;
    };
    const getCycleName = (id?: string) => {
      if (!id) return "a cycle";
      return cycles.find(c => c.id === id)?.name ?? id;
    };
    const fmtStatus = (s?: string) => s ? STATUS_CONFIG[s as Status]?.label ?? s : "—";
    const fmtPriority = (p?: string) => p ? PRIORITY_CONFIG[p as Priority]?.label ?? p : "—";
    const fmtLabel = (l?: string) => l ? LABEL_CONFIG[l as LabelType]?.label ?? l : "—";

    switch (event.kind) {
      case "created":         return <><span className="text-[var(--text-secondary)]">created this issue</span></>;
      case "status_changed":  return <><span className="text-[var(--text-secondary)]">changed status from </span><Tag2 label={fmtStatus(event.from)} /><span className="text-[var(--text-tertiary)]"> to </span><Tag2 label={fmtStatus(event.to)} /></>;
      case "priority_changed":return <><span className="text-[var(--text-secondary)]">changed priority from </span><Tag2 label={fmtPriority(event.from)} /><span className="text-[var(--text-tertiary)]"> to </span><Tag2 label={fmtPriority(event.to)} /></>;
      case "assignee_changed":return event.to
        ? <><span className="text-[var(--text-secondary)]">assigned to </span><span className="text-[var(--text-primary)] font-medium">{getName(event.to)}</span></>
        : <><span className="text-[var(--text-secondary)]">unassigned the issue</span></>;
      case "cycle_changed":   return event.to
        ? <><span className="text-[var(--text-secondary)]">added to </span><span className="text-[var(--text-primary)] font-medium">{getCycleName(event.to)}</span></>
        : <><span className="text-[var(--text-secondary)]">removed from cycle</span></>;
      case "due_date_changed":return event.to
        ? <><span className="text-[var(--text-secondary)]">set due date to </span><span className="text-[var(--text-primary)] font-medium">{formatDisplayDate(event.to)}</span></>
        : <><span className="text-[var(--text-secondary)]">removed due date</span></>;
      case "label_changed":   return event.to
        ? <><span className="text-[var(--text-secondary)]">added label </span><Tag2 label={fmtLabel(event.to)} /></>
        : <><span className="text-[var(--text-secondary)]">removed label </span><Tag2 label={fmtLabel(event.from)} /></>;
      case "commented":       return null; // handled separately
      default:                return <span className="text-[var(--text-secondary)]">updated this issue</span>;
    }
  };

  if (event.kind === "commented") {
    return (
      <div className="flex gap-2.5 group">
        <Avatar user={actor} size={22} />
        <div className="flex-1 bg-[var(--bg-surface-2)] border border-[var(--border)] rounded-lg px-3 py-2">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[12px] font-semibold text-[var(--text-primary)]">{actor?.name ?? "Unknown"}</span>
            <span className="text-[11px] text-[var(--text-tertiary)]">{timeAgo(event.timestamp)}</span>
          </div>
          <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">{event.comment}</p>
        </div>
      </div>
    );
  }

  const label = getLabel();
  if (!label) return null;

  return (
    <div className="flex items-start gap-2.5">
      <Avatar user={actor} size={20} />
      <div className="flex-1 min-w-0 pt-0.5">
        <span className="text-[12px] font-semibold text-[var(--text-primary)]">{actor?.name ?? "Unknown"} </span>
        <span className="text-[12px]">{label}</span>
        <span className="text-[11px] text-[var(--text-tertiary)] ml-2">{timeAgo(event.timestamp)}</span>
      </div>
    </div>
  );
}

function Tag2({ label }: { label: string }) {
  return (
    <span className="inline text-[11px] font-medium text-[var(--text-primary)] bg-[var(--bg-active)] rounded px-1.5 py-0.5 mx-0.5">
      {label}
    </span>
  );
}

// ── Main panel ──────────────────────────────────────────────────────
export const IssueDetailPanel = () => {
  const { selectedIssueId, selectIssue, issues, users, cycles, activity, addActivity } = useAppStore();
  const { updateIssue } = useIssues();

  const issue = issues.find(i => i.id === selectedIssueId);

  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<Status>("todo");
  const [priority, setPriority] = useState<Priority>("none");
  const [assigneeId, setAssigneeId] = useState<string | null>(null);
  const [dueDate, setDueDate] = useState<string>("");
  const [labelIds, setLabelIds] = useState<string[]>([]);
  const [cycleId, setCycleId] = useState<string | null>(null);
  const [comment, setComment] = useState("");
  const [showDateInput, setShowDateInput] = useState(false);
  const dateInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: "Add a description...",
        emptyEditorClass: "is-editor-empty",
      }),
    ],
    content: "",
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "prose prose-sm prose-invert focus:outline-none min-h-[100px] text-[14px] text-[var(--text-primary)]",
      },
    },
    onBlur: ({ editor }) => {
      if (issue && editor.getHTML() !== issue.description) {
        updateIssue(issue.id, { description: editor.getHTML() });
      }
    },
  });

  // Sync all fields when selected issue changes
  useEffect(() => {
    if (issue) {
      setTitle(issue.title);
      setStatus(issue.status);
      setPriority(issue.priority);
      setAssigneeId(issue.assigneeId);
      setDueDate(issue.dueDate ?? "");
      setLabelIds(issue.labelIds ?? []);
      setCycleId(issue.cycleId);
      if (editor && editor.getHTML() !== issue.description) {
        editor.commands.setContent(issue.description);
      }
    }
  }, [issue?.id, editor]);

  if (!issue) return null;

  // Current user = u1 (Milan)
  const CURRENT_USER_ID = "u1";

  const handleTitleBlur = () => {
    if (title !== issue.title && title.trim()) {
      updateIssue(issue.id, { title: title.trim() });
    } else if (!title.trim()) {
      setTitle(issue.title);
    }
  };

  const handleChangeStatus = (s: Status) => {
    if (s === status) return;
    addActivity({ issueId: issue.id, kind: "status_changed", userId: CURRENT_USER_ID, from: status, to: s });
    setStatus(s);
    updateIssue(issue.id, { status: s });
  };

  const handleChangePriority = (p: Priority) => {
    if (p === priority) return;
    addActivity({ issueId: issue.id, kind: "priority_changed", userId: CURRENT_USER_ID, from: priority, to: p });
    setPriority(p);
    updateIssue(issue.id, { priority: p });
  };

  const handleChangeAssignee = (id: string | null) => {
    if (id === assigneeId) return;
    addActivity({ issueId: issue.id, kind: "assignee_changed", userId: CURRENT_USER_ID, from: assigneeId ?? undefined, to: id ?? undefined });
    setAssigneeId(id);
    updateIssue(issue.id, { assigneeId: id });
  };

  const handleChangeDueDate = (val: string) => {
    addActivity({ issueId: issue.id, kind: "due_date_changed", userId: CURRENT_USER_ID, from: dueDate || undefined, to: val || undefined });
    setDueDate(val);
    updateIssue(issue.id, { dueDate: val || null });
    setShowDateInput(false);
  };

  const handleToggleLabel = (labelId: string) => {
    const has = labelIds.includes(labelId);
    const newIds = has ? labelIds.filter(l => l !== labelId) : [...labelIds, labelId];
    addActivity({ issueId: issue.id, kind: "label_changed", userId: CURRENT_USER_ID, from: has ? labelId : undefined, to: has ? undefined : labelId });
    setLabelIds(newIds);
    updateIssue(issue.id, { labelIds: newIds });
  };

  const handleChangeCycle = (id: string | null) => {
    if (id === cycleId) return;
    addActivity({ issueId: issue.id, kind: "cycle_changed", userId: CURRENT_USER_ID, from: cycleId ?? undefined, to: id ?? undefined });
    setCycleId(id);
    updateIssue(issue.id, { cycleId: id });
  };

  const handleAddComment = () => {
    if (!comment.trim()) return;
    addActivity({ issueId: issue.id, kind: "commented", userId: CURRENT_USER_ID, comment: comment.trim() });
    setComment("");
  };

  const issueActivity = activity
    .filter(a => a.issueId === issue.id)
    .sort((a, b) => a.timestamp - b.timestamp);

  const assignee = users.find(u => u.id === assigneeId);
  const currentCycle = cycles.find(c => c.id === cycleId);
  const statusConfig = STATUS_CONFIG[status];
  const priorityConfig = PRIORITY_CONFIG[priority];

  return (
    <AnimatePresence>
      <motion.div
        key={issue.id}
        initial={{ x: 420, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 420, opacity: 0 }}
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
        className="fixed right-0 top-[44px] bottom-0 w-[440px] bg-[var(--bg-surface)] border-l border-[var(--border)] z-40 flex flex-col shadow-[-8px_0_32px_rgba(0,0,0,0.25)]"
      >
        {/* ── Header ── */}
        <div className="h-[44px] flex items-center px-4 border-b border-[var(--border)] shrink-0 gap-2">
          <span className="text-[12px] font-mono text-[var(--text-tertiary)]">{issue.identifier}</span>
          <div className="ml-auto flex items-center gap-1">
            <button
              onClick={() => selectIssue(null)}
              className="p-1.5 rounded hover:bg-[var(--bg-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors outline-none"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* ── Title & Description ── */}
          <div className="p-5 pb-3">
            <textarea
              value={title}
              onChange={e => setTitle(e.target.value)}
              onBlur={handleTitleBlur}
              className="w-full bg-transparent text-[18px] font-semibold text-[var(--text-primary)] mb-4 outline-none resize-none overflow-hidden placeholder-[var(--text-tertiary)] leading-snug"
              rows={1}
              placeholder="Issue title"
              onInput={e => {
                const t = e.target as HTMLTextAreaElement;
                t.style.height = "auto";
                t.style.height = `${t.scrollHeight}px`;
              }}
            />
            <EditorContent editor={editor} />
          </div>

          {/* ── Properties ── */}
          <div className="px-5 py-3 border-t border-[var(--border)] flex flex-col gap-0.5 text-[13px]">

            {/* Status */}
            <PropertyRow label="Status">
              <Dropdown trigger={
                <PropValue>
                  <StatusIcon status={status} className="w-3.5 h-3.5" />
                  <span>{statusConfig.label}</span>
                </PropValue>
              }>
                <div className="flex flex-col py-1 min-w-[160px]">
                  {STATUS_ORDER.map(s => (
                    <DropdownItem key={s} icon={<StatusIcon status={s} className="w-3.5 h-3.5" />}
                      label={STATUS_CONFIG[s].label} active={status === s} onClick={() => handleChangeStatus(s)} />
                  ))}
                </div>
              </Dropdown>
            </PropertyRow>

            {/* Priority */}
            <PropertyRow label="Priority">
              <Dropdown trigger={
                <PropValue>
                  <PriorityIcon priority={priority} className="w-3.5 h-3.5" />
                  <span>{priorityConfig.label}</span>
                </PropValue>
              }>
                <div className="flex flex-col py-1 min-w-[160px]">
                  {(["urgent","high","medium","low","none"] as Priority[]).map(p => (
                    <DropdownItem key={p} icon={<PriorityIcon priority={p} className="w-3.5 h-3.5" />}
                      label={PRIORITY_CONFIG[p].label} active={priority === p} onClick={() => handleChangePriority(p)} />
                  ))}
                </div>
              </Dropdown>
            </PropertyRow>

            {/* Assignee */}
            <PropertyRow label="Assignee">
              <Dropdown trigger={
                <PropValue>
                  {assignee
                    ? <Avatar user={assignee} size={14} />
                    : <div className="w-3.5 h-3.5 border border-dashed rounded-full border-[var(--text-tertiary)]" />
                  }
                  <span>{assignee ? assignee.name : "Unassigned"}</span>
                </PropValue>
              }>
                <div className="flex flex-col py-1 min-w-[160px]">
                  <DropdownItem label="Unassigned" active={!assigneeId} onClick={() => handleChangeAssignee(null)} />
                  {users.map(u => (
                    <DropdownItem key={u.id} icon={<Avatar user={u} size={14} />}
                      label={u.name} active={assigneeId === u.id} onClick={() => handleChangeAssignee(u.id)} />
                  ))}
                </div>
              </Dropdown>
            </PropertyRow>

            {/* Due Date */}
            <PropertyRow label="Due date">
              <div className="flex items-center gap-1">
                {showDateInput ? (
                  <input
                    ref={dateInputRef}
                    type="date"
                    value={dueDate}
                    autoFocus
                    onChange={e => handleChangeDueDate(e.target.value)}
                    onBlur={() => setShowDateInput(false)}
                    className="bg-[var(--bg-input)] border border-[var(--accent)] rounded px-2 h-[26px] text-[12px] text-[var(--text-primary)] outline-none"
                  />
                ) : (
                  <>
                    <PropValue onClick={() => setShowDateInput(true)}>
                      <CalendarDays className="w-3.5 h-3.5" />
                      <span className={dueDate ? (new Date(dueDate) < new Date(BASE_DATE) ? "text-red-400" : "") : "text-[var(--text-tertiary)]"}>
                        {dueDate ? formatDisplayDate(dueDate) : "No due date"}
                      </span>
                    </PropValue>
                    {dueDate && (
                      <button
                        className="p-0.5 text-[var(--text-tertiary)] hover:text-red-400 transition-colors outline-none"
                        onClick={() => handleChangeDueDate("")}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </>
                )}
              </div>
            </PropertyRow>

            {/* Labels */}
            <PropertyRow label="Labels">
              <Dropdown trigger={
                <PropValue>
                  <Tag className="w-3.5 h-3.5" />
                  {labelIds.length === 0
                    ? <span className="text-[var(--text-tertiary)]">No labels</span>
                    : <div className="flex items-center gap-1 flex-wrap">
                        {labelIds.map(l => (
                          <span key={l}
                            className="text-[11px] font-medium px-1.5 py-0.5 rounded"
                            style={{
                              color: LABEL_CONFIG[l as LabelType]?.color ?? "#888",
                              backgroundColor: (LABEL_CONFIG[l as LabelType]?.color ?? "#888") + "20",
                            }}
                          >
                            {LABEL_CONFIG[l as LabelType]?.label ?? l}
                          </span>
                        ))}
                      </div>
                  }
                </PropValue>
              }>
                <div className="flex flex-col py-1 min-w-[180px]">
                  {LABEL_KEYS.map(k => (
                    <DropdownItem
                      key={k}
                      icon={
                        <div className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: LABEL_CONFIG[k].color }} />
                      }
                      label={LABEL_CONFIG[k].label}
                      active={labelIds.includes(k)}
                      onClick={() => handleToggleLabel(k)}
                    />
                  ))}
                </div>
              </Dropdown>
            </PropertyRow>

            {/* Cycle */}
            <PropertyRow label="Cycle">
              <Dropdown trigger={
                <PropValue>
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className={currentCycle ? "" : "text-[var(--text-tertiary)]"}>
                    {currentCycle ? currentCycle.name : "No cycle"}
                  </span>
                  <ChevronDown className="w-3 h-3 ml-auto opacity-50" />
                </PropValue>
              }>
                <div className="flex flex-col py-1 min-w-[180px]">
                  <DropdownItem label="No cycle" active={!cycleId} onClick={() => handleChangeCycle(null)} />
                  {cycles.map(c => (
                    <DropdownItem key={c.id}
                      icon={
                        <span className={`text-[10px] font-medium px-1 py-0.5 rounded ${
                          c.status === "active" ? "bg-green-500/20 text-green-400" :
                          c.status === "upcoming" ? "bg-blue-500/20 text-blue-400" :
                          "bg-[var(--bg-active)] text-[var(--text-tertiary)]"
                        }`}>{c.status}</span>
                      }
                      label={c.name}
                      active={cycleId === c.id}
                      onClick={() => handleChangeCycle(c.id)}
                    />
                  ))}
                </div>
              </Dropdown>
            </PropertyRow>

            {/* Created */}
            <PropertyRow label="Created">
              <div className="flex items-center gap-1.5 text-[var(--text-tertiary)] pl-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{new Date(issue.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
              </div>
            </PropertyRow>

          </div>

          {/* ── Activity Feed ── */}
          <div className="px-5 pt-5 pb-4 border-t border-[var(--border)]">
            <h4 className="text-[11px] font-semibold text-[var(--text-tertiary)] uppercase tracking-wider mb-4 flex items-center gap-2">
              <MessageSquare className="w-3.5 h-3.5" />
              Activity
            </h4>

            {issueActivity.length === 0 ? (
              <p className="text-[12px] text-[var(--text-tertiary)] py-2">No activity yet.</p>
            ) : (
              <div className="flex flex-col gap-3.5 mb-5">
                {issueActivity.map(event => (
                  <ActivityItem key={event.id} event={event} users={users} cycles={cycles} />
                ))}
              </div>
            )}

            {/* Comment input */}
            <div className="flex gap-2.5 mt-4">
              <Avatar user={users.find(u => u.id === "u1")} size={24} />
              <div className="flex-1 flex flex-col gap-2">
                <textarea
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                      e.preventDefault();
                      handleAddComment();
                    }
                  }}
                  placeholder="Add a comment... (⌘↵ to submit)"
                  rows={2}
                  className="w-full bg-[var(--bg-input)] border border-[var(--border)] focus:border-[var(--accent)] rounded-lg px-3 py-2 text-[13px] text-[var(--text-primary)] placeholder-[var(--text-tertiary)] outline-none resize-none transition-colors"
                />
                {comment.trim() && (
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setComment("")}
                      className="px-3 h-[28px] text-[12px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                      Cancel
                    </button>
                    <button onClick={handleAddComment}
                      className="px-3 h-[28px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[12px] font-medium rounded-md transition-colors">
                      Comment
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
};

// ── Small reusable property value row (div, not button — avoids nested button errors)
const PropValue = ({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) => (
  <div
    onClick={onClick}
    role={onClick ? "button" : undefined}
    tabIndex={onClick ? 0 : undefined}
    onKeyDown={onClick ? (e) => { if (e.key === "Enter" || e.key === " ") onClick(); } : undefined}
    className="flex items-center gap-1.5 px-2 py-1 -ml-2 rounded text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors text-left min-w-[140px] text-[13px] font-medium cursor-pointer select-none"
  >
    {children}
  </div>
);

const PropertyRow = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="flex min-h-[32px] items-center">
    <div className="w-[90px] shrink-0 text-[12px] text-[var(--text-tertiary)]">{label}</div>
    <div className="flex-1 min-w-0">{children}</div>
  </div>
);
