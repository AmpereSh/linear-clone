"use client";

import { useAppStore } from "@/lib/store";
import { CycleCard } from "@/components/cycles/CycleCard";
import { CreateCycleModal } from "@/components/cycles/CreateCycleModal";
import { Cycle } from "@/lib/types";
import { Plus, RotateCcw, Zap, CheckCircle2, CalendarDays } from "lucide-react";
import { motion } from "framer-motion";

function EmptyState({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-[var(--text-tertiary)]">
      <RotateCcw className="w-8 h-8 mb-3 opacity-30" />
      <p className="text-[13px]">No {label.toLowerCase()} cycles</p>
    </div>
  );
}

function SectionHeader({
  icon, title, count
}: {
  icon: React.ReactNode; title: string; count: number;
}) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      <div className="text-[var(--text-tertiary)]">{icon}</div>
      <h2 className="text-[13px] font-semibold text-[var(--text-primary)] uppercase tracking-wider">{title}</h2>
      <span className="text-[11px] text-[var(--text-tertiary)] bg-[var(--bg-surface-2)] px-1.5 py-0.5 rounded-full font-medium">
        {count}
      </span>
    </div>
  );
}

export default function CyclesPage() {
  const { cycles, issues, openCreateCycleModal } = useAppStore();

  const activeCycles = cycles.filter(c => c.status === "active");
  const upcomingCycles = cycles.filter(c => c.status === "upcoming");
  const completedCycles = cycles.filter(c => c.status === "completed");

  // Overall velocity stats for active cycle
  const activeIssues = activeCycles.flatMap(c => issues.filter(i => i.cycleId === c.id));
  const activeDone = activeIssues.filter(i => i.status === "done").length;
  const activeTotal = activeIssues.length;
  const activePct = activeTotal > 0 ? Math.round((activeDone / activeTotal) * 100) : 0;

  const totalIssues = issues.filter(i => i.cycleId !== null).length;

  return (
    <>
      <div className="flex-1 overflow-y-auto h-[calc(100vh-44px)]">
        {/* Page header */}
        <div className="flex items-center justify-between px-8 pt-8 pb-6 border-b border-[var(--border)]">
          <div>
            <h1 className="text-[20px] font-semibold text-[var(--text-primary)] flex items-center gap-2.5">
              <RotateCcw className="w-5 h-5 text-[var(--accent)]" />
              Cycles
            </h1>
            <p className="text-[13px] text-[var(--text-tertiary)] mt-1">
              Plan sprints and track team velocity across iterations.
            </p>
          </div>
          <button
            onClick={openCreateCycleModal}
            className="flex items-center gap-2 px-4 h-[34px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[13px] font-medium rounded-[6px] transition-colors outline-none"
          >
            <Plus className="w-4 h-4" />
            New cycle
          </button>
        </div>

        {/* Stats bar */}
        {cycles.length > 0 && (
          <div className="flex items-center gap-6 px-8 py-4 bg-[var(--bg-surface)] border-b border-[var(--border)]">
            <StatPill
              label="Active cycles"
              value={activeCycles.length}
              icon={<Zap className="w-3.5 h-3.5 text-[var(--accent)]" />}
            />
            <StatPill
              label="Issues in cycles"
              value={totalIssues}
              icon={<CalendarDays className="w-3.5 h-3.5 text-[var(--text-tertiary)]" />}
            />
            {activeCycles.length > 0 && (
              <StatPill
                label="Active progress"
                value={`${activeDone}/${activeTotal}`}
                sub={`${activePct}%`}
                icon={<CheckCircle2 className="w-3.5 h-3.5 text-green-400" />}
              />
            )}
            <StatPill
              label="Completed cycles"
              value={completedCycles.length}
              icon={<CheckCircle2 className="w-3.5 h-3.5 text-[var(--text-tertiary)]" />}
            />
          </div>
        )}

        <div className="px-8 py-8 flex flex-col gap-12 max-w-[960px]">

          {/* Active */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <SectionHeader
              icon={<Zap className="w-4 h-4" />}
              title="Active"
              count={activeCycles.length}
            />
            {activeCycles.length === 0 ? (
              <EmptyState label="Active" />
            ) : (
              <div className="flex flex-col gap-3 group">
                {activeCycles.map(c => <CycleCard key={c.id} cycle={c} />)}
              </div>
            )}
          </motion.section>

          {/* Upcoming */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
          >
            <SectionHeader
              icon={<CalendarDays className="w-4 h-4" />}
              title="Upcoming"
              count={upcomingCycles.length}
            />
            {upcomingCycles.length === 0 ? (
              <EmptyState label="Upcoming" />
            ) : (
              <div className="flex flex-col gap-3 group">
                {upcomingCycles.map(c => <CycleCard key={c.id} cycle={c} />)}
              </div>
            )}
          </motion.section>

          {/* Completed */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <SectionHeader
              icon={<CheckCircle2 className="w-4 h-4" />}
              title="Completed"
              count={completedCycles.length}
            />
            {completedCycles.length === 0 ? (
              <EmptyState label="Completed" />
            ) : (
              <div className="flex flex-col gap-3 group">
                {completedCycles.map(c => <CycleCard key={c.id} cycle={c} />)}
              </div>
            )}
          </motion.section>

          {/* Empty state — no cycles at all */}
          {cycles.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <RotateCcw className="w-12 h-12 mb-4 text-[var(--text-tertiary)] opacity-30" />
              <h3 className="text-[16px] font-semibold text-[var(--text-primary)] mb-2">No cycles yet</h3>
              <p className="text-[13px] text-[var(--text-tertiary)] max-w-[320px] mb-6">
                Cycles help you plan sprints, track progress, and ship consistently. Create your first cycle to get started.
              </p>
              <button
                onClick={openCreateCycleModal}
                className="flex items-center gap-2 px-4 h-[34px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[13px] font-medium rounded-[6px] transition-colors"
              >
                <Plus className="w-4 h-4" />
                Create first cycle
              </button>
            </div>
          )}
        </div>
      </div>

      <CreateCycleModal />
    </>
  );
}

function StatPill({ label, value, sub, icon }: {
  label: string; value: string | number; sub?: string; icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2.5">
      {icon}
      <div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-[15px] font-semibold text-[var(--text-primary)]">{value}</span>
          {sub && <span className="text-[12px] text-[var(--text-tertiary)]">{sub}</span>}
        </div>
        <span className="text-[11px] text-[var(--text-tertiary)]">{label}</span>
      </div>
    </div>
  );
}
