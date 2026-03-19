export type Status = "backlog" | "todo" | "in-progress" | "done" | "cancelled";
export type Priority = "urgent" | "high" | "medium" | "low" | "none";
export type LabelType = "bug" | "feature" | "improvement" | "documentation";

export type ActivityEventKind =
  | "created"
  | "status_changed"
  | "priority_changed"
  | "assignee_changed"
  | "cycle_changed"
  | "due_date_changed"
  | "label_changed"
  | "commented";

export interface ActivityEvent {
  id: string;
  issueId: string;
  kind: ActivityEventKind;
  userId: string;           // who did it
  timestamp: number;
  // optional payloads
  from?: string;
  to?: string;
  comment?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarColor: string; // gradient string
}

export interface Label {
  id: string;
  name: string;
  color: string;
}

export interface Issue {
  id: string;
  identifier: string;     // e.g. "ENG-42"
  title: string;
  description: string;    // HTML from Tiptap
  status: Status;
  priority: Priority;
  assigneeId: string | null;
  labelIds: string[];
  cycleId: string | null;
  createdAt: number;
  updatedAt: number;
  dueDate: string | null;
  order: number;          // for drag sorting
}

export interface Cycle {
  id: string;
  name: string;
  number: number;        // e.g. 1, 2, 3
  startDate: string;     // ISO date string "YYYY-MM-DD"
  endDate: string;
  status: "active" | "completed" | "upcoming";
  description?: string;
}

export interface Team {
  id: string;
  name: string;
  identifier: string;     // e.g. "ENG"
  color: string;
}
