"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

interface FeatureCardProps {
  title: string;
  description: string;
  svgAsset?: React.ReactNode;
}

export const FeatureCard = ({ title, description, svgAsset }: FeatureCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-full bg-[#0a0c10] rounded-[4px] md:rounded-[12px] overflow-hidden group glow-card cursor-pointer border border-transparent hover:border-white/[0.08] transition-colors"
      style={{
        "--mouse-x": `${mousePos.x}px`,
        "--mouse-y": `${mousePos.y}px`,
      } as React.CSSProperties}
    >
      {/* Visual content container */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pt-8 md:pt-16 pb-32">
        {svgAsset}
      </div>

      {/* Text Content */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-8 flex flex-col justify-end bg-gradient-to-t from-[#0a0c10] via-[#0a0c10]/90 to-transparent">
        <h3 className="text-[15px] font-semibold text-white tracking-tight mb-2">{title}</h3>
        <p className="text-[15px] text-[#8A8F98] leading-[1.6] max-w-[400px]">
          {description}
        </p>
      </div>

      {/* Ambient static fallback outline outside hover */}
      <div className="absolute inset-0 z-[-2] rounded-[12px] border border-white/[0.04] pointer-events-none" />
      
      {/* Ambient background glow inside the card based on mouse */}
      <div 
        className="absolute inset-0 z-[-1] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.04), transparent 40%)`
        }}
      />
    </motion.div>
  );
};
