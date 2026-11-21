"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface TiltedBadgeProps {
  label: string;
  sublabel: string;
  angle?: number;
  bgColor?: string;
}

export default function TiltedBadge({
  label,
  sublabel,
  angle = -3,
  bgColor = "#FFFFFF",
}: TiltedBadgeProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ rotate: angle }}
      whileHover={{ scale: 1.06, rotate: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative cursor-pointer select-none"
    >
      {/* Tape strip on top */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 tape-strip z-20 pointer-events-none" />

      {/* Main Badge Container */}
      <div
        className="relative overflow-hidden border-2 border-[#111111] rounded-lg p-3 hard-shadow-sm min-w-[150px] sm:min-w-[180px]"
        style={{ backgroundColor: bgColor }}
      >
        {/* Shutter / Curtain overlay on hover */}
        <div
          className="absolute inset-0 bg-[#111111] transition-transform duration-300 ease-out origin-top pointer-events-none z-10 flex items-center justify-center text-[#FFD43B] font-mono text-xs font-black tracking-widest px-2 text-center"
          style={{
            transform: isHovered ? "scaleY(1)" : "scaleY(0)",
          }}
        >
          {sublabel}
        </div>

        {/* Normal Badge Content */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="flex items-center space-x-1 mb-0.5">
            <span className="w-2 h-2 rounded-full bg-[#111111]" />
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#52525B] font-bold">
              SYSTEM ETHOS
            </span>
          </div>
          <span className="font-display text-lg sm:text-xl font-black text-[#111111] tracking-wide leading-tight">
            {label}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
