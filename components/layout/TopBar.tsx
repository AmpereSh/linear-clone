"use client";

import { useAppStore } from '@/lib/store';
import { SlidersHorizontal, List as ListIcon, LayoutGrid, X, ChevronDown } from 'lucide-react';
import { STATUS_CONFIG, PRIORITY_CONFIG, STATUS_ORDER } from '@/lib/constants';
import { Status, Priority } from '@/lib/types';
import { Dropdown, DropdownItem } from '@/components/ui/Dropdown';
import { StatusIcon } from '@/components/issues/StatusIcon';
import { PriorityIcon } from '@/components/issues/PriorityIcon';
import { Avatar } from '@/components/ui/Avatar';

// Pill wrapper — outer div to avoid nested <button> hydration error
// The Dropdown trigger is a <button>; the × clear is a separate <button> outside it
function FilterPillWrapper({
  active,
  onClear,
  children,
}: {
  active: boolean;
  onClear: () => void;
  children: React.ReactNode; // should be a <Dropdown> whose trigger is a <button>
}) {
  return (
    <div className="relative inline-flex items-center shrink-0">
      {children}
      {active && (
        <button
          onClick={(e) => { e.stopPropagation(); onClear(); }}
          className={`absolute right-0 translate-x-full -mr-0.5 ml-0.5 p-0.5 rounded hover:bg-[var(--bg-hover)] text-[var(--accent)] hover:opacity-70 transition-opacity outline-none`}
          style={{ position: "static", marginLeft: "2px" }}
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}

export const TopBar = () => {
  const {
    currentView, setView,
    teams, currentTeamId,
    filterStatus, filterPriority, filterAssignee,
    setFilterStatus, setFilterPriority, setFilterAssignee,
    users,
  } = useAppStore();

  const team = teams.find(t => t.id === currentTeamId);
  const hasAnyFilter = filterStatus || filterPriority || filterAssignee;
  const assigneeUser = users.find(u => u.id === filterAssignee);

  const clearAllFilters = () => {
    setFilterStatus(null);
    setFilterPriority(null);
    setFilterAssignee(null);
  };

  const pillBase = "flex items-center gap-1.5 border rounded-md px-2.5 h-[26px] text-[12px] font-medium transition-colors outline-none";
  const pillActive = "border-[var(--accent)] text-[var(--accent)] bg-[rgba(94,106,210,0.08)]";
  const pillInactive = "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]";

  return (
    <header className="h-[44px] shrink-0 border-b border-[var(--border)] bg-[var(--bg-app)] flex items-center gap-3 px-5">
      {/* Left: Breadcrumb */}
      <div className="flex items-center gap-2 text-[13px] shrink-0">
        <span className="text-[var(--text-secondary)]">{team?.name}</span>
        <span className="text-[var(--text-tertiary)]">/</span>
        <span className="font-medium text-[var(--text-primary)]">Issues</span>
      </div>

      {/* Center: Filter pills */}
      <div className="flex-1 flex items-center gap-1.5 overflow-x-auto scrollbar-none">

        {/* Status filter */}
        <FilterPillWrapper active={!!filterStatus} onClear={() => setFilterStatus(null)}>
          <Dropdown
            trigger={
              <button className={`${pillBase} ${filterStatus ? pillActive : pillInactive}`}>
                {filterStatus ? (
                  <>
                    <StatusIcon status={filterStatus} className="w-3 h-3" />
                    <span>{STATUS_CONFIG[filterStatus].label}</span>
                  </>
                ) : (
                  <>
                    <span>Status</span>
                    <ChevronDown className="w-3 h-3 opacity-50" />
                  </>
                )}
              </button>
            }
          >
            <div className="flex flex-col py-1 min-w-[160px]">
              {filterStatus && (
                <DropdownItem label="Clear filter" onClick={() => setFilterStatus(null)} />
              )}
              {STATUS_ORDER.map(s => (
                <DropdownItem
                  key={s}
                  icon={<StatusIcon status={s} className="w-3.5 h-3.5" />}
                  label={STATUS_CONFIG[s].label}
                  active={filterStatus === s}
                  onClick={() => setFilterStatus(filterStatus === s ? null : s)}
                />
              ))}
            </div>
          </Dropdown>
        </FilterPillWrapper>

        {/* Priority filter */}
        <FilterPillWrapper active={!!filterPriority} onClear={() => setFilterPriority(null)}>
          <Dropdown
            trigger={
              <button className={`${pillBase} ${filterPriority ? pillActive : pillInactive}`}>
                {filterPriority ? (
                  <>
                    <PriorityIcon priority={filterPriority} className="w-3 h-3" />
                    <span>{PRIORITY_CONFIG[filterPriority].label}</span>
                  </>
                ) : (
                  <>
                    <span>Priority</span>
                    <ChevronDown className="w-3 h-3 opacity-50" />
                  </>
                )}
              </button>
            }
          >
            <div className="flex flex-col py-1 min-w-[160px]">
              {filterPriority && (
                <DropdownItem label="Clear filter" onClick={() => setFilterPriority(null)} />
              )}
              {(["urgent", "high", "medium", "low", "none"] as Priority[]).map(p => (
                <DropdownItem
                  key={p}
                  icon={<PriorityIcon priority={p} className="w-3.5 h-3.5" />}
                  label={PRIORITY_CONFIG[p].label}
                  active={filterPriority === p}
                  onClick={() => setFilterPriority(filterPriority === p ? null : p)}
                />
              ))}
            </div>
          </Dropdown>
        </FilterPillWrapper>

        {/* Assignee filter */}
        <FilterPillWrapper active={!!filterAssignee} onClear={() => setFilterAssignee(null)}>
          <Dropdown
            trigger={
              <button className={`${pillBase} ${filterAssignee ? pillActive : pillInactive}`}>
                {filterAssignee && assigneeUser ? (
                  <>
                    <Avatar user={assigneeUser} size={14} />
                    <span>{assigneeUser.name}</span>
                  </>
                ) : (
                  <>
                    <span>Assignee</span>
                    <ChevronDown className="w-3 h-3 opacity-50" />
                  </>
                )}
              </button>
            }
          >
            <div className="flex flex-col py-1 min-w-[160px]">
              {filterAssignee && (
                <DropdownItem label="Clear filter" onClick={() => setFilterAssignee(null)} />
              )}
              <DropdownItem
                label="Unassigned"
                active={filterAssignee === "unassigned"}
                onClick={() => setFilterAssignee(filterAssignee === "unassigned" ? null : "unassigned")}
              />
              {users.map(u => (
                <DropdownItem
                  key={u.id}
                  icon={<Avatar user={u} size={14} />}
                  label={u.name}
                  active={filterAssignee === u.id}
                  onClick={() => setFilterAssignee(filterAssignee === u.id ? null : u.id)}
                />
              ))}
            </div>
          </Dropdown>
        </FilterPillWrapper>

        {/* Clear all */}
        {hasAnyFilter && (
          <button
            onClick={clearAllFilters}
            className="flex items-center gap-1 text-[11px] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors shrink-0 ml-1 outline-none"
          >
            <X className="w-3 h-3" />
            Clear
          </button>
        )}
      </div>

      {/* Right: View toggle + Display */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setView('list')}
            title="List view (1)"
            className={`p-1 rounded transition-colors outline-none ${
              currentView === 'list'
                ? 'text-[var(--accent)] bg-[rgba(94,106,210,0.1)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
            }`}
          >
            <ListIcon className="w-[15px] h-[15px]" />
          </button>
          <button
            onClick={() => setView('board')}
            title="Board view (2)"
            className={`p-1 rounded transition-colors outline-none ${
              currentView === 'board'
                ? 'text-[var(--accent)] bg-[rgba(94,106,210,0.1)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
            }`}
          >
            <LayoutGrid className="w-[15px] h-[15px]" />
          </button>
        </div>

        <div className="w-[1px] h-[18px] bg-[var(--border-strong)]" />

        <button className="flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-[12px] font-medium transition-colors outline-none">
          <SlidersHorizontal className="w-[14px] h-[14px]" />
          Display
        </button>
      </div>
    </header>
  );
};
