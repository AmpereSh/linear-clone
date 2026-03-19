"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

interface FeatureSectionProps {
  number: string;
  sectionKey: string;
  headline: [string, string];
  subtext: string;
  linkHref: string;
  mockup: React.ReactNode;
  subFeatures: string[];
}

export function FeatureSection({
  number,
  sectionKey,
  headline,
  subtext,
  linkHref,
  mockup,
  subFeatures,
}: FeatureSectionProps) {
  return (
    <section className="w-full bg-[#000212] py-24 px-6 border-t border-white/[0.04]">
      <div className="max-w-[1200px] mx-auto">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h2
            className="font-semibold tracking-[-0.03em] leading-[1.06] mb-5"
            style={{ fontSize: "clamp(36px, 4.5vw, 54px)" }}
          >
            <span className="text-white">{headline[0]}</span>
            <br />
            <span className="text-white/50">{headline[1]}</span>
          </h2>

          <div className="flex flex-col sm:flex-row sm:items-end gap-6 sm:gap-12">
            <p className="text-[16px] text-white/40 max-w-[500px] leading-relaxed">
              {subtext}
            </p>
            {/* Section number tag — matches "1.0Intake→" format */}
            <Link
              href={linkHref}
              className="inline-flex items-center gap-0 text-[13px] text-white/30 hover:text-white/60 transition-colors shrink-0 font-medium"
            >
              <span className="font-mono text-white/20">{number}</span>
              <span className="text-[#5e6ad2] mx-0.5">{sectionKey}</span>
              <span className="text-white/20">→</span>
            </Link>
          </div>
        </motion.div>

        {/* Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="w-full bg-[#0D0E12] border border-white/[0.06] rounded-2xl overflow-hidden mb-6"
          style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.03), 0 32px 80px rgba(0,0,0,0.5)" }}
        >
          {mockup}
        </motion.div>

        {/* Sub-feature chips */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap gap-2"
        >
          {subFeatures.map((f) => (
            <button
              key={f}
              className="inline-flex items-center px-3 py-1.5 bg-white/[0.03] border border-white/[0.06] rounded-full text-[12px] text-white/35 hover:text-white/60 hover:border-white/[0.12] hover:bg-white/[0.05] transition-all"
            >
              {f}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────── */
/*  MOCKUP: INTAKE                          */
/* ──────────────────────────────────────── */

const LABEL_COLORS: Record<string, { bg: string; text: string }> = {
  Bug:         { bg: "#ef444418", text: "#ef4444cc" },
  Design:      { bg: "#8b5cf618", text: "#8b5cf6cc" },
  AI:          { bg: "#06b6d418", text: "#06b6d4cc" },
  Performance: { bg: "#f59e0b18", text: "#f59e0bcc" },
};

const INTAKE_GROUPS = [
  {
    label: "Backlog", count: 8, color: "#4B5563",
    issues: [
      { id: "ENG-2085", title: "Reduce UI flicker during autonomy...", labels: [] },
      { id: "ENG-2094", title: "Add buffering for autonomy event streams", labels: [] },
      { id: "ENG-2092", title: "Reduce startup delay caused by vehicle sync", labels: [] },
      { id: "ENG-2200", title: "Fix delayed route updates during rerouting", labels: [] },
    ],
  },
  {
    label: "Todo", count: 71, color: "#6B7280",
    issues: [
      { id: "ENG-926",  title: "Remove UI inconsistencies",        labels: ["Bug", "Design"] },
      { id: "ENG-2088", title: "TypeError: Cannot read properties", labels: ["Bug"] },
      { id: "ENG-924",  title: "Upgrade to Claude Opus 4.5",       labels: ["AI"] },
      { id: "ENG-1882", title: "Optimize load times",              labels: ["Performance"] },
    ],
  },
  {
    label: "In Progress", count: 3, color: "#F59E0B",
    issues: [
      { id: "ENG-1487", title: "Remove contentData from GraphQL API", labels: [] },
      { id: "MKT-1028", title: "Launch page assets",                  labels: ["Design"] },
      { id: "ENG-2187", title: "Prevent duplicate ride requests on poor...", labels: ["Bug"] },
    ],
  },
  {
    label: "Done", count: 53, color: "#10B981",
    issues: [
      { id: "ENG-2074", title: "Clean up deprecated APIs...",       labels: [] },
      { id: "ENG-1912", title: "Reduce latency in autonomy st...",  labels: [] },
      { id: "ENG-1951", title: "Reduce ETA fluctuations durin...",  labels: [] },
      { id: "ENG-1960", title: "Improve fallback messaging",        labels: [] },
      { id: "ENG-1991", title: "Improve rider visibility into veh...", labels: [] },
    ],
  },
];

const slackThread = [
  { user: "lena",    text: "Anyone else noticing the iOS app feels slow to open if you haven't used it in a bit?" },
  { user: "didier",  text: "Yea, we're still blocking initial render on a full vehicle_state sync every time..." },
  { user: "andreas", text: "Feels like we could render sooner and load the rest in the background. Probably also worth tracking startup timing!" },
];

const userColors: Record<string, string> = {
  lena: "#5e6ad2", didier: "#10b981", andreas: "#f59e0b",
};

export function IntakeMockup() {
  return (
    <div className="p-0 overflow-x-auto">
      {/* Issue list */}
      <table className="w-full">
        <tbody>
          {INTAKE_GROUPS.map(group => (
            <React.Fragment key={group.label}>
              <tr>
                <td colSpan={4} className="px-4 py-2 bg-[#0D0E12]">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: group.color }} />
                    <span className="text-[12px] font-medium text-white/40">{group.label}</span>
                    <span className="text-[11px] text-white/20">{group.count}</span>
                  </div>
                </td>
              </tr>
              {group.issues.map(issue => (
                <tr key={issue.id} className="border-b border-white/[0.03] hover:bg-white/[0.02] cursor-pointer">
                  <td className="pl-4 pr-2 py-[7px] w-4">
                    <div className="w-3 h-3 rounded-full border border-white/10" />
                  </td>
                  <td className="pr-3 py-[7px] w-[72px]">
                    <span className="text-[11px] font-mono text-white/20">{issue.id}</span>
                  </td>
                  <td className="py-[7px] pr-3">
                    <span className="text-[12px] text-white/55">{issue.title}</span>
                  </td>
                  <td className="pr-4 py-[7px]">
                    <div className="flex items-center gap-1">
                      {issue.labels.map(l => (
                        <span key={l}
                          className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                          style={{ color: LABEL_COLORS[l]?.text ?? "#aaa", backgroundColor: LABEL_COLORS[l]?.bg ?? "#aaa1" }}
                        >{l}</span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>

      {/* Slack thread */}
      <div className="border-t border-white/[0.05] px-4 py-4 mt-1">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-3 h-3 bg-[#4A154B] rounded flex items-center justify-center shrink-0">
            <span className="text-[7px] text-white font-bold">#</span>
          </div>
          <span className="text-[11px] text-white/25">Thread in <span className="text-white/40">#feedback</span></span>
        </div>
        <div className="flex flex-col gap-3">
          {slackThread.map(msg => (
            <div key={msg.user} className="flex gap-2.5">
              <div
                className="w-5 h-5 rounded flex items-center justify-center text-[9px] font-bold text-white shrink-0"
                style={{ backgroundColor: userColors[msg.user] + "60" }}
              >
                {msg.user[0].toUpperCase()}
              </div>
              <div>
                <span className="text-[11px] font-semibold text-white/50 mr-1.5">{msg.user}</span>
                <span className="text-[11px] text-white/30">{msg.text}</span>
              </div>
            </div>
          ))}

          {/* @Linear AI command */}
          <div className="flex gap-2.5 mt-1">
            <div className="w-5 h-5 rounded bg-[#5e6ad2] flex items-center justify-center text-[8px] font-bold text-white shrink-0">L</div>
            <div className="flex-1 bg-white/[0.04] border border-white/[0.07] rounded-lg px-3 py-1.5">
              <span className="text-[11px] text-[#5e6ad2]">@Linear</span>
              <span className="text-[11px] text-white/40"> create issues urgent issues and assign to me</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────── */
/*  MOCKUP: PLAN                            */
/* ──────────────────────────────────────── */

const MONTHS = ["FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP"];
const WEEKS: Record<string, string[]> = {
  FEB: ["2","9","16","23"],
  MAR: ["2","9","16","23","30"],
  APR: ["6","13","20","27"],
  MAY: ["4","11","18","25"],
  JUN: ["1","8","15","22","29"],
  JUL: ["6","13","20","27"],
  AUG: ["3","10","17","24","31"],
  SEP: ["7","14","21","28"],
};

const GANTT_BARS = [
  {
    name: "UI Refresh",
    color: "#5e6ad2",
    phases: [
      { label: "Core screens", start: 1, end: 5 },
      { label: "Polish", start: 5, end: 9 },
    ],
    startCol: 1, endCol: 9,
  },
  {
    name: "Split fares",
    color: "#3b82f6",
    phases: [
      { label: "Internal", start: 6, end: 12 },
      { label: "Public Beta", start: 12, end: 18 },
    ],
    startCol: 6, endCol: 18,
  },
  {
    name: "Autonomy status clarity",
    color: "#10b981",
    phases: [
      { label: "Alpha", start: 10, end: 20 },
      { label: "GA", start: 20, end: 26 },
    ],
    startCol: 10, endCol: 26,
  },
];

const INITIATIVES = [
  { name: "Core Product", count: 99 },
  { name: "Infra stability", count: 28 },
  { name: "Autonomous systems", count: 16 },
  { name: "Mobile apps", count: 8 },
  { name: "APAC Expansion", count: 21 },
  { name: "Japan Launch", count: 12 },
  { name: "Customer-driven priorities", count: 9 },
];

export function PlanMockup() {
  const totalWeeks = Object.values(WEEKS).reduce((s, w) => s + w.length, 0);

  return (
    <div className="p-0 overflow-x-auto">
      <div className="min-w-[700px]">
        {/* Month headers */}
        <div className="flex border-b border-white/[0.04]">
          <div className="w-[140px] shrink-0" />
          {MONTHS.map(m => (
            <div key={m}
              className="flex-1 text-center py-2 text-[10px] font-medium text-white/20 tracking-wider border-l border-white/[0.03]"
              style={{ minWidth: `${WEEKS[m].length * 28}px`, maxWidth: `${WEEKS[m].length * 28}px` }}
            >
              {m}
            </div>
          ))}
        </div>

        {/* Week numbers row */}
        <div className="flex border-b border-white/[0.03]">
          <div className="w-[140px] shrink-0" />
          {MONTHS.map(m => WEEKS[m].map(w => (
            <div key={`${m}-${w}`}
              className="w-[28px] text-center py-1 text-[9px] text-white/10"
            >{w}</div>
          )))}
        </div>

        {/* Gantt rows */}
        {GANTT_BARS.map(bar => (
          <div key={bar.name} className="flex items-center border-b border-white/[0.03] h-[36px]">
            <div className="w-[140px] shrink-0 px-3 text-[12px] text-white/40 truncate">{bar.name}</div>
            <div className="relative flex-1 h-full flex items-center">
              {/* Background weeks */}
              <div className="absolute inset-0 flex">
                {MONTHS.map(m => WEEKS[m].map((w, wi) => (
                  <div key={`${m}-${w}`} className="w-[28px] shrink-0 h-full border-l border-white/[0.02]" />
                )))}
              </div>
              {/* Bar */}
              <div
                className="absolute h-[22px] rounded flex items-center overflow-hidden"
                style={{
                  left: `${(bar.startCol / totalWeeks) * 100}%`,
                  width: `${((bar.endCol - bar.startCol) / totalWeeks) * 100}%`,
                  backgroundColor: bar.color + "25",
                  border: `1px solid ${bar.color}50`,
                }}
              >
                {bar.phases.map(p => (
                  <span key={p.label} className="text-[10px] text-white/40 px-2 truncate">{p.label}</span>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Initiatives */}
        <div className="p-4 border-t border-white/[0.04]">
          <div className="text-[11px] text-white/20 uppercase tracking-wider mb-3">Initiatives</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-y-2 gap-x-6">
            {INITIATIVES.map(i => (
              <div key={i.name} className="flex items-center justify-between gap-2">
                <span className="text-[12px] text-white/35 truncate">{i.name}</span>
                <span className="text-[11px] font-mono text-white/20 shrink-0">{i.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────── */
/*  MOCKUP: BUILD                           */
/* ──────────────────────────────────────── */

const AGENT_LIST = [
  { name: "Codex", type: "Agent", icon: "⬡", color: "#000" },
  { name: "Steven", type: "", icon: "S", color: "#5e6ad2" },
  { name: "Ema", type: "", icon: "E", color: "#10b981" },
  { name: "GitHub Copilot", type: "Agent", icon: "⬡", color: "#333" },
  { name: "Cursor", type: "Agent", icon: "◈", color: "#333" },
  { name: "Meg", type: "", icon: "M", color: "#f59e0b" },
];

export function BuildMockup() {
  return (
    <div className="flex" style={{ minHeight: 360 }}>
      {/* Left: Issue detail */}
      <div className="flex-1 p-6 border-r border-white/[0.04] min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] font-mono text-white/20">ENG-2703</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
          <span className="text-[11px] text-white/25">In Progress</span>
        </div>
        <h3 className="text-[15px] font-medium text-white/75 mb-3 tracking-tight">Faster app launch</h3>
        <p className="text-[12px] text-white/35 leading-relaxed mb-5">
          Render UI before{" "}
          <code className="text-[#5e6ad2] bg-white/[0.05] px-1 rounded text-[11px]">vehicle_state</code>{" "}
          sync when minimum required state is present, instead of blocking on full refresh during iOS startup.
        </p>

        <div className="border-t border-white/[0.04] pt-4">
          <span className="text-[10px] uppercase tracking-wider text-white/15 mb-3 block">Activity</span>
          <div className="flex flex-col gap-3.5">
            <div className="flex gap-2.5">
              <div className="w-5 h-5 rounded-full bg-[#5e6ad2]/30 flex items-center justify-center text-[9px] text-white/50 shrink-0">K</div>
              <div>
                <span className="text-[11px] font-medium text-white/50">karri</span>
                <span className="text-[10px] text-white/20 ml-2">· 4 min ago</span>
                <p className="text-[11px] text-white/30 mt-0.5 leading-relaxed">Right now we show a spinner forever, which makes it look like the car disappeared...</p>
              </div>
            </div>
            <div className="flex gap-2.5">
              <div className="w-5 h-5 rounded-full bg-[#10b981]/30 flex items-center justify-center text-[9px] text-white/50 shrink-0">D</div>
              <div>
                <span className="text-[11px] font-medium text-white/50">didier</span>
                <p className="text-[11px] text-white/30 mt-0.5 leading-relaxed">We&apos;re still blocking initial render on a full vehicle_state sync every time...</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Codex agent panel */}
      <div className="w-[260px] shrink-0 p-4 flex flex-col gap-3">
        {/* Codex running card */}
        <div className="bg-[#111318] border border-white/[0.07] rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-5 h-5 rounded bg-[#1a1a2e] border border-white/10 flex items-center justify-center">
              <span className="text-[8px] text-white/60">⬡</span>
            </div>
            <span className="text-[12px] font-medium text-white/65">Codex</span>
            <div className="ml-auto flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
              <span className="text-[10px] text-white/25">running</span>
            </div>
          </div>
          <div className="text-[11px] text-white/40 mb-3 leading-relaxed">
            On it! Kicked off a task in{" "}
            <span className="text-[#5e6ad2]">kinetic/kinetic-iOS</span> environment.
          </div>
          <div className="font-mono text-[10px] bg-black/40 border border-white/[0.05] rounded-lg p-3 flex flex-col gap-1">
            <div className="text-white/20">Searching for root AGENTS file</div>
            <div className="text-green-400/50">kinetic/kinetic-iOS$ rg --files -g &apos;AGENTS.md&apos;</div>
            <div className="text-white/35">AGENTS.md</div>
            <div className="text-white/20 mt-1">Locating initialization logic for vehicle_state</div>
            <div className="text-yellow-400/40 mt-1 italic">Thought for 5s</div>
          </div>
        </div>

        {/* Agents command menu */}
        <div className="bg-[#111318] border border-white/[0.07] rounded-xl overflow-hidden">
          <div className="px-3 py-2.5 border-b border-white/[0.05]">
            <span className="text-[11px] text-white/25">Agents Command Menu</span>
          </div>
          <div className="px-3 py-1.5">
            <span className="text-[10px] text-white/15">No results found.</span>
          </div>
          {AGENT_LIST.map(agent => (
            <div key={agent.name} className="flex items-center gap-2.5 px-3 py-1.5 hover:bg-white/[0.03] cursor-pointer">
              <div
                className="w-4 h-4 rounded flex items-center justify-center text-[8px] text-white shrink-0"
                style={{ backgroundColor: agent.color === "#000" ? "#1a1a2e" : agent.color + "50" }}
              >
                {agent.icon}
              </div>
              <span className="text-[11px] text-white/45">{agent.name}</span>
              {agent.type && (
                <span className="ml-auto text-[9px] text-white/20 border border-white/[0.07] rounded px-1">{agent.type}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────── */
/*  MOCKUP: DIFFS                           */
/* ──────────────────────────────────────── */

type LineType = "neutral" | "add" | "remove";
interface DiffLine { text: string; type: LineType }

const LEFT_LINES: DiffLine[] = [
  { text: "import React from 'react'", type: "neutral" },
  { text: "import { View, ActivityIndicator } from 'react-native'", type: "neutral" },
  { text: "import { useVehicleState } from '@hooks/useVehicleState'", type: "remove" },
  { text: "import { Dashboard } from '@components/Dashboard'", type: "neutral" },
  { text: "", type: "neutral" },
  { text: "export const HomeScreen = () => {", type: "neutral" },
  { text: "  const { vehicleState, isFullySynced } = useVehicleState()", type: "remove" },
  { text: "  if (!isFullySynced) {", type: "remove" },
  { text: "    return <ActivityIndicator size=\"large\" />", type: "neutral" },
];

const RIGHT_LINES: DiffLine[] = [
  { text: "import React from 'react'", type: "neutral" },
  { text: "import { View, ActivityIndicator } from 'react-native'", type: "neutral" },
  { text: "import { useVehicleState, SyncStatus } from '@hooks/useVehicleState'", type: "add" },
  { text: "import { Dashboard } from '@components/Dashboard'", type: "neutral" },
  { text: "", type: "neutral" },
  { text: "export const HomeScreen = () => {", type: "neutral" },
  { text: "  const { vehicleState, syncStatus } = useVehicleState()", type: "add" },
  { text: "  if (syncStatus === SyncStatus.PENDING) {", type: "add" },
  { text: "    return <ActivityIndicator size=\"large\" />", type: "neutral" },
];

function DiffPanel({ lines, side }: { lines: DiffLine[]; side: "left" | "right" }) {
  return (
    <div className="flex-1 overflow-x-auto">
      <div className="px-3 py-2 border-b border-white/[0.05] bg-white/[0.02]">
        <span className="text-[10px] font-mono text-white/25">
          {side === "left"
            ? "kinetic-ios/src/screens/Home/HomeScreen.tsx"
            : "kinetic-ios/src/HomeScreen.tsx"}
        </span>
      </div>
      <div className="font-mono">
        {lines.map((l, i) => (
          <div
            key={i}
            className={`flex items-center px-3 py-[3px] text-[11px] leading-[1.6] ${
              l.type === "add"
                ? "bg-green-500/[0.08] border-l-2 border-green-500/40"
                : l.type === "remove"
                ? "bg-red-500/[0.08] border-l-2 border-red-500/40"
                : "border-l-2 border-transparent"
            }`}
          >
            <span className={`w-3 mr-3 text-[10px] select-none ${
              l.type === "add" ? "text-green-400/50" : l.type === "remove" ? "text-red-400/50" : "text-white/10"
            }`}>
              {l.type === "add" ? "+" : l.type === "remove" ? "−" : " "}
            </span>
            <span className={
              l.type === "add" ? "text-green-300/60" :
              l.type === "remove" ? "text-red-300/50" :
              "text-white/30"
            }>
              {l.text || "\u00a0"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DiffsMockup() {
  return (
    <div className="flex border-t border-white/[0.04]">
      <DiffPanel lines={LEFT_LINES} side="left" />
      <div className="w-px bg-white/[0.05]" />
      <DiffPanel lines={RIGHT_LINES} side="right" />
    </div>
  );
}

/* ──────────────────────────────────────── */
/*  MOCKUP: MONITOR                         */
/* ──────────────────────────────────────── */

export function MonitorMockup() {
  // Chart data points (x: week index, y: issue count)
  const issueData = [3, 8, 5, 12, 7, 16, 11, 18, 9, 14, 10, 6, 13, 15, 8, 12];
  const agentData = [
    { label: "Cursor",   color: "#5e6ad2", values: [2,4,3,6,4,8,5,9,4,7,5,3,6,8,4,6] },
    { label: "Codex",    color: "#10b981", values: [1,3,2,4,2,5,4,6,3,5,3,2,5,4,3,4] },
    { label: "No Agent", color: "#6b7280", values: [0,1,0,2,1,3,2,3,2,2,2,1,2,3,1,2] },
  ];

  const W = 560, H = 100;
  const pad = { top: 8, bottom: 16, left: 28, right: 8 };
  const maxY = 20;
  const chartW = W - pad.left - pad.right;
  const chartH = H - pad.top - pad.bottom;

  const xAt = (i: number) => pad.left + (i / (issueData.length - 1)) * chartW;
  const yAt = (v: number) => pad.top + chartH - (v / maxY) * chartH;

  const pathFor = (data: number[]) =>
    data.map((v, i) => `${i === 0 ? "M" : "L"}${xAt(i)},${yAt(v)}`).join(" ");
  const areaFor = (data: number[]) =>
    pathFor(data) + ` L${xAt(data.length-1)},${yAt(0)} L${xAt(0)},${yAt(0)} Z`;

  const months = ["Feb 2025", "May 2025", "Aug 2025", "Nov 2025"];

  return (
    <div className="p-5 flex flex-col gap-5">
      {/* Chart 1: Issue count */}
      <div>
        <div className="text-[11px] text-white/25 mb-2">Issue count by created date</div>
        <svg width="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" className="h-[100px] w-full">
          {/* Y-axis labels */}
          {[0,6,12,18].map(v => (
            <text key={v} x={pad.left - 4} y={yAt(v) + 3} fontSize="8" fill="rgba(255,255,255,0.15)" textAnchor="end">{v}</text>
          ))}
          {/* Grid */}
          {[0,6,12,18].map(v => (
            <line key={v} x1={pad.left} y1={yAt(v)} x2={W - pad.right} y2={yAt(v)} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          ))}
          <path d={areaFor(issueData)} fill="rgba(94,106,210,0.07)" />
          <path d={pathFor(issueData)} stroke="#5e6ad2" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
          {months.map((m, i) => (
            <text key={m} x={pad.left + (i / (months.length-1)) * chartW} y={H} fontSize="8" fill="rgba(255,255,255,0.15)" textAnchor="middle">{m}</text>
          ))}
        </svg>
      </div>

      {/* Chart 2: Cycle time by agent */}
      <div className="border-t border-white/[0.04] pt-4">
        <div className="text-[11px] text-white/25 mb-2">Cycle time by agent</div>
        <svg width="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" className="h-[100px] w-full">
          {[0,6,12,18].map(v => (
            <line key={v} x1={pad.left} y1={yAt(v)} x2={W - pad.right} y2={yAt(v)} stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          ))}
          {agentData.map(a => (
            <g key={a.label}>
              <path d={areaFor(a.values)} fill={a.color + "10"} />
              <path d={pathFor(a.values)} stroke={a.color} strokeWidth="1.5" fill="none" strokeLinejoin="round" opacity="0.6" />
            </g>
          ))}
          {/* Legend */}
          {agentData.map((a, i) => (
            <g key={a.label}>
              <circle cx={pad.left + i * 80} cy={H - 2} r="3" fill={a.color} opacity="0.7" />
              <text x={pad.left + i * 80 + 6} y={H + 1} fontSize="8" fill="rgba(255,255,255,0.25)">{a.label}</text>
            </g>
          ))}
        </svg>
      </div>

      {/* Weekly Pulse */}
      <div className="border-t border-white/[0.04] pt-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] text-white/25">Weekly Pulse for Mar 19</span>
          <div className="flex items-center gap-2">
            <button className="text-[10px] text-white/30 bg-white/[0.04] border border-white/[0.07] rounded px-2 py-0.5 hover:bg-white/[0.07]">Listen</button>
            <span className="text-[10px] text-white/20">1.0×</span>
          </div>
        </div>
        <span className="text-[11px] font-medium text-white/30 uppercase tracking-wider block mb-2">Projects</span>

        {/* Status cards */}
        <div className="flex flex-col gap-2">
          <div className="bg-white/[0.02] border border-white/[0.04] rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
              <span className="text-[12px] font-medium text-white/60">UI refresh</span>
              <span className="ml-auto text-[10px] text-amber-400/70 bg-amber-400/10 border border-amber-400/20 rounded-full px-2 py-0.5">At risk</span>
            </div>
            <p className="text-[11px] text-white/20 pl-3.5">By romain · 1 day ago</p>
            <ul className="mt-1 pl-3.5 space-y-0.5">
              <li className="text-[11px] text-white/25 before:content-['·'] before:mr-1.5">iOS implementation mostly complete, but Android updates still in progress</li>
              <li className="text-[11px] text-white/25 before:content-['·'] before:mr-1.5">Risk of timeline slip if design decisions aren&apos;t finalized soon</li>
            </ul>
          </div>
          <div className="bg-white/[0.02] border border-white/[0.04] rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
              <span className="text-[12px] font-medium text-white/60">Tokyo launch</span>
              <span className="ml-auto text-[10px] text-green-400/70 bg-green-400/10 border border-green-400/20 rounded-full px-2 py-0.5">On track</span>
            </div>
            <p className="text-[11px] text-white/20 pl-3.5">By julian · 3 hours ago</p>
            <ul className="mt-1 pl-3.5 space-y-0.5">
              <li className="text-[11px] text-white/25 before:content-['·'] before:mr-1.5">Localization efforts have been completed</li>
              <li className="text-[11px] text-white/25 before:content-['·'] before:mr-1.5">Everything else on track for launch in early September</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
