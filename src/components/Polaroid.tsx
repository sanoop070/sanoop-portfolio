"use client";

import { motion } from "framer-motion";
import React from "react";

interface PolaroidProps {
  caption: string;
  subcaption?: string;
  angle?: number;
  tapeColor?: "yellow" | "clear";
  className?: string;
  children?: React.ReactNode;
}

export default function Polaroid({
  caption,
  subcaption,
  angle = 3,
  tapeColor = "yellow",
  className = "",
  children,
}: PolaroidProps) {
  return (
    <motion.div
      initial={{ rotate: angle }}
      whileHover={{ scale: 1.03, rotate: 0 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className={`relative inline-block polaroid-frame border-[1.5px] border-[#18181B] p-3.5 pb-6 select-none rounded-[2px] ${className}`}
    >
      {/* Top Tape Strip with textured jagged cuts */}
      <div
        className={`absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 h-5 z-20 pointer-events-none ${
          tapeColor === "yellow" ? "tape-strip" : "tape-strip-clear"
        }`}
        style={{
          transform: `rotate(${angle > 0 ? -3 : 3}deg)`,
        }}
      />

      {/* Polaroid Photo Frame Area */}
      <div className="relative w-full aspect-[4/3] bg-[#111111] border border-[#18181B]/40 overflow-hidden flex items-center justify-center rounded-[1px] shadow-inner">
        {/* Subtle photo gloss reflection sheen */}
        <div
          className="absolute inset-0 pointer-events-none z-10 opacity-30"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 50%, rgba(0,0,0,0.15) 100%)",
          }}
        />

        {children ? (
          children
        ) : (
          <div className="w-full h-full p-4 flex flex-col justify-between bg-gradient-to-br from-[#F4F3EE] via-[#EAE7DC] to-[#D8D4C7]">
            <div className="flex justify-between items-start font-mono text-[9px] text-[#52525B]">
              <span className="tracking-widest uppercase">LAB_SPEC // 2026</span>
              <span className="w-2 h-2 rounded-full bg-[#FF5500] animate-pulse" />
            </div>
            <div className="text-center font-display text-2xl tracking-wider text-[#18181B]">
              ML LAB NOTES
            </div>
            <div className="font-mono text-[8px] text-[#52525B] text-right">
              12.9716° N • BENGALURU
            </div>
          </div>
        )}
      </div>

      {/* Handwritten Ink Caption at bottom */}
      <div className="mt-3.5 text-center px-1">
        <p
          className="font-handwriting text-2xl text-[#18181B] leading-tight"
          style={{ fontFamily: "var(--font-handwriting), cursive" }}
        >
          {caption}
        </p>
        {subcaption && (
          <p className="font-mono text-[10px] text-[#52525B] mt-0.5 uppercase tracking-wider font-semibold">
            {subcaption}
          </p>
        )}
      </div>
    </motion.div>
  );
}
