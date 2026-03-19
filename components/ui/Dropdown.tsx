"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const Dropdown = ({
  trigger,
  children,
  align = "left",
}: {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: "left" | "right";
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <div className="relative inline-block" ref={ref}>
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.1 }}
            className={`absolute z-50 mt-1 min-w-[200px] bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg shadow-xl py-1 ${align === "right" ? "right-0" : "left-0"}`}
            onClick={() => setIsOpen(false)} // default close on select
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const DropdownItem = ({ 
  icon, 
  label, 
  onClick,
  active
}: { 
  icon?: React.ReactNode; 
  label: string; 
  onClick?: () => void;
  active?: boolean;
}) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-2 px-3 py-1.5 text-[13px] outline-none transition-colors
      ${active ? 'bg-[var(--bg-active)]' : 'hover:bg-[var(--bg-hover)]'}
    `}
  >
    {icon && <span className="text-[var(--text-secondary)] w-4 flex justify-center">{icon}</span>}
    <span className="text-[var(--text-primary)]">{label}</span>
  </button>
);
