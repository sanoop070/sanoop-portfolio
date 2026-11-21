"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PageTransitionWipe() {
  const pathname = usePathname();
  const [isWiping, setIsWiping] = useState(false);
  const [typedText, setTypedText] = useState("");
  const targetText = "Oh, hello";

  useEffect(() => {
    // Trigger on route change
    setIsWiping(true);
    setTypedText("");

    let current = "";
    let i = 0;
    const typeInterval = setInterval(() => {
      if (i < targetText.length) {
        current += targetText[i];
        setTypedText(current);
        i++;
      } else {
        clearInterval(typeInterval);
      }
    }, 45);

    const timer = setTimeout(() => {
      setIsWiping(false);
    }, 750);

    return () => {
      clearInterval(typeInterval);
      clearTimeout(timer);
    };
  }, [pathname]);

  return (
    <AnimatePresence mode="wait">
      {isWiping && (
        <motion.div
          key="curtain-wipe"
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center bg-[#FAF9F6] border-y-4 border-[#111111]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent, transparent 31px, #E8E6DF 31px, #E8E6DF 32px)",
          }}
        >
          <div className="relative flex flex-col items-center">
            {/* Taped top note */}
            <div className="w-24 h-5 tape-strip -mb-2 z-10 -rotate-2" />
            <div className="bg-[#FFD43B] text-[#111111] px-6 py-2.5 rounded-full border-2 border-[#111111] hard-shadow font-mono text-sm font-bold flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#111111] animate-ping" />
              <span>{typedText}</span>
              <span className="animate-pulse">_</span>
            </div>
            <div className="font-serif italic text-xs text-[#52525B] mt-2 font-mono">
              turning notebook page...
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
