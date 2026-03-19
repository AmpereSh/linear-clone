"use client";

import { motion } from "framer-motion";

export const ProductOperations = () => {
  return (
    <section className="w-full max-w-[1200px] mx-auto px-6 py-32 flex flex-col items-center">
      
      <div className="flex flex-col md:flex-row items-end justify-between w-full mb-16 gap-12 md:gap-0">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-[40px] md:text-[56px] font-semibold tracking-tight leading-[1.1] text-white max-w-[500px]"
        >
          Make product operations self-driving
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col max-w-[400px]"
        >
          <p className="text-[17px] md:text-[21px] text-[#A1A1AA] leading-[1.4] mb-8 font-medium">
            Turn conversations and customer feedback into actionable issues that are routed, labeled, and prioritized for the right team.
          </p>
          <div className="flex items-center gap-2 text-[14px]">
            <span className="text-[#8A8F98]">1.0</span>
            <span className="text-white font-medium cursor-pointer hover:opacity-80 transition-opacity">Intake →</span>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="relative w-full aspect-[16/10] md:aspect-[16/7] bg-[#111113] rounded-[16px] md:rounded-[24px] border border-white/[0.08] shadow-[0_0_80px_rgba(0,0,0,0.5)] overflow-hidden flex items-end justify-center p-4 pb-0 md:p-16 md:pb-0"
      >
        <div className="w-full max-w-[800px] bg-[#1C1C1F] rounded-t-[12px] border border-white/10 shadow-2xl flex flex-col pt-3 relative z-10">
          <div className="px-4 pb-3 border-b border-white/5 flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8A8F98" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
            <span className="text-[13px] text-[#8A8F98] font-medium">Thread in <span className="text-white">#feedback</span></span>
          </div>

          <div className="p-5 flex flex-col gap-6 relative">
            {/* Message 1 */}
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex-shrink-0" />
              <div className="flex flex-col text-[13px] leading-relaxed">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[#ECECF1] font-medium">lena</span>
                  <span className="text-[#8A8F98]">5:36 PM</span>
                </div>
                <span className="text-[#ECECF1]">Anyone else noticing the iOS app feels slow to open if you haven't used it in a bit?</span>
              </div>
            </div>

            {/* Message 2 */}
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex-shrink-0" />
              <div className="flex flex-col text-[13px] leading-relaxed">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[#ECECF1] font-medium">didier</span>
                  <span className="text-[#8A8F98]">5:36 PM</span>
                </div>
                <span className="text-[#A1A1AA]">Yea, we're still blocking initial render on a full <code className="bg-[#2C2C2F] px-1 rounded text-white">vehicle_state</code> sync every time...</span>
              </div>
            </div>

            {/* Message 3 */}
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-500/20 flex-shrink-0" />
              <div className="flex flex-col text-[13px] leading-relaxed">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[#ECECF1] font-medium">andreas</span>
                  <span className="text-[#8A8F98]">5:36 PM</span>
                </div>
                <span className="text-[#A1A1AA]">Feels like we could render sooner and load the rest in the background. Probably also worth tracking startup timing so we know how often this happens!</span>
              </div>
            </div>

            {/* Input mock */}
            <div className="mt-4 p-3 rounded-[8px] border border-[var(--accent)]/50 bg-[#111113] flex items-center justify-between">
              <div className="flex flex-wrap items-center gap-2 text-[13px]">
                <span className="bg-[#4E56A6] text-white px-1.5 rounded-[4px]">@Linear</span>
                <span className="text-[#ECECF1]">create urgent issues and assign to me</span>
              </div>
              <div className="w-6 h-6 shrink-0 bg-[#4E56A6] rounded-[4px] flex items-center justify-center cursor-pointer">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              </div>
            </div>
            
          </div>
        </div>

        {/* Linear overlay panel bleeding from right edge replicating the screenshot */}
        <div className="absolute right-[-40px] md:right-[-40px] top-[40px] w-full max-w-[500px] hidden md:block opacity-40 pointer-events-none scale-100 z-0">
          <div className="grid grid-cols-2 gap-4">
            <div className="h-64 bg-[#111113] border border-white/5 rounded-lg flex flex-col gap-2 p-4">
              <div className="w-full h-8 bg-white/5 rounded" />
              <div className="w-3/4 h-8 bg-white/5 rounded" />
              <div className="w-full h-8 bg-white/5 rounded" />
            </div>
            <div className="h-64 bg-[#111113] border border-white/5 rounded-lg flex flex-col gap-2 p-4">
              <div className="w-full h-8 bg-white/5 rounded" />
              <div className="w-2/3 h-8 bg-white/5 rounded" />
              <div className="w-5/6 h-8 bg-white/5 rounded" />
            </div>
          </div>
        </div>

      </motion.div>
    </section>
  );
};
