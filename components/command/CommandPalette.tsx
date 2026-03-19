"use client";

import { useAppStore } from "@/lib/store";
import { Modal } from "@/components/ui/Modal";
import { Search, Plus, LayoutGrid, List, Moon, Sun, Layers, RotateCcw } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { PriorityIcon } from "@/components/issues/PriorityIcon";
import { StatusIcon } from "@/components/issues/StatusIcon";

export const CommandPalette = () => {
  const { 
    isCommandPaletteOpen, toggleCommandPalette, issues, 
    openCreateModal, setView, toggleDarkMode, darkMode,
    selectIssue 
  } = useAppStore();
  const [search, setSearch] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isCommandPaletteOpen && inputRef.current) {
      setSearch("");
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isCommandPaletteOpen]);

  const filteredIssues = search 
    ? issues.filter(i => 
        i.title.toLowerCase().includes(search.toLowerCase()) || 
        i.identifier.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  return (
    <Modal isOpen={isCommandPaletteOpen} onClose={toggleCommandPalette}>
      <div className="flex flex-col w-full text-[var(--text-primary)]">
        <div className="flex items-center px-4 py-3 border-b border-[var(--border)]">
          <Search className="w-4 h-4 text-[var(--text-tertiary)] mr-3 shrink-0" />
          <input 
            ref={inputRef}
            type="text"
            placeholder="Search issues, commands..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-[15px] placeholder-[var(--text-tertiary)] font-inter"
          />
        </div>

        <div className="flex-1 overflow-y-auto max-h-[380px] py-2">
          {search && filteredIssues.length > 0 && (
            <div className="mb-2">
              <div className="px-4 py-1.5 text-[11px] font-medium text-[var(--text-tertiary)] uppercase tracking-wider bg-[var(--bg-surface-2)]">
                Issues
              </div>
              {filteredIssues.map(issue => (
                <button
                  key={issue.id}
                  onClick={() => {
                    selectIssue(issue.id);
                    toggleCommandPalette();
                  }}
                  className="w-full flex items-center px-4 py-2 hover:bg-[var(--bg-hover)] text-left outline-none"
                >
                  <PriorityIcon priority={issue.priority} className="w-4 h-4 mr-3 shrink-0" />
                  <span className="text-[12px] font-mono text-[var(--text-tertiary)] mr-3">{issue.identifier}</span>
                  <span className="text-[13px] font-medium truncate flex-1 pr-4">{issue.title}</span>
                  <StatusIcon status={issue.status} className="w-4 h-4 shrink-0 px-2" />
                </button>
              ))}
            </div>
          )}

          {(!search || "create new issue".includes(search.toLowerCase())) && (
            <div className="mb-2">
              <div className="px-4 py-1.5 text-[11px] font-medium text-[var(--text-tertiary)] uppercase tracking-wider bg-[var(--bg-surface-2)]">
                Actions
              </div>
              <ActionRow 
                icon={<Plus className="w-4 h-4 text-[var(--text-secondary)]" />}
                label="Create new issue"
                shortcut="C"
                onClick={() => { toggleCommandPalette(); openCreateModal(); }}
              />
              <ActionRow 
                icon={<LayoutGrid className="w-4 h-4 text-[var(--text-secondary)]" />}
                label="Switch to Board view"
                shortcut="2"
                onClick={() => { toggleCommandPalette(); setView("board"); }}
              />
              <ActionRow 
                icon={<List className="w-4 h-4 text-[var(--text-secondary)]" />}
                label="Switch to List view"
                shortcut="1"
                onClick={() => { toggleCommandPalette(); setView("list"); }}
              />
              <ActionRow 
                icon={darkMode ? <Sun className="w-4 h-4 text-[var(--text-secondary)]" /> : <Moon className="w-4 h-4 text-[var(--text-secondary)]" />}
                label={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                onClick={() => { toggleCommandPalette(); toggleDarkMode(); }}
              />
            </div>
          )}

          {!search && (
            <div className="mb-2">
              <div className="px-4 py-1.5 text-[11px] font-medium text-[var(--text-tertiary)] uppercase tracking-wider bg-[var(--bg-surface-2)]">
                Navigation
              </div>
              <ActionRow 
                icon={<Layers className="w-4 h-4 text-[var(--text-secondary)]" />}
                label="Go to Issues"
                onClick={() => { toggleCommandPalette(); setView("list"); }}
              />
              <ActionRow 
                icon={<LayoutGrid className="w-4 h-4 text-[var(--text-secondary)]" />}
                label="Go to Board"
                onClick={() => { toggleCommandPalette(); setView("board"); }}
              />
              <ActionRow 
                icon={<RotateCcw className="w-4 h-4 text-[var(--text-secondary)]" />}
                label="Go to Cycles"
                onClick={() => { toggleCommandPalette(); }}
              />
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};

const ActionRow = ({ icon, label, shortcut, onClick }: { icon: React.ReactNode, label: string, shortcut?: string, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center px-4 h-[36px] hover:bg-[var(--bg-hover)] text-left outline-none transition-colors"
  >
    <div className="flex items-center justify-center w-5 mr-2 shrink-0">
      {icon}
    </div>
    <span className="text-[13px] font-medium flex-1 truncate">{label}</span>
    {shortcut && (
      <span className="text-[11px] font-medium text-[var(--text-tertiary)] bg-[var(--bg-surface-2)] border border-[var(--border)] px-1.5 py-0.5 rounded ml-3">
        {shortcut}
      </span>
    )}
  </button>
);
