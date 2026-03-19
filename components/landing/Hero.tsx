"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const ISSUE_GROUPS = [
  {
    label: "Backlog", count: 8, color: "#4B5563",
    issues: [
      { id: "ENG-2085", title: "Reduce UI flicker during autonomy...", labels: [], cycle: null },
      { id: "ENG-2094", title: "Add buffering for autonomy event streams", labels: [], cycle: null },
      { id: "ENG-2092", title: "Reduce startup delay caused by vehicle sync", labels: [], cycle: null },
      { id: "ENG-2200", title: "Fix delayed route updates during rerouting", labels: [], cycle: null },
    ],
  },
  {
    label: "Todo", count: 71, color: "#6B7280",
    issues: [
      { id: "ENG-926", title: "Remove UI inconsistencies", labels: ["Bug", "Design"], cycle: null },
      { id: "ENG-2088", title: "TypeError: Cannot read properties", labels: ["Bug"], cycle: null },
      { id: "ENG-924", title: "Upgrade to Claude Opus 4.5", labels: ["AI"], cycle: null },
      { id: "ENG-1882", title: "Optimize load times", labels: ["Performance"], cycle: null },
    ],
  },
  {
    label: "In Progress", count: 3, color: "#F59E0B",
    issues: [
      { id: "ENG-1487", title: "Remove contentData from GraphQL API", labels: [], cycle: "61039" },
      { id: "MKT-1028", title: "Launch page assets", labels: ["Design"], cycle: null },
      { id: "ENG-2187", title: "Prevent duplicate ride requests on poor...", labels: ["Bug"], cycle: "62048" },
    ],
  },
  {
    label: "Done", count: 53, color: "#10B981",
    issues: [
      { id: "ENG-2074", title: "Clean up deprecated APIs...", labels: ["API"], cycle: "61002" },
      { id: "ENG-1912", title: "Reduce latency in autonomy st...", labels: [], cycle: "61005" },
      { id: "ENG-1951", title: "Reduce ETA fluctuations durin...", labels: [], cycle: "61202" },
      { id: "ENG-1960", title: "Improve fallback messaging", labels: ["UI"], cycle: "61149" },
      { id: "ENG-1991", title: "Improve rider visibility into veh...", labels: [], cycle: null },
    ],
  },
];

const LABEL_COLORS: Record<string, string> = {
  Bug: "#ef4444", Design: "#8b5cf6", AI: "#06b6d4",
  Performance: "#f59e0b", API: "#6b7280", UI: "#3b82f6",
};

function IssueRow({ id, title, labels, cycle }: {
  id: string; title: string; labels: string[]; cycle: string | null;
}) {
  return (
    <div className="flex items-center h-[30px] px-4 gap-2.5 hover:bg-white/[0.025] cursor-pointer group border-b border-white/[0.03] last:border-b-0">
      <div className="w-2 h-2 rounded-full bg-white/10 shrink-0" />
      <span className="text-[11px] font-mono text-white/20 shrink-0 w-[60px]">{id}</span>
      <span className="text-[12px] text-white/55 flex-1 truncate">{title}</span>
      <div className="flex items-center gap-1 shrink-0">
        {labels.map(l => (
          <span key={l}
            className="text-[10px] px-1.5 py-0.5 rounded font-medium"
            style={{ color: LABEL_COLORS[l] + "cc", backgroundColor: LABEL_COLORS[l] + "18" }}
          >{l}</span>
        ))}
        {cycle && (
          <span className="text-[10px] text-white/15 font-mono">{cycle}</span>
        )}
      </div>
    </div>
  );
}

export const Hero = () => {
  return (
    <section className="relative w-full bg-[#000212] flex flex-col items-center justify-start pt-28 pb-0 overflow-hidden">
      {/* Aurora glow */}
      <div
        className="absolute top-[-60px] left-1/2 -translate-x-1/2 w-[900px] h-[500px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(94,106,210,0.15) 0%, transparent 100%)" }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6 w-full max-w-[900px]">
        {/* Announcement pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            href="#"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[13px] hover:bg-white/[0.07] hover:border-white/[0.14] transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#5e6ad2] shrink-0" />
            <span className="text-white/50">Linear Diffs</span>
            <span className="text-white/20 mx-0.5">—</span>
            <span className="text-white/40">Structural code review</span>
            <span className="ml-1 text-[11px] text-white/30 border border-white/[0.12] rounded px-1.5 py-0.5 leading-none">Beta</span>
          </Link>
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-semibold leading-[1.04] tracking-[-0.04em] text-[#F4F4F5] max-w-[760px] mb-6"
          style={{ fontSize: "clamp(44px, 6vw, 76px)" }}
        >
          The product development system for teams and agents
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18 }}
          className="text-[17px] text-[#71717A] max-w-[500px] mb-10 leading-relaxed"
        >
          Purpose-built for planning and building products.
          Designed for the AI era.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.26 }}
          className="flex items-center gap-4 mb-24"
        >
          <Link
            href="/app/t1/issues"
            className="h-[40px] px-6 bg-white hover:bg-white/90 text-[#000212] text-[14px] font-medium rounded-full transition-colors flex items-center"
          >
            Get started
          </Link>
          <Link
            href="#"
            className="h-[40px] px-4 text-white/45 hover:text-white/80 text-[14px] font-medium transition-colors flex items-center"
          >
            Read the docs →
          </Link>
        </motion.div>
      </div>

      {/* App mockup */}
      <motion.div
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[1120px] mx-auto px-4 md:px-6"
      >
        <div
          className="relative w-full rounded-t-[16px] border border-white/[0.07] border-b-0 overflow-hidden"
          style={{
            background: "#0D0E12",
            boxShadow: "0 -4px 80px rgba(94,106,210,0.06), 0 0 0 1px rgba(255,255,255,0.03)",
          }}
        >
          {/* Window chrome */}
          <div className="flex items-center gap-1.5 px-4 h-[40px] border-b border-white/[0.04] bg-[#0A0B0F]">
            <div className="w-[11px] h-[11px] rounded-full bg-[#FF5F57]" />
            <div className="w-[11px] h-[11px] rounded-full bg-[#FEBC2E]" />
            <div className="w-[11px] h-[11px] rounded-full bg-[#28C840]" />
            <div className="flex-1 flex justify-center">
              <div className="w-[240px] h-[22px] bg-white/[0.04] rounded flex items-center justify-center">
                <span className="text-[11px] text-white/20 font-mono">linear.app</span>
              </div>
            </div>
          </div>

          {/* App layout */}
          <div className="flex" style={{ height: "min(560px, 55vw)" }}>
            {/* Sidebar */}
            <div className="w-[200px] shrink-0 border-r border-white/[0.04] bg-[#09090E] hidden md:flex flex-col p-2.5 gap-0.5">
              <div className="flex items-center gap-2 px-2 py-1.5 mb-1.5">
                <div className="w-[18px] h-[18px] rounded bg-[#5e6ad2] flex items-center justify-center text-[9px] font-bold text-white shrink-0">L</div>
                <span className="text-[12px] font-semibold text-white/70">Linear</span>
              </div>
              {[
                { label: "Inbox", active: false },
                { label: "My Issues", active: false },
                { label: "Reviews", active: false },
                { label: "Pulse", active: false },
              ].map(item => (
                <div key={item.label} className={`flex items-center gap-2 px-2 py-1.5 rounded text-[12px] ${item.active ? "bg-white/[0.07] text-white/80" : "text-white/25 hover:text-white/40 hover:bg-white/[0.03]"}`}>
                  <div className="w-3 h-3 rounded-sm bg-white/[0.07] shrink-0" />
                  {item.label}
                </div>
              ))}
              <div className="mt-2 pt-2 border-t border-white/[0.04]">
                <div className="px-2 py-1 text-[10px] uppercase tracking-wider text-white/15 mb-1">ENG</div>
                {["Issues", "Active", "Backlog", "Board", "Cycles"].map(item => (
                  <div key={item} className={`flex items-center gap-2 px-2 py-1.5 rounded text-[12px] cursor-pointer ${item === "Issues" ? "bg-white/[0.06] text-white/70" : "text-white/20 hover:text-white/40"}`}>
                    <div className="w-3 h-3 rounded-sm bg-white/[0.05] shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Main content */}
            <div className="flex-1 overflow-hidden flex flex-col bg-[#0D0E12]">
              {/* Topbar */}
              <div className="flex items-center px-4 h-[38px] border-b border-white/[0.04] shrink-0">
                <span className="text-[12px] font-medium text-white/50">All Issues</span>
                <div className="ml-auto flex items-center gap-2">
                  <div className="text-[11px] text-white/20 bg-white/[0.03] border border-white/[0.05] rounded px-2 h-5 flex items-center">Filters</div>
                  <div className="text-[11px] text-white/20 bg-white/[0.03] border border-white/[0.05] rounded px-2 h-5 flex items-center">Group</div>
                  <div className="text-[11px] text-[#5e6ad2] bg-[#5e6ad2]/10 border border-[#5e6ad2]/20 rounded px-2 h-5 flex items-center">+ New issue</div>
                </div>
              </div>

              {/* Issue list */}
              <div className="flex-1 overflow-y-auto">
                {ISSUE_GROUPS.map(group => (
                  <div key={group.label}>
                    <div className="flex items-center gap-2 px-4 py-2 sticky top-0 bg-[#0D0E12]/95 backdrop-blur-sm">
                      <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: group.color }} />
                      <span className="text-[12px] font-medium text-white/40">{group.label}</span>
                      <span className="text-[11px] text-white/20">{group.count}</span>
                    </div>
                    {group.issues.map(issue => (
                      <IssueRow key={issue.id} {...issue} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom fade-out */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[45%] pointer-events-none"
            style={{ background: "linear-gradient(to top, #000212 0%, #000212 10%, transparent 100%)" }}
          />
        </div>
      </motion.div>
    </section>
  );
};
