"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Terminal, Gamepad2, ArrowRight } from "lucide-react";
import KineticScrambleTitle from "@/components/KineticScrambleTitle";
import HeroCautionRibbon from "@/components/HeroCautionRibbon";
import TiltedBadge from "@/components/TiltedBadge";
import Polaroid from "@/components/Polaroid";
import JigsawSkills from "@/components/JigsawSkills";
import StackingFolderCards from "@/components/StackingFolderCards";

export default function HomePage() {
  return (
    <div className="relative w-full overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex flex-col justify-center items-center px-4 sm:px-8 pt-12 pb-24 max-w-7xl mx-auto">
        {/* Subtle top metadata / archival tag */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6 flex flex-wrap items-center justify-center gap-2"
        >
          <div className="bg-white border-2 border-[#111111] px-3.5 py-1 rounded-full hard-shadow-sm flex items-center space-x-2 font-mono text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>PORTFOLIO SPECIFICATION // V2026.4</span>
          </div>
          <div className="bg-[#A7F3D0] border-2 border-[#111111] px-3 py-1 rounded-full hard-shadow-sm font-mono text-xs font-bold text-[#111111]">
            AI/ML & FULL-STACK
          </div>
        </motion.div>

        {/* Floating Tilted Badges (Left & Right flanking Hero) */}
        <div className="w-full flex justify-between items-center max-w-5xl mb-2 sm:mb-4 px-2">
          <div className="hidden sm:block">
            <TiltedBadge
              label="BUILT FOR SCALE"
              sublabel="HIGH-THROUGHPUT ML"
              angle={-4}
              bgColor="#FAF9F6"
            />
          </div>
          <div className="hidden sm:block">
            <TiltedBadge
              label="SWEAT THE DETAILS"
              sublabel="HIGH-CRAFT INTERFACES"
              angle={3.5}
              bgColor="#FEF08A"
            />
          </div>
        </div>

        {/* Display Title with Scramble Mechanic */}
        <div className="relative w-full text-center flex flex-col items-center justify-center my-2 sm:my-6">
          <div className="relative">
            <KineticScrambleTitle
              text="SANOOP"
              className="text-[19vw] sm:text-[18vw] md:text-[16vw] font-black leading-none tracking-tighter"
            />
          </div>

          {/* Hero Caution Ribbon running across lower third */}
          <div className="w-full -mt-10 sm:-mt-16 md:-mt-24 z-20">
            <HeroCautionRibbon />
          </div>
        </div>

        {/* Intro Statement & Actions */}
        <div className="mt-14 sm:mt-20 max-w-2xl text-center space-y-6 z-10">
          <p className="text-lg sm:text-2xl text-[#111111] font-medium leading-relaxed">
            I engineer{" "}
            <span className="bg-[#A7F3D0] px-1.5 py-0.5 rounded border border-[#111111] font-bold">
              privacy-first ML pipelines
            </span>
            , intelligent LLM systems, and fluid software that works in the real world.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="bg-[#FFD43B] hover:bg-[#FACC15] text-[#111111] px-7 py-3.5 rounded-xl border-2 border-[#111111] font-mono text-sm font-black hard-shadow hard-shadow-hover flex items-center space-x-2"
            >
              <span>CONTACT ME</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/works"
              className="bg-white hover:bg-neutral-100 text-[#111111] px-6 py-3.5 rounded-xl border-2 border-[#111111] font-mono text-sm font-bold hard-shadow hard-shadow-hover flex items-center space-x-2"
            >
              <span>EXPLORE WORKS</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <Link
              href="/playground"
              className="bg-[#FBCFE8] hover:bg-[#F472B6] text-[#111111] px-5 py-3.5 rounded-xl border-2 border-[#111111] font-mono text-sm font-bold hard-shadow hard-shadow-hover flex items-center space-x-2"
            >
              <Gamepad2 className="w-4 h-4" />
              <span>RETRO ARCADE</span>
            </Link>
          </div>
        </div>

        {/* Hand-drawn SVG doodle indicator */}
        <div className="mt-16 flex flex-col items-center">
          <span
            className="font-handwriting text-2xl text-[#52525B]"
            style={{ fontFamily: "var(--font-handwriting), cursive" }}
          >
            scroll down to open research archives ↓
          </span>
        </div>
      </section>

      {/* 2. ABOUT & JIGSAW SKILLS STRIP */}
      <section className="relative py-20 px-4 sm:px-8 max-w-7xl mx-auto border-t-2 border-[#111111]">
        {/* Section Header with Caveat Annotation */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <div className="inline-flex items-center space-x-2 bg-white border-2 border-[#111111] px-3 py-1 rounded-full hard-shadow-sm font-mono text-xs font-bold mb-3">
              <Terminal className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>01 // PERSONA & TOOLKIT</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl text-[#111111] tracking-tight leading-none">
              ENGINEERING NOTEBOOK & SKILLS
            </h2>
          </div>

          <div className="relative">
            <p
              className="font-handwriting text-2xl sm:text-3xl text-[#2563EB] -rotate-2 max-w-xs"
              style={{ fontFamily: "var(--font-handwriting), cursive" }}
            >
              &quot;Theory means nothing until the gradient converges &amp; latency drops under 200ms.&quot;
            </p>
          </div>
        </div>

        {/* Flanked Bio with 2 Tilted Polaroids */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
          {/* Left Polaroid */}
          <div className="lg:col-span-3 flex justify-center">
            <Polaroid
              caption="East Point // VTU Bengaluru"
              subcaption="B.E. Computer Science"
              angle={-3}
              tapeColor="yellow"
            >
              <div className="w-full h-full p-4 flex flex-col justify-between bg-[#E0E7FF] border border-[#111111]">
                <span className="font-mono text-[9px] font-bold text-[#2563EB]">
                  ACADEMIC FOUNDATION
                </span>
                <div className="text-center font-display text-2xl text-[#111111]">
                  ALGORITHMS &amp; SYSTEMS
                </div>
                <span className="font-mono text-[8px] text-[#52525B]">VTU • CSE</span>
              </div>
            </Polaroid>
          </div>

          {/* Center Bio Note on Ruled Paper */}
          <div className="lg:col-span-6 bg-white border-2 border-[#111111] rounded-2xl p-6 sm:p-8 hard-shadow-lg relative">
            <div className="absolute -top-3 left-8 w-24 h-5 tape-strip pointer-events-none" />
            <h3 className="font-display text-3xl tracking-wide text-[#111111] mb-4">
              PRACTICAL MACHINE LEARNING THAT SHIPS.
            </h3>
            <div className="space-y-4 text-base sm:text-lg text-[#52525B] leading-relaxed">
              <p>
                I am <strong className="text-[#111111]">Sanoop K Vinu</strong>, an AI/ML Engineer
                and full-stack software crafter based in Bengaluru, India. I specialize in
                designing decentralized federated learning networks, fine-tuning lightweight
                LLMs for ultra-fast inference, and building bulletproof full-stack backends.
              </p>
              <p>
                My work bridges applied mathematical modeling (PyTorch, gradient optimization,
                probabilistic classification) with high-craft web engineering. I believe in
                explainable systems where stakeholders never have to treat machine intelligence
                like an inscrutable black box.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t-2 border-[#111111]/20 flex flex-wrap gap-4 items-center justify-between">
              <Link
                href="/about"
                className="inline-flex items-center space-x-1 font-mono text-xs font-bold text-[#111111] hover:text-[#2563EB] underline"
              >
                <span>READ FULL ACADEMIC &amp; LEADERSHIP BIO</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <span className="font-mono text-xs text-[#52525B]">
                STATUS: AVAILABLE FOR 2026 ROLES
              </span>
            </div>
          </div>

          {/* Right Polaroid */}
          <div className="lg:col-span-3 flex justify-center">
            <Polaroid
              caption="Hacking & Organizing"
              subcaption="Hackathon Organizer & Lead"
              angle={3}
              tapeColor="clear"
            >
              <div className="w-full h-full p-4 flex flex-col justify-between bg-[#FEF3C7] border border-[#111111]">
                <span className="font-mono text-[9px] font-bold text-[#D97706]">
                  COMMUNITY &amp; CODE
                </span>
                <div className="text-center font-display text-2xl text-[#111111]">
                  FEST HEAD &amp; PHOTOGRAPHY
                </div>
                <span className="font-mono text-[8px] text-[#52525B]">CREATIVE EYE</span>
              </div>
            </Polaroid>
          </div>
        </div>

        {/* Interlocking Jigsaw Skills Header & Grid */}
        <div className="mt-8 mb-6">
          <div className="flex items-center space-x-2 mb-2">
            <Sparkles className="w-4 h-4 text-[#FF5500]" />
            <h3 className="font-mono text-xs font-black uppercase tracking-widest text-[#52525B]">
              INTERLOCKING TECHNICAL COMPETENCY JIGSAW
            </h3>
          </div>
          <p
            className="font-handwriting text-xl text-[#52525B] mb-6"
            style={{ fontFamily: "var(--font-handwriting), cursive" }}
          >
            Click or tap each puzzle piece to inspect sub-technologies and tooling ↓
          </p>
        </div>

        <JigsawSkills />
      </section>

      {/* 3. FEATURED WORKS — STICKY STACKING FOLDER CARDS */}
      <section className="relative py-20 px-4 sm:px-8 max-w-7xl mx-auto border-t-2 border-[#111111]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <div className="inline-flex items-center space-x-2 bg-white border-2 border-[#111111] px-3 py-1 rounded-full hard-shadow-sm font-mono text-xs font-bold mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5500]" />
              <span>02 // FLAGSHIP RESEARCH ARCHIVES</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl text-[#111111] tracking-tight leading-none">
              FEATURED ENGINEERING WORKS
            </h2>
          </div>

          <Link
            href="/works"
            className="bg-white hover:bg-[#FFD43B] border-2 border-[#111111] px-5 py-2.5 rounded-xl font-mono text-xs font-black hard-shadow-sm flex items-center space-x-2 transition-all"
          >
            <span>VIEW ALL WORKS (GRID VIEW)</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Manila Stacking Folder Cards */}
        <StackingFolderCards />
      </section>

      {/* 4. RETRO 2D ARCADE TEASER BANNER */}
      <section className="relative py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-3xl border-2 border-[#111111] p-8 sm:p-12 hard-shadow-xl bg-[#111111] text-[#FAF9F6] overflow-hidden">
          {/* Background grid lines */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(#FAF9F6 1px, transparent 1px), linear-gradient(90deg, #FAF9F6 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-[#FFD43B] text-[#111111] px-3 py-1 rounded-full border border-[#FAF9F6] font-mono text-xs font-black">
                <Gamepad2 className="w-4 h-4" />
                <span>INTERACTIVE LAB PLAYGROUND</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl text-[#FAF9F6] tracking-wide leading-tight">
                TAKE A BREAK: PLAY 5 BUILT-IN RETRO ARCADE CLASSICS
              </h2>
              <p className="text-neutral-400 font-mono text-xs sm:text-sm leading-relaxed">
                Featuring real playable canvas implementations of Snake, Dino Run, Flappy Bird,
                Tetris, and Pac-Man built directly into a draggable physics board.
              </p>
            </div>

            <Link
              href="/playground"
              className="bg-[#FFD43B] hover:bg-[#FACC15] text-[#111111] px-8 py-4 rounded-2xl border-2 border-[#FAF9F6] font-mono text-sm font-black hard-shadow-sm flex items-center space-x-3 transition-transform hover:scale-105"
            >
              <span>ENTER THE ARCADE</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
