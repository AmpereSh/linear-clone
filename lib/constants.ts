import { Issue, Status, User, Cycle, ActivityEvent } from "./types";

export const STATUS_CONFIG = {
  backlog:      { label: "Backlog",     color: "#6b7280", icon: "Circle" },
  todo:         { label: "Todo",        color: "#e2e2e2", icon: "CircleDot" },
  "in-progress":{ label: "In Progress", color: "#f59e0b", icon: "CircleHalf" },
  done:         { label: "Done",        color: "#10b981", icon: "CheckCircle2" },
  cancelled:    { label: "Cancelled",   color: "#6b7280", icon: "XCircle" },
};

export const PRIORITY_CONFIG = {
  urgent: { label: "Urgent",      color: "#ef4444", icon: "AlertCircle" },
  high:   { label: "High",        color: "#f97316", icon: "ArrowUp" },
  medium: { label: "Medium",      color: "#eab308", icon: "ArrowRight" },
  low:    { label: "Low",         color: "#6b7280", icon: "ArrowDown" },
  none:   { label: "No priority", color: "#374151", icon: "Minus" },
};

export const LABEL_CONFIG = {
  bug:           { label: "Bug",           color: "#ef4444" },
  feature:       { label: "Feature",       color: "#5e6ad2" },
  improvement:   { label: "Improvement",   color: "#10b981" },
  documentation: { label: "Documentation", color: "#f59e0b" },
};

export const STATUS_ORDER: Status[] = [
  "backlog", "todo", "in-progress", "done", "cancelled"
];

export const SEED_USERS: User[] = [
  { id: "u1", name: "Milan",  email: "milan@ampere.sh",  avatarColor: "linear-gradient(135deg, #5e6ad2, #9065b0)" },
  { id: "u2", name: "Alex",   email: "alex@ampere.sh",   avatarColor: "linear-gradient(135deg, #10b981, #059669)" },
  { id: "u3", name: "Sarah",  email: "sarah@ampere.sh",  avatarColor: "linear-gradient(135deg, #f59e0b, #ef4444)" },
  { id: "u4", name: "Marcus", email: "marcus@ampere.sh", avatarColor: "linear-gradient(135deg, #06b6d4, #3b82f6)" },
];

export const SEED_ISSUES: Issue[] = [
  {
    id: "issue-1", identifier: "ENG-1",
    title: "Authentication fails on Safari mobile",
    description: "<p>Users on Safari iOS 16+ are getting logged out immediately after signing in. Affects ~15% of mobile users.</p>",
    status: "in-progress", priority: "urgent",
    assigneeId: "u1", labelIds: ["bug"],
    createdAt: 1742342400000 - 86400000 * 2, updatedAt: 1742342400000 - 3600000,
    dueDate: "2024-03-20", cycleId: "cycle-1", order: 0,
  },
  {
    id: "issue-2", identifier: "ENG-2",
    title: "Implement command palette (⌘K)",
    description: "<p>Add a command palette triggered by Cmd+K. Should support searching issues, navigating views, and common actions.</p>",
    status: "in-progress", priority: "high",
    assigneeId: "u2", labelIds: ["feature"],
    createdAt: 1742342400000 - 86400000 * 3, updatedAt: 1742342400000 - 7200000,
    dueDate: "2024-03-22", cycleId: "cycle-1", order: 1,
  },
  {
    id: "issue-3", identifier: "ENG-3",
    title: "Dashboard crashes when loading >100 issues",
    description: "<p>Memory spike causes browser tab to crash. Need to implement virtual scrolling or pagination.</p>",
    status: "todo", priority: "high",
    assigneeId: "u3", labelIds: ["bug"],
    createdAt: 1742342400000 - 86400000 * 1, updatedAt: 1742342400000 - 1800000,
    dueDate: "2024-03-25", cycleId: null, order: 0,
  },
  {
    id: "issue-4", identifier: "ENG-4",
    title: "Add drag-and-drop to board view",
    description: "<p>Implement @dnd-kit for dragging cards between kanban columns. Should update status in real-time.</p>",
    status: "todo", priority: "medium",
    assigneeId: "u4", labelIds: ["feature"],
    createdAt: 1742342400000 - 86400000 * 4, updatedAt: 1742342400000 - 86400000,
    dueDate: "2024-03-28", cycleId: "cycle-1", order: 1,
  },
  {
    id: "issue-5", identifier: "ENG-5",
    title: "Improve sidebar collapse animation",
    description: "<p>Current animation is janky. Should use spring physics with proper easing.</p>",
    status: "todo", priority: "low",
    assigneeId: "u1", labelIds: ["improvement"],
    createdAt: 1742342400000 - 86400000 * 2, updatedAt: 1742342400000 - 43200000,
    dueDate: null, cycleId: null, order: 2,
  },
  {
    id: "issue-6", identifier: "ENG-6",
    title: "Export issues to CSV",
    description: "<p>Allow users to export their filtered issue list to CSV format for reporting.</p>",
    status: "backlog", priority: "low",
    assigneeId: null, labelIds: ["feature"],
    createdAt: 1742342400000 - 86400000 * 7, updatedAt: 1742342400000 - 86400000 * 7,
    dueDate: null, cycleId: null, order: 0,
  },
  {
    id: "issue-7", identifier: "ENG-7",
    title: "Add keyboard shortcuts documentation page",
    description: "<p>Users don't know about keyboard shortcuts. Add a ? modal or help page listing all shortcuts.</p>",
    status: "backlog", priority: "medium",
    assigneeId: "u2", labelIds: ["documentation"],
    createdAt: 1742342400000 - 86400000 * 5, updatedAt: 1742342400000 - 86400000 * 5,
    dueDate: null, cycleId: null, order: 1,
  },
  {
    id: "issue-8", identifier: "ENG-8",
    title: "Real-time collaboration — live cursors",
    description: "<p>Show other users' cursors and selections in real-time using Firebase presence.</p>",
    status: "backlog", priority: "high",
    assigneeId: null, labelIds: ["feature"],
    createdAt: 1742342400000 - 86400000 * 10, updatedAt: 1742342400000 - 86400000 * 10,
    dueDate: null, cycleId: null, order: 2,
  },
  {
    id: "issue-9", identifier: "ENG-9",
    title: "Drag and drop broken on Firefox 121",
    description: "<p>After Firefox 121 update, drag events fire incorrectly. Need to update @dnd-kit to latest.</p>",
    status: "done", priority: "urgent",
    assigneeId: "u4", labelIds: ["bug"],
    createdAt: 1742342400000 - 86400000 * 6, updatedAt: 1742342400000 - 86400000 * 1,
    dueDate: null, cycleId: "cycle-1", order: 0,
  },
  {
    id: "issue-10", identifier: "ENG-10",
    title: "Dark/light mode toggle",
    description: "<p>Implement theme switching with CSS variables. Persist preference in localStorage.</p>",
    status: "done", priority: "medium",
    assigneeId: "u1", labelIds: ["feature", "improvement"],
    createdAt: 1742342400000 - 86400000 * 8, updatedAt: 1742342400000 - 86400000 * 2,
    dueDate: null, cycleId: null, order: 1,
  },
  {
    id: "issue-11", identifier: "ENG-11",
    title: "Refactor Firebase subscription logic",
    description: "<p>Current implementation has memory leaks due to unsubscribed listeners. Centralize in a single provider.</p>",
    status: "done", priority: "low",
    assigneeId: "u2", labelIds: ["improvement"],
    createdAt: 1742342400000 - 86400000 * 9, updatedAt: 1742342400000 - 86400000 * 3,
    dueDate: null, cycleId: null, order: 2,
  },
  {
    id: "issue-12", identifier: "ENG-12",
    title: "Issue activity feed with comments",
    description: "<p>Add an activity timeline to issue detail panel showing status changes, comments, and assignments.</p>",
    status: "done", priority: "high",
    assigneeId: "u3", labelIds: ["feature"],
    createdAt: 1742342400000 - 86400000 * 5, updatedAt: 1742342400000 - 86400000 * 1,
    dueDate: null, cycleId: "cycle-1", order: 3,
  },
  {
    id: "issue-13", identifier: "ENG-13",
    title: "Label filter not persisting on page refresh",
    description: "<p>Filter state should be stored in URL query params so sharing links preserves filters.</p>",
    status: "cancelled", priority: "medium",
    assigneeId: null, labelIds: ["bug"],
    createdAt: 1742342400000 - 86400000 * 12, updatedAt: 1742342400000 - 86400000 * 8,
    dueDate: null, cycleId: null, order: 0,
  },
  {
    id: "issue-14", identifier: "ENG-14",
    title: "Update REST API documentation for v2",
    description: "<p>v2 API has breaking changes. Docs are still showing v1 examples.</p>",
    status: "backlog", priority: "low",
    assigneeId: null, labelIds: ["documentation"],
    createdAt: 1742342400000 - 86400000 * 14, updatedAt: 1742342400000 - 86400000 * 14,
    dueDate: null, cycleId: null, order: 3,
  },
  {
    id: "issue-15", identifier: "ENG-15",
    title: "Cycles / Sprint planning view",
    description: "<p>Build a dedicated Cycles page showing active sprint, velocity, and burndown chart.</p>",
    status: "in-progress", priority: "high",
    assigneeId: "u3", labelIds: ["feature"],
    createdAt: 1742342400000 - 86400000 * 3, updatedAt: 1742342400000 - 3600000,
    dueDate: "2024-03-31", cycleId: "cycle-1", order: 2,
  },
];

// ─── Seed Cycles ─────────────────────────────
// Fixed date: 2026-03-19 — prevents SSR/client hydration mismatch
const BASE_TS = 1742342400000;
const today = new Date(BASE_TS);
const fmt = (d: Date) => d.toISOString().split("T")[0];
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

export const SEED_CYCLES: Cycle[] = [
  {
    id: "cycle-1",
    number: 1,
    name: "Cycle 1",
    startDate: fmt(addDays(today, -10)),
    endDate: fmt(addDays(today, 4)),
    status: "active",
    description: "Focus on auth fixes, command palette, and board drag-and-drop.",
  },
  {
    id: "cycle-2",
    number: 2,
    name: "Cycle 2",
    startDate: fmt(addDays(today, 5)),
    endDate: fmt(addDays(today, 19)),
    status: "upcoming",
    description: "Cycles page, issue detail improvements, and performance work.",
  },
  {
    id: "cycle-3",
    number: 3,
    name: "Cycle 3 (Previous)",
    startDate: fmt(addDays(today, -38)),
    endDate: fmt(addDays(today, -25)),
    status: "completed",
    description: "Initial dashboard, dark mode, and issue list foundation.",
  },
];

// ─── Seed Activity ─────────────────────────────
const now = 1742342400000;
const ago = (ms: number) => now - ms;

export const SEED_ACTIVITY: ActivityEvent[] = [
  // issue-1
  { id: "act-1",  issueId: "issue-1",  kind: "created",          userId: "u1", timestamp: ago(86400000 * 2) },
  { id: "act-2",  issueId: "issue-1",  kind: "status_changed",   userId: "u2", timestamp: ago(86400000 * 1), from: "todo", to: "in-progress" },
  { id: "act-3",  issueId: "issue-1",  kind: "priority_changed", userId: "u1", timestamp: ago(3600000 * 5),  from: "high", to: "urgent" },
  { id: "act-4",  issueId: "issue-1",  kind: "assignee_changed", userId: "u2", timestamp: ago(3600000 * 2),  from: undefined, to: "u1" },
  // issue-2
  { id: "act-5",  issueId: "issue-2",  kind: "created",          userId: "u1", timestamp: ago(86400000 * 3) },
  { id: "act-6",  issueId: "issue-2",  kind: "status_changed",   userId: "u2", timestamp: ago(86400000 * 2), from: "backlog", to: "todo" },
  { id: "act-7",  issueId: "issue-2",  kind: "status_changed",   userId: "u2", timestamp: ago(7200000),      from: "todo", to: "in-progress" },
  { id: "act-8",  issueId: "issue-2",  kind: "cycle_changed",    userId: "u1", timestamp: ago(3600000),      from: undefined, to: "cycle-1" },
  // issue-3
  { id: "act-9",  issueId: "issue-3",  kind: "created",          userId: "u3", timestamp: ago(86400000) },
  { id: "act-10", issueId: "issue-3",  kind: "priority_changed", userId: "u3", timestamp: ago(1800000),      from: "medium", to: "high" },
  // issue-9 (done)
  { id: "act-11", issueId: "issue-9",  kind: "created",          userId: "u4", timestamp: ago(86400000 * 6) },
  { id: "act-12", issueId: "issue-9",  kind: "status_changed",   userId: "u4", timestamp: ago(86400000 * 4), from: "todo", to: "in-progress" },
  { id: "act-13", issueId: "issue-9",  kind: "status_changed",   userId: "u1", timestamp: ago(86400000 * 1), from: "in-progress", to: "done" },
  // issue-10 (done)
  { id: "act-14", issueId: "issue-10", kind: "created",          userId: "u1", timestamp: ago(86400000 * 8) },
  { id: "act-15", issueId: "issue-10", kind: "label_changed",    userId: "u1", timestamp: ago(86400000 * 3), to: "improvement" },
  { id: "act-16", issueId: "issue-10", kind: "status_changed",   userId: "u1", timestamp: ago(86400000 * 2), from: "in-progress", to: "done" },
];
