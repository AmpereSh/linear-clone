"use client";

import { useAppStore } from '@/lib/store';
import {
  Star, Layers, Zap, Inbox, LayoutGrid,
  RotateCcw, List, User as UserIcon, Settings, Sun, Moon,
  ChevronDown, Plus, MoreHorizontal, UserCircle
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const Sidebar = () => {
  const {
    teams, users, issues, currentTeamId, sidebarCollapsed, darkMode,
    toggleDarkMode, openCreateModal, setView,
    filterStatus, filterAssignee,
    setFilterStatus, setFilterPriority, setFilterAssignee,
    currentView,
  } = useAppStore();

  const pathname = usePathname();
  const team = teams.find(t => t.id === currentTeamId);
  const currentUser = users[0]; // u1 = Milan

  // Count for sidebar badge — non-done, non-cancelled
  const activeCount = issues.filter(i => i.status !== 'done' && i.status !== 'cancelled').length;
  const inProgressCount = issues.filter(i => i.status === 'in-progress').length;
  const backlogCount = issues.filter(i => i.status === 'backlog').length;
  const myIssuesCount = issues.filter(i => i.assigneeId === currentUser?.id && i.status !== 'done' && i.status !== 'cancelled').length;

  if (sidebarCollapsed) return null;

  const clearFilters = () => {
    setFilterStatus(null);
    setFilterPriority(null);
    setFilterAssignee(null);
  };

  // Determine which nav item is "active"
  const isOnIssues = pathname.includes('/issues');
  const isOnBoard = pathname.includes('/board');
  const isOnCycles = pathname.includes('/cycles');

  const isAllIssuesActive = isOnIssues && !filterStatus && !filterAssignee;
  const isActiveActive = isOnIssues && filterStatus === 'in-progress';
  const isBacklogActive = isOnIssues && filterStatus === 'backlog';
  const isMyIssuesActive = isOnIssues && filterAssignee === currentUser?.id;

  return (
    <aside className="w-[220px] h-screen shrink-0 flex flex-col bg-[var(--bg-sidebar)] border-r border-[var(--border)] text-[var(--text-primary)]">
      {/* Top: Team + Create button */}
      <div className="p-3 flex flex-col gap-3">
        <button className="flex items-center gap-2 hover:bg-[var(--bg-hover)] p-1.5 -ml-1.5 rounded-md w-full outline-none text-left">
          <div
            className="w-[18px] h-[18px] rounded flex items-center justify-center text-[10px] font-bold text-white shadow-sm shrink-0"
            style={{ backgroundColor: team?.color || 'var(--accent)' }}
          >
            {team?.name.charAt(0)}
          </div>
          <span className="font-semibold text-[14px] flex-1 truncate">{team?.name}</span>
          <ChevronDown className="w-3.5 h-3.5 text-[var(--text-tertiary)] shrink-0" />
        </button>

        <button
          onClick={openCreateModal}
          className="w-full flex items-center justify-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white h-[30px] rounded-[6px] text-[13px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <Plus className="w-3.5 h-3.5" />
          Create issue
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col gap-5 px-2 pb-4">

        {/* MY ISSUES */}
        <div className="flex flex-col gap-0.5">
          <SectionHeader title="My Space" />
          <NavItem
            icon={<UserCircle className="w-[14px] h-[14px]" />}
            label="My Issues"
            badge={myIssuesCount > 0 ? myIssuesCount : undefined}
            active={isMyIssuesActive}
            onClick={() => {
              clearFilters();
              setFilterAssignee(currentUser?.id ?? null);
              setView('list');
            }}
          />
          <NavItem
            icon={<Star className="w-[14px] h-[14px]" />}
            label="Favorites"
          />
          <NavItem
            icon={<Inbox className="w-[14px] h-[14px]" />}
            label="Inbox"
          />
        </div>

        {/* TEAM */}
        <div className="flex flex-col gap-0.5">
          <SectionHeader title={team?.identifier || "TEAM"} />

          {/* All Issues */}
          <Link href={`/app/${currentTeamId}/issues`} onClick={() => { clearFilters(); setView('list'); }}>
            <NavItem
              icon={<Layers className="w-[14px] h-[14px]" />}
              label="Issues"
              badge={activeCount}
              active={isAllIssuesActive}
            />
          </Link>

          {/* Active = in-progress */}
          <Link href={`/app/${currentTeamId}/issues`} onClick={() => {
            clearFilters();
            setFilterStatus('in-progress');
            setView('list');
          }}>
            <NavItem
              icon={<Zap className="w-[14px] h-[14px]" />}
              label="Active"
              badge={inProgressCount > 0 ? inProgressCount : undefined}
              active={isActiveActive}
            />
          </Link>

          {/* Backlog */}
          <Link href={`/app/${currentTeamId}/issues`} onClick={() => {
            clearFilters();
            setFilterStatus('backlog');
            setView('list');
          }}>
            <NavItem
              icon={<Inbox className="w-[14px] h-[14px]" />}
              label="Backlog"
              badge={backlogCount > 0 ? backlogCount : undefined}
              active={isBacklogActive}
            />
          </Link>

          {/* Board */}
          <Link href={`/app/${currentTeamId}/board`} onClick={() => { clearFilters(); setView('board'); }}>
            <NavItem
              icon={<LayoutGrid className="w-[14px] h-[14px]" />}
              label="Board"
              active={isOnBoard}
            />
          </Link>

          {/* Cycles */}
          <Link href={`/app/${currentTeamId}/cycles`}>
            <NavItem
              icon={<RotateCcw className="w-[14px] h-[14px]" />}
              label="Cycles"
              active={isOnCycles}
            />
          </Link>
        </div>

        {/* VIEWS */}
        <div className="flex flex-col gap-0.5">
          <SectionHeader title="Views" />
          <Link href={`/app/${currentTeamId}/issues`} onClick={() => { clearFilters(); setView('list'); }}>
            <NavItem icon={<List className="w-[14px] h-[14px]" />} label="All Issues" active={isAllIssuesActive && currentView === 'list'} />
          </Link>
          <NavItem
            icon={<UserIcon className="w-[14px] h-[14px]" />}
            label="My Issues"
            active={isMyIssuesActive}
            onClick={() => {
              clearFilters();
              setFilterAssignee(currentUser?.id ?? null);
              setView('list');
            }}
          />
        </div>
      </div>

      {/* Bottom: Settings + Theme + User */}
      <div className="p-2 border-t border-[var(--border)] flex flex-col gap-0.5">
        <NavItem icon={<Settings className="w-[14px] h-[14px]" />} label="Settings" />
        <NavItem
          icon={darkMode ? <Sun className="w-[14px] h-[14px]" /> : <Moon className="w-[14px] h-[14px]" />}
          label={darkMode ? "Light Theme" : "Dark Theme"}
          onClick={toggleDarkMode}
        />

        {/* Current user row */}
        <button className="flex items-center gap-2.5 p-2 mt-1 rounded-md hover:bg-[var(--bg-hover)] w-full text-left outline-none group">
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] uppercase font-semibold shrink-0"
            style={{ background: currentUser?.avatarColor }}
          >
            {currentUser?.name.charAt(0)}
          </div>
          <span className="flex-1 text-[13px] font-medium text-[var(--text-primary)] truncate">
            {currentUser?.name}
          </span>
          <MoreHorizontal className="w-4 h-4 text-[var(--text-tertiary)] opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      </div>
    </aside>
  );
};

const SectionHeader = ({ title }: { title: string }) => (
  <div className="uppercase text-[10px] font-semibold text-[var(--text-tertiary)] px-2 pt-1 pb-0.5 tracking-widest">
    {title}
  </div>
);

const NavItem = ({
  icon, label, badge, active, onClick
}: {
  icon: React.ReactNode;
  label: string;
  badge?: number;
  active?: boolean;
  onClick?: () => void;
}) => (
  <button
    onClick={onClick}
    className={`flex items-center justify-between w-full px-2 py-1.5 rounded-md text-[13px] font-medium outline-none transition-colors
      ${active
        ? 'bg-[rgba(94,106,210,0.12)] text-[var(--accent)]'
        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
      }`}
  >
    <div className="flex items-center gap-2.5">
      <span className={active ? 'text-[var(--accent)]' : 'text-[var(--text-tertiary)]'}>
        {icon}
      </span>
      <span>{label}</span>
    </div>
    {badge !== undefined && badge > 0 && (
      <span className={`text-[10px] px-1.5 py-0.5 rounded-full min-w-[18px] text-center font-medium ${
        active
          ? 'bg-[var(--accent)] text-white'
          : 'bg-[var(--bg-surface-2)] text-[var(--text-tertiary)]'
      }`}>
        {badge}
      </span>
    )}
  </button>
);
