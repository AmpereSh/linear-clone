"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

const productLinks = [
  { label: "Intake", desc: "Turn feedback into issues" },
  { label: "Plan", desc: "Roadmaps and initiatives" },
  { label: "Build", desc: "Issues and AI agents" },
  { label: "Diffs", desc: "Code review in Linear" },
  { label: "Monitor", desc: "Insights and pulse" },
  { label: "Pricing", desc: "" },
  { label: "Security", desc: "" },
];

const resourceLinks = [
  { label: "About", desc: "" },
  { label: "Blog", desc: "" },
  { label: "Customers", desc: "" },
  { label: "Careers", desc: "" },
  { label: "Method", desc: "" },
  { label: "Quality", desc: "" },
  { label: "Brand", desc: "" },
];

function NavDropdown({ label, items }: { label: string; items: { label: string; desc: string }[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="flex items-center gap-1 text-[14px] font-medium text-white/60 hover:text-white transition-colors outline-none">
        {label}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 bg-[#0D0F1A] border border-white/[0.08] rounded-xl shadow-2xl shadow-black/60 min-w-[200px] py-2 z-50"
          >
            {items.map((item) => (
              <Link
                key={item.label}
                href="#"
                className="flex flex-col px-4 py-2.5 hover:bg-white/[0.05] transition-colors"
              >
                <span className="text-[13px] font-medium text-white/80 hover:text-white">{item.label}</span>
                {item.desc && (
                  <span className="text-[12px] text-white/30 mt-0.5">{item.desc}</span>
                )}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-[56px] transition-all duration-300 ${
        scrolled
          ? "bg-[#000212]/80 backdrop-blur-md border-b border-white/[0.06]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 h-full flex items-center justify-between">
        {/* Left: Logo + Nav links */}
        <div className="flex items-center gap-10">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 outline-none group shrink-0">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.5 13.5L6 1.5H9L4.5 13.5H1.5Z" fill="white"/>
              <path d="M5 13.5L9.5 1.5H11.5L7 13.5H5Z" fill="white" opacity="0.5"/>
              <path d="M8.5 13.5L13 1.5H16.5L12 13.5H8.5Z" fill="white" opacity="0.25"/>
            </svg>
            <span className="font-semibold text-[15px] text-white tracking-tight">Linear</span>
          </Link>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-7">
            <NavDropdown label="Product" items={productLinks} />
            <NavDropdown label="Resources" items={resourceLinks} />
            <Link href="#" className="text-[14px] font-medium text-white/60 hover:text-white transition-colors">
              Customers
            </Link>
            <Link href="#" className="text-[14px] font-medium text-white/60 hover:text-white transition-colors">
              Pricing
            </Link>
            <Link href="#" className="text-[14px] font-medium text-white/60 hover:text-white transition-colors">
              Now
            </Link>
            <Link href="#" className="text-[14px] font-medium text-white/60 hover:text-white transition-colors">
              Contact
            </Link>
          </nav>
        </div>

        {/* Right: Docs, Open app, Log in, Sign up */}
        <div className="flex items-center gap-6">
          <Link href="#" className="hidden lg:block text-[14px] font-medium text-white/60 hover:text-white transition-colors">
            Docs
          </Link>
          <Link href="/app/t1/issues" className="hidden sm:block text-[14px] font-medium text-white/50 hover:text-white transition-colors">
            Open app
          </Link>
          <Link href="/app/t1/issues" className="hidden sm:block text-[14px] font-medium text-white/50 hover:text-white transition-colors">
            Log in
          </Link>
          <Link
            href="/app/t1/issues"
            className="flex items-center justify-center h-[32px] px-4 bg-white hover:bg-white/90 text-[#000212] text-[14px] font-medium rounded-full transition-colors"
          >
            Sign up
          </Link>
        </div>
      </div>
    </header>
  );
};
