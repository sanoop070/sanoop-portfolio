"use client";

import { useEffect, useState, useCallback, useRef } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

interface KineticScrambleTitleProps {
  text: string;
  className?: string;
  duration?: number; // default ~650ms
}

interface CharState {
  char: string;
  isLocked: boolean;
}

export default function KineticScrambleTitle({
  text,
  className = "",
  duration = 650,
}: KineticScrambleTitleProps) {
  const [displayChars, setDisplayChars] = useState<CharState[]>(() =>
    text.split("").map((c) => ({ char: c, isLocked: true }))
  );
  const isScramblingRef = useRef(false);

  const triggerScramble = useCallback(() => {
    if (isScramblingRef.current) return;
    isScramblingRef.current = true;

    const chars = text.split("");
    const startTime = performance.now();
    const totalDuration = duration;

    const interval = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const progress = Math.min(1, elapsed / totalDuration);

      // Lock characters progressively from left to right or based on progress
      const lockedCount = Math.floor(progress * chars.length);

      const next = chars.map((originalChar, index) => {
        if (originalChar === " ") {
          return { char: " ", isLocked: true };
        }
        if (index < lockedCount || progress >= 1) {
          return { char: originalChar, isLocked: true };
        }
        // Random uppercase glyph
        const randomGlyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        return { char: randomGlyph, isLocked: false };
      });

      setDisplayChars(next);

      if (progress >= 1) {
        clearInterval(interval);
        isScramblingRef.current = false;
        setDisplayChars(chars.map((c) => ({ char: c, isLocked: true })));
      }
    }, 35);
  }, [text, duration]);

  useEffect(() => {
    triggerScramble();
  }, [triggerScramble]);

  return (
    <h1
      onMouseEnter={triggerScramble}
      className={`font-display select-none tracking-tight cursor-default inline-flex flex-wrap ${className}`}
      style={{ fontFamily: "var(--font-display), sans-serif" }}
      aria-label={text}
    >
      {displayChars.map((item, idx) => (
        <span
          key={idx}
          className={`transition-colors duration-150 inline-block ${
            item.isLocked ? "text-[#111111]" : "text-[#9CA3AF]"
          }`}
          style={{ willChange: "contents" }}
        >
          {item.char === " " ? "\u00A0" : item.char}
        </span>
      ))}
    </h1>
  );
}
