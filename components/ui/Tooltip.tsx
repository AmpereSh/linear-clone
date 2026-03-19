"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const Tooltip = ({ 
  children, 
  content, 
  delay = 400 
}: { 
  children: React.ReactNode; 
  content: string; 
  delay?: number;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    timeoutRef.current = setTimeout(() => setIsVisible(true), delay);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsVisible(false);
  };

  return (
    <div 
      className="relative flex items-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.1 }}
            className="absolute top-full left-1/2 -translate-x-1/2 z-50 px-2.5 py-1.5 mt-1.5 bg-[var(--bg-surface-2)] border border-[var(--border-strong)] rounded-md flex items-center text-[11.5px] font-medium text-[var(--text-primary)] shadow-lg whitespace-nowrap pointer-events-none"
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
