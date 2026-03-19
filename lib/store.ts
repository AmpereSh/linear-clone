import { create } from 'zustand';
import { Issue, User, Cycle, Team, Status, Priority, ActivityEvent } from './types';
import { SEED_ISSUES, SEED_USERS, SEED_CYCLES, SEED_ACTIVITY } from './constants';

interface AppStore {
  // Data
  issues: Issue[];
  users: User[];
  cycles: Cycle[];
  teams: Team[];
  activity: ActivityEvent[];

  // UI — Cycles
  isCreateCycleModalOpen: boolean;
  expandedCycleId: string | null;

  // UI State
  selectedIssueId: string | null;
  isCreateModalOpen: boolean;
  isCommandPaletteOpen: boolean;
  currentView: "list" | "board";
  currentTeamId: string;
  sidebarCollapsed: boolean;
  darkMode: boolean;

  // Filters
  filterStatus: Status | null;
  filterPriority: Priority | null;
  filterAssignee: string | null;

  // Actions — Issues
  addIssue: (issue: Partial<Issue>) => string;
  updateIssue: (id: string, patch: Partial<Issue>) => void;
  deleteIssue: (id: string) => void;
  reorderIssues: (activeId: string, overId: string) => void;

  // Actions — Cycles
  addCycle: (cycle: Omit<Cycle, "id">) => string;
  updateCycle: (id: string, patch: Partial<Cycle>) => void;
  deleteCycle: (id: string) => void;
  openCreateCycleModal: () => void;
  closeCreateCycleModal: () => void;
  setExpandedCycle: (id: string | null) => void;

  // Actions — Activity
  addActivity: (event: Omit<ActivityEvent, "id" | "timestamp">) => void;

  // Actions — UI
  selectIssue: (id: string | null) => void;
  openCreateModal: () => void;
  closeCreateModal: () => void;
  toggleCommandPalette: () => void;
  setView: (view: "list" | "board") => void;
  toggleDarkMode: () => void;
  toggleSidebar: () => void;
  
  // Actions — Filters
  setFilterStatus: (status: Status | null) => void;
  setFilterPriority: (priority: Priority | null) => void;
  setFilterAssignee: (assigneeId: string | null) => void;

  // Firebase
  subscribeToFirestore: () => () => void;
}

export const useAppStore = create<AppStore>((set, get) => ({
  issues: SEED_ISSUES,
  users: SEED_USERS,
  cycles: SEED_CYCLES,
  teams: [{ id: "t1", identifier: "ENG", name: "Engineering", color: "#5e6ad2" }],
  activity: SEED_ACTIVITY,
  
  selectedIssueId: null,
  isCreateModalOpen: false,
  isCommandPaletteOpen: false,
  isCreateCycleModalOpen: false,
  expandedCycleId: null,
  currentView: "list",
  currentTeamId: "t1",
  sidebarCollapsed: false,
  darkMode: true,
  
  filterStatus: null,
  filterPriority: null,
  filterAssignee: null,

  addIssue: (issue) => {
    const id = `issue-${Date.now()}`;
    const newIssue = { ...issue, id } as Issue;
    set(state => ({ issues: [...state.issues, newIssue] }));
    return id;
  },
  updateIssue: (id, patch) => {
    set(state => ({
      issues: state.issues.map(i => i.id === id ? { ...i, ...patch } : i)
    }));
  },
  deleteIssue: (id) => {
    set(state => ({
      issues: state.issues.filter(i => i.id !== id)
    }));
  },
  reorderIssues: (activeId, overId) => {
    set(state => {
      const oldIndex = state.issues.findIndex(i => i.id === activeId);
      const newIndex = state.issues.findIndex(i => i.id === overId);
      if (oldIndex === -1 || newIndex === -1) return state;
      const newIssues = [...state.issues];
      const [moved] = newIssues.splice(oldIndex, 1);
      newIssues.splice(newIndex, 0, moved);
      return { issues: newIssues };
    });
  },

  addActivity: (event) => {
    const id = `act-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    set(state => ({
      activity: [{ ...event, id, timestamp: Date.now() }, ...state.activity],
    }));
  },

  addCycle: (cycle) => {
    const id = `cycle-${Date.now()}`;
    set(state => ({ cycles: [...state.cycles, { ...cycle, id }] }));
    return id;
  },
  updateCycle: (id, patch) => {
    set(state => ({
      cycles: state.cycles.map(c => c.id === id ? { ...c, ...patch } : c)
    }));
  },
  deleteCycle: (id) => {
    set(state => ({
      cycles: state.cycles.filter(c => c.id !== id),
      // Unassign issues that belonged to this cycle
      issues: state.issues.map(i => i.cycleId === id ? { ...i, cycleId: null } : i),
    }));
  },
  openCreateCycleModal: () => set({ isCreateCycleModalOpen: true }),
  closeCreateCycleModal: () => set({ isCreateCycleModalOpen: false }),
  setExpandedCycle: (id) => set({ expandedCycleId: id }),

  selectIssue: (id) => set({ selectedIssueId: id }),
  openCreateModal: () => set({ isCreateModalOpen: true }),
  closeCreateModal: () => set({ isCreateModalOpen: false }),
  toggleCommandPalette: () => set(state => ({ isCommandPaletteOpen: !state.isCommandPaletteOpen })),
  setView: (view) => set({ currentView: view }),
  toggleDarkMode: () => {
    set(state => {
      const newMode = !state.darkMode;
      if (typeof window !== 'undefined') {
        if (newMode) document.documentElement.removeAttribute('data-theme');
        else document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', newMode ? 'dark' : 'light');
      }
      return { darkMode: newMode };
    });
  },
  toggleSidebar: () => set(state => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  
  setFilterStatus: (status) => set({ filterStatus: status }),
  setFilterPriority: (priority) => set({ filterPriority: priority }),
  setFilterAssignee: (assigneeId) => set({ filterAssignee: assigneeId }),

  subscribeToFirestore: () => {
    // To be implemented
    return () => {};
  }
}));
