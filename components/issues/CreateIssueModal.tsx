"use client";

import { useAppStore } from "@/lib/store";
import { useIssues } from "@/hooks/useIssues";
import { Modal } from "@/components/ui/Modal";
import { useState, useEffect } from "react";
import { Status, Priority } from "@/lib/types";
import { Dropdown, DropdownItem } from "@/components/ui/Dropdown";
import { StatusIcon } from "./StatusIcon";
import { PriorityIcon } from "./PriorityIcon";
import { Avatar } from "@/components/ui/Avatar";
import { STATUS_CONFIG, PRIORITY_CONFIG, STATUS_ORDER } from "@/lib/constants";
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';

export const CreateIssueModal = () => {
  const { isCreateModalOpen, closeCreateModal, filterStatus, users, selectIssue } = useAppStore();
  const { createIssue } = useIssues();
  
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<Status>("todo");
  const [priority, setPriority] = useState<Priority>("none");
  const [assigneeId, setAssigneeId] = useState<string | null>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Add description... (optional)',
        emptyEditorClass: 'is-editor-empty',
      }),
    ],
    content: '',
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: 'prose prose-sm prose-invert focus:outline-none min-h-[80px] px-5 py-2 text-[13px] text-[var(--text-primary)]',
      },
    },
  });

  // reset on open
  useEffect(() => {
    if (isCreateModalOpen) {
      setTitle("");
      setStatus(filterStatus || "todo");
      setPriority("none");
      setAssigneeId(null);
      setTimeout(() => editor?.commands.setContent(""), 10);
    }
  }, [isCreateModalOpen, filterStatus, editor]);

  const handleSubmit = async () => {
    if (!title.trim()) return;
    const newId = await createIssue({
      title: title.trim(),
      description: editor?.getHTML() || "",
      status,
      priority,
      assigneeId,
      labelIds: [],
      cycleId: null,
      dueDate: null,
    });
    closeCreateModal();
    if (newId) selectIssue(newId);
  };

  const statusConfig = STATUS_CONFIG[status];
  const assignee = users.find(u => u.id === assigneeId);

  return (
    <Modal isOpen={isCreateModalOpen} onClose={closeCreateModal}>
      <div className="flex flex-col w-full">
        <input 
          autoFocus
          type="text"
          placeholder="Issue title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
          className="w-full bg-transparent px-5 py-4 text-[16px] font-medium text-[var(--text-primary)] placeholder-[var(--text-tertiary)] outline-none"
        />
        
        <div className="flex-1 w-full border-b border-[var(--border)] overflow-y-auto max-h-[40vh]">
          <EditorContent editor={editor} />
        </div>

        <div className="flex items-center gap-2 px-4 py-2.5 bg-[var(--bg-surface)]">
          <Dropdown
            trigger={
              <button className="flex items-center gap-1.5 px-2 h-[24px] border border-[var(--border)] rounded-[4px] text-[12px] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] transition-colors outline-none">
                <StatusIcon status={status} className="w-3.5 h-3.5" />
                <span>{statusConfig.label}</span>
              </button>
            }
          >
            <div className="flex flex-col py-1 min-w-[140px]">
              {STATUS_ORDER.map(s => (
                <DropdownItem 
                  key={s} 
                  icon={<StatusIcon status={s} className="w-3.5 h-3.5" />} 
                  label={STATUS_CONFIG[s].label} 
                  active={status === s}
                  onClick={() => setStatus(s)} 
                />
              ))}
            </div>
          </Dropdown>

          <Dropdown
            trigger={
              <button className="flex items-center gap-1.5 px-2 h-[24px] border border-[var(--border)] rounded-[4px] text-[12px] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] transition-colors outline-none">
                <PriorityIcon priority={priority} className="w-3.5 h-3.5" />
                <span className="capitalize">{priority}</span>
              </button>
            }
          >
            <div className="flex flex-col py-1 min-w-[140px]">
              {(["urgent", "high", "medium", "low", "none"] as Priority[]).map(p => (
                <DropdownItem 
                  key={p} 
                  icon={<PriorityIcon priority={p} className="w-3.5 h-3.5" />} 
                  label={PRIORITY_CONFIG[p].label} 
                  active={priority === p}
                  onClick={() => setPriority(p)} 
                />
              ))}
            </div>
          </Dropdown>

          <Dropdown
            trigger={
              <button className="flex items-center gap-1.5 px-2 h-[24px] border border-[var(--border)] rounded-[4px] text-[12px] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] transition-colors outline-none">
                {assignee ? <Avatar user={assignee} size={14} /> : <div className="w-3.5 h-3.5 border border-dashed rounded-full border-[var(--text-tertiary)]" />}
                <span>{assignee ? "Assignee" : "Assignee"}</span>
              </button>
            }
          >
            <div className="flex flex-col py-1 min-w-[140px]">
              <DropdownItem 
                label="Unassigned" 
                active={assigneeId === null}
                onClick={() => setAssigneeId(null)} 
              />
              {users.map(u => (
                <DropdownItem 
                  key={u.id} 
                  icon={<Avatar user={u} size={14} />} 
                  label={u.name} 
                  active={assigneeId === u.id}
                  onClick={() => setAssigneeId(u.id)} 
                />
              ))}
            </div>
          </Dropdown>

          <div className="ml-auto flex items-center gap-2">
            <button 
              onClick={closeCreateModal}
              className="px-3 h-[28px] text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors outline-none"
            >
              Cancel
            </button>
            <button 
              onClick={handleSubmit}
              disabled={!title.trim()}
              className="px-3.5 h-[28px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-50 disabled:cursor-not-allowed text-white text-[13px] font-medium rounded-[6px] transition-colors outline-none"
            >
              Create issue
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
