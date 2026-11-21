"use client";

import { motion } from "framer-motion";

export default function HeroCautionRibbon() {
  const marqueeText =
    "AI/ML ENGINEER • APPLIED MACHINE LEARNING • PYTORCH & LLMS • FASTAPI & NEXT.JS • BENGALURU, INDIA • AVAILABLE FOR ROLES • ";

  return (
    <div
      className="relative w-full overflow-visible pointer-events-auto"
      style={{
        transform: "rotate(-4.5deg)",
        transformOrigin: "center center",
      }}
    >
      <div className="w-[125%] -ml-[12.5%] relative flex items-center bg-[#FFD43B] border-y-2 border-[#18181B] py-2 hard-shadow-sm overflow-hidden select-none">
        {/* Infinite marquee ticker */}
        <div className="animate-marquee whitespace-nowrap flex items-center font-mono text-xs sm:text-sm font-black tracking-widest text-[#18181B]">
          <span>{marqueeText.repeat(4)}</span>
        </div>

        {/* Center Monogram Badge floating within ribbon */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none">
          <div
            className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#18181B] text-[#FFD43B] border-2 border-[#FAF8F5] hard-shadow-sm flex items-center justify-center font-display font-black text-base sm:text-lg tracking-wider"
            title="Sanoop Vinu"
          >
            SV
          </div>
        </div>
      </div>
    </div>
  );
}
