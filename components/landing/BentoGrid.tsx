"use client";

import { motion } from "framer-motion";

const pillars = [
  {
    fig: "0.2",
    title: "Built for purpose",
    desc: "Linear is shaped by the practices and principles of world-class product teams.",
  },
  {
    fig: "0.3",
    title: "Powered by AI agents",
    desc: "Designed for workflows shared by humans and agents. From drafting PRDs to pushing PRs.",
  },
  {
    fig: "0.4",
    title: "Designed for speed",
    desc: "Reduces noise and restores momentum to help teams ship with high velocity and focus.",
  },
];

export const BentoGrid = () => {
  return (
    <section className="w-full bg-[#000212] py-20 px-6 border-t border-white/[0.04]">
      <div className="max-w-[1200px] mx-auto">
        {/* Intro text — matching Linear's exact h2 */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="text-[20px] md:text-[22px] text-white/50 font-medium leading-relaxed max-w-[760px] mb-16 tracking-[-0.01em]"
        >
          A new species of product tool. Purpose-built for modern teams with AI workflows at its core, Linear sets a new standard for planning and building products.
        </motion.p>

        {/* 3 Pillars — horizontal row matching Linear's FIG layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-10">
          {pillars.map((p, i) => (
            <motion.div
              key={p.fig}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col gap-2"
            >
              <span className="text-[11px] font-mono text-white/20 tracking-wider mb-1">FIG {p.fig}</span>
              <h3 className="text-[15px] font-semibold text-white/80 tracking-tight">{p.title}</h3>
              <p className="text-[14px] text-white/35 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
