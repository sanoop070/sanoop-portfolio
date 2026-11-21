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
      whileHover={{ scale: 1.04, rotate: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`relative inline-block bg-white border-2 border-[#111111] p-3 pb-5 hard-shadow select-none ${className}`}
      style={{
        boxShadow: "5px 5px 0px #111111",
      }}
    >
      {/* Top Tape Strip */}
      <div
        className={`absolute -top-3.5 left-1/2 -translate-x-1/2 w-20 h-5 z-20 pointer-events-none ${
          tapeColor === "yellow" ? "tape-strip" : "tape-strip-clear"
        }`}
        style={{
          transform: `rotate(${angle > 0 ? -4 : 4}deg)`,
        }}
      />

      {/* Polaroid Photo Canvas Area */}
      <div className="relative w-full aspect-[4/3] bg-[#E8E6DF] border-2 border-[#111111] overflow-hidden flex items-center justify-center">
        {children ? (
          children
        ) : (
          <div className="w-full h-full p-4 flex flex-col justify-between bg-gradient-to-br from-[#FAF9F6] to-[#E8E6DF]">
            <div className="flex justify-between items-start font-mono text-[10px] text-[#52525B]">
              <span>LAB_LOG // 2026</span>
              <span className="w-2 h-2 rounded-full bg-[#FF5500] animate-pulse" />
            </div>
            <div className="text-center font-display text-2xl tracking-wider text-[#111111]/80">
              ML RESEARCH
            </div>
            <div className="font-mono text-[9px] text-[#52525B] text-right">
              LAT: 12.9716° N
            </div>
          </div>
        )}
      </div>

      {/* Handwritten Caption at bottom */}
      <div className="mt-3 text-center px-1">
        <p
          className="font-handwriting text-xl text-[#111111] leading-none"
          style={{ fontFamily: "var(--font-handwriting), cursive" }}
        >
          {caption}
        </p>
        {subcaption && (
          <p className="font-mono text-[10px] text-[#52525B] mt-0.5 uppercase tracking-wider font-bold">
            {subcaption}
          </p>
        )}
      </div>
    </motion.div>
  );
}
