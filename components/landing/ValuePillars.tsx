"use client";

import { motion } from "framer-motion";

export const ValuePillars = () => {
  return (
    <section className="w-full py-32 px-6 flex flex-col items-center border-t border-white/[0.05]">
      
      {/* Pillar 1 */}
      <div className="w-full max-w-[1000px] flex flex-col md:flex-row items-center gap-12 md:gap-16 mb-24 md:mb-32">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex-1 text-center md:text-left"
        >
          <h3 className="text-[28px] md:text-[32px] font-semibold tracking-tight mb-4 text-white">
            Issue tracking you'll enjoy using
          </h3>
          <p className="text-[17px] text-[rgba(255,255,255,0.6)] leading-relaxed md:mb-6 max-w-[500px]">
            Create tasks in seconds, discuss issues in context, and breeze through your work in views tailored to you and your team.
          </p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex-1 w-full aspect-video bg-[#0a0c10] border border-[rgba(255,255,255,0.05)] rounded-[12px] shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/10 to-transparent" />
          <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-48 h-48 bg-[var(--accent)]/20 blur-[60px] rounded-full pointer-events-none" />
        </motion.div>
      </div>

      {/* Pillar 2 */}
      <div className="w-full max-w-[1000px] flex flex-col md:flex-row-reverse items-center gap-12 md:gap-16">
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex-1 text-center md:text-left"
        >
          <h3 className="text-[28px] md:text-[32px] font-semibold tracking-tight mb-4 text-white">
            Plan and build your product roadmap
          </h3>
          <p className="text-[17px] text-[rgba(255,255,255,0.6)] leading-relaxed md:mb-6 max-w-[500px]">
            Set the direction with Projects. Visualize execution with Roadmap timelines and track momentum with Insights.
          </p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex-1 w-full aspect-video bg-[#0a0c10] border border-[rgba(255,255,255,0.05)] rounded-[12px] shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-tl from-[rgba(16,185,129,0.1)] to-transparent" />
          <div className="absolute left-[-10%] top-1/2 -translate-y-1/2 w-48 h-48 bg-[rgba(16,185,129,0.2)] blur-[60px] rounded-full pointer-events-none" />
        </motion.div>
      </div>

    </section>
  );
};
