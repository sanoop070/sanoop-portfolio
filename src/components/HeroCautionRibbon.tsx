"use client";

import { motion } from "framer-motion";

export default function HeroCautionRibbon() {
  const marqueeText =
    "AI/ML ENGINEER • APPLIED MACHINE LEARNING • PYTORCH & LLMS • FASTAPI & NEXT.JS • BENGALURU, INDIA • AVAILABLE FOR ROLES • ";

  return (
    <div
      className="relative w-full overflow-visible z-20 pointer-events-auto"
      style={{
        transform: "rotate(-4.5deg)",
        transformOrigin: "center center",
      }}
    >
      <div className="w-[120%] -ml-[10%] relative flex items-center bg-[#FFD43B] border-y-2 border-[#111111] py-2 hard-shadow overflow-hidden select-none">
        {/* Infinite marquee ticker */}
        <div className="animate-marquee whitespace-nowrap flex items-center font-mono text-xs sm:text-sm font-black tracking-widest text-[#111111]">
          <span>{marqueeText.repeat(4)}</span>
        </div>

        {/* Center Monogram Badge floating over marquee */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.15, rotate: 15 }}
            transition={{ type: "spring", stiffness: 350, damping: 15 }}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#111111] text-[#FFD43B] border-2 border-[#FAF9F6] hard-shadow flex items-center justify-center font-display font-black text-lg sm:text-xl tracking-wider cursor-pointer shadow-lg"
            title="Sanoop Vinu"
          >
            SV
          </motion.div>
        </div>
      </div>
    </div>
  );
}
