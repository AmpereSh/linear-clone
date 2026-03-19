"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export const FinalCTA = () => {
  return (
    <section className="relative w-full bg-[#000212] py-32 px-6 overflow-hidden">
      {/* Top fade from page */}
      <div
        className="absolute top-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #000212)" }}
      />
      {/* Subtle center glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(94,106,210,0.07) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-[700px] mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[48px] lg:text-[56px] font-semibold tracking-[-0.03em] text-white leading-[1.06] mb-12"
        >
          Built for the future.
          <br />
          <span className="text-white/50">Available today.</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/app/t1/issues"
            className="flex items-center justify-center h-[42px] px-6 bg-white hover:bg-white/90 text-[#000212] text-[15px] font-medium rounded-full transition-colors"
          >
            Get started
          </Link>
          <Link
            href="#"
            className="flex items-center justify-center h-[42px] px-5 border border-white/20 hover:border-white/40 text-white/60 hover:text-white text-[15px] font-medium rounded-full transition-all"
          >
            Contact sales
          </Link>
          <Link
            href="/app/t1/issues"
            className="flex items-center justify-center h-[42px] px-5 border border-white/20 hover:border-white/40 text-white/60 hover:text-white text-[15px] font-medium rounded-full transition-all"
          >
            Open app
          </Link>
          <Link
            href="#"
            className="flex items-center justify-center h-[42px] px-5 border border-white/20 hover:border-white/40 text-white/60 hover:text-white text-[15px] font-medium rounded-full transition-all"
          >
            Download
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
