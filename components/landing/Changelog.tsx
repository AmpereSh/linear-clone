"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const entries = [
  {
    date: "Mar 11, 2026",
    title: "UI refresh",
    desc: "Introducing a calmer, more consistent interface.",
    href: "/changelog/2026-03-12-ui-refresh",
  },
  {
    date: "Feb 26, 2026",
    title: "Deeplink to AI coding tools",
    desc: "Starting an issue used to mean manually creating a feature branch. Now it means assembling the right context so your coding agent can take a first pass. We've made this much easier to do in Linear.",
    href: "/changelog/2026-02-26-deeplink-to-ai-coding-tools",
  },
  {
    date: "Feb 12, 2026",
    title: "Advanced filters and share issues in private teams",
    desc: "Refine your searches, views, and dashboards with advanced filters. Combine multiple AND/OR conditions to define exactly what you want to see.",
    href: "/changelog/2026-02-13-advanced-filters",
  },
  {
    date: "Feb 4, 2026",
    title: "Linear MCP for product management",
    desc: "We've expanded Linear's MCP server with support for initiatives, project milestones, and updates. These allow product managers to keep plans up to date and communicate progress from other tools like Cursor and Claude.",
    href: "/changelog/2026-02-05-linear-mcp",
  },
];

export const Changelog = () => {
  return (
    <section className="w-full bg-[#000212] py-24 px-6 border-t border-white/[0.04]">
      <div className="max-w-[900px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-[32px] font-semibold text-white tracking-[-0.025em] mb-10">Changelog</h2>

          <div className="flex flex-col">
            {entries.map((entry, i) => (
              <motion.div
                key={entry.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <Link
                  href={entry.href}
                  className="flex gap-8 py-6 border-b border-white/[0.05] last:border-b-0 group hover:bg-white/[0.01] -mx-4 px-4 rounded-lg transition-colors"
                >
                  {/* Title + desc */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="text-[15px] font-medium text-white/70 group-hover:text-white/90 transition-colors mb-1.5 leading-snug">
                          {entry.title}
                        </h3>
                        <p className="text-[13px] text-white/30 leading-relaxed line-clamp-2">
                          {entry.desc}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <span className="text-[12px] font-mono text-white/20 whitespace-nowrap">
                          {entry.date}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/changelog"
              className="text-[14px] text-white/30 hover:text-white/70 transition-colors inline-flex items-center gap-1"
            >
              See all releases<span className="ml-1">→</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
