"use client";

import { useAppStore } from "@/lib/store";
import { Modal } from "@/components/ui/Modal";
import { useState, useEffect } from "react";

export const CreateCycleModal = () => {
  const { isCreateCycleModalOpen, closeCreateCycleModal, addCycle, cycles } = useAppStore();

  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [description, setDescription] = useState("");

  // Auto-fill sensible defaults when modal opens
  useEffect(() => {
    if (isCreateCycleModalOpen) {
      const nextNum = Math.max(...cycles.map(c => c.number), 0) + 1;
      setName(`Cycle ${nextNum}`);
      setDescription("");

      // Default: start today, end in 2 weeks
      const today = new Date();
      const fmt = (d: Date) => d.toISOString().split("T")[0];
      const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);
      setStartDate(fmt(today));
      setEndDate(fmt(addDays(today, 13)));
    }
  }, [isCreateCycleModalOpen, cycles]);

  const handleSubmit = () => {
    if (!name.trim() || !startDate || !endDate) return;

    const start = new Date(startDate);
    const end = new Date(endDate);
    const now = new Date();

    let status: "active" | "upcoming" | "completed" = "upcoming";
    if (end < now) status = "completed";
    else if (start <= now) status = "active";

    const nextNum = Math.max(...cycles.map(c => c.number), 0) + 1;

    addCycle({
      name: name.trim(),
      number: nextNum,
      startDate,
      endDate,
      status,
      description: description.trim(),
    });

    closeCreateCycleModal();
  };

  const isValid = name.trim() && startDate && endDate && new Date(endDate) >= new Date(startDate);

  return (
    <Modal isOpen={isCreateCycleModalOpen} onClose={closeCreateCycleModal}>
      <div className="flex flex-col w-full min-w-[480px]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[var(--border)]">
          <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">Create cycle</h2>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-5 px-5 py-5">
          {/* Name */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-medium text-[var(--text-secondary)]">Name</label>
            <input
              autoFocus
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Cycle name"
              className="w-full bg-[var(--bg-input)] border border-[var(--border)] rounded-[6px] px-3 h-[34px] text-[13px] text-[var(--text-primary)] placeholder-[var(--text-tertiary)] outline-none focus:border-[var(--accent)] transition-colors"
            />
          </div>

          {/* Date range */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-medium text-[var(--text-secondary)]">Start date</label>
              <input
                type="date"
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                className="w-full bg-[var(--bg-input)] border border-[var(--border)] rounded-[6px] px-3 h-[34px] text-[13px] text-[var(--text-primary)] outline-none focus:border-[var(--accent)] transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-medium text-[var(--text-secondary)]">End date</label>
              <input
                type="date"
                value={endDate}
                min={startDate}
                onChange={e => setEndDate(e.target.value)}
                className="w-full bg-[var(--bg-input)] border border-[var(--border)] rounded-[6px] px-3 h-[34px] text-[13px] text-[var(--text-primary)] outline-none focus:border-[var(--accent)] transition-colors"
              />
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-medium text-[var(--text-secondary)]">Description <span className="text-[var(--text-tertiary)] font-normal">(optional)</span></label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="What's the focus of this cycle?"
              rows={3}
              className="w-full bg-[var(--bg-input)] border border-[var(--border)] rounded-[6px] px-3 py-2 text-[13px] text-[var(--text-primary)] placeholder-[var(--text-tertiary)] outline-none focus:border-[var(--accent)] transition-colors resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-5 py-3 bg-[var(--bg-surface)] border-t border-[var(--border)]">
          <button
            onClick={closeCreateCycleModal}
            className="px-3 h-[30px] text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors outline-none"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!isValid}
            className="px-4 h-[30px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-40 disabled:cursor-not-allowed text-white text-[13px] font-medium rounded-[6px] transition-colors outline-none"
          >
            Create cycle
          </button>
        </div>
      </div>
    </Modal>
  );
};
