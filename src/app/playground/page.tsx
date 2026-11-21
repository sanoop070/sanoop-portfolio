"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Gamepad2, Move, Sparkles, Gauge } from "lucide-react";
import KineticScrambleTitle from "@/components/KineticScrambleTitle";
import SnakeGame from "@/components/games/SnakeGame";
import DinoGame from "@/components/games/DinoGame";
import FlappyBirdGame from "@/components/games/FlappyBirdGame";
import TetrisGame from "@/components/games/TetrisGame";
import PacmanGame from "@/components/games/PacmanGame";

const ARCADE_GAMES = [
  {
    id: "snake",
    title: "TERMINAL SNAKE",
    genre: "MATRIX EATER",
    tapeColor: "#A7F3D0", // Soft Mint
    label: "01. SNAKE",
    component: SnakeGame,
  },
  {
    id: "dino",
    title: "VECTOR DINO RUNNER",
    genre: "OBSTACLE JUMPER",
    tapeColor: "#FED7AA", // Soft Peach
    label: "02. DINO RUN",
    component: DinoGame,
  },
  {
    id: "flappy",
    title: "GRAVITY FLAPPY BIRD",
    genre: "PHYSICS TAP",
    tapeColor: "#BAE6FD", // Soft Sky
    label: "03. FLAPPY BIRD",
    component: FlappyBirdGame,
  },
  {
    id: "tetris",
    title: "TETRIS MATRIX",
    genre: "BLOCK DROP PUZZLE",
    tapeColor: "#DDD6FE", // Soft Lavender
    label: "04. TETRIS",
    component: TetrisGame,
  },
  {
    id: "pacman",
    title: "ARCADE PAC-MAN",
    genre: "LABYRINTH MAZE",
    tapeColor: "#FEF08A", // Soft Yellow
    label: "05. PAC-MAN",
    component: PacmanGame,
  },
];

export default function PlaygroundPage() {
  const [activeGameId, setActiveGameId] = useState<string>("snake");

  const activeGame = ARCADE_GAMES.find((g) => g.id === activeGameId) || ARCADE_GAMES[0];
  const ActiveGameComponent = activeGame.component;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
      {/* Header */}
      <div className="mb-12 pb-8 border-b-2 border-[#18181B]/15">
        <div className="flex items-center space-x-2 font-mono text-xs font-bold text-[#52525B] uppercase tracking-widest mb-2">
          <Gamepad2 className="w-4 h-4 text-[#FF5500]" />
          <span>INTERACTIVE RETRO 2D ARCADE // DRAGGABLE CABINET</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <KineticScrambleTitle
            text="PLAYGROUND"
            className="text-6xl sm:text-8xl md:text-9xl font-black leading-none tracking-tight"
          />
          <div className="space-y-2">
            <p
              className="font-handwriting text-2xl text-[#FF5500] max-w-md -rotate-1"
              style={{ fontFamily: "var(--font-handwriting), cursive" }}
            >
              Every engineering lab needs recreation. Now equipped with Easy, Medium, and Hard difficulty modes!
            </p>
            <div className="flex items-center space-x-3 font-mono text-xs text-[#52525B]">
              <div className="flex items-center space-x-1">
                <Gauge className="w-3.5 h-3.5 text-emerald-600" />
                <span>3 Skill Tiers</span>
              </div>
              <span>•</span>
              <div className="flex items-center space-x-1">
                <Move className="w-3.5 h-3.5 text-blue-600" />
                <span>Draggable physics</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pastel Tape Game Selector Cartridges */}
      <div className="flex flex-wrap gap-3 mb-10 items-center justify-center sm:justify-start">
        {ARCADE_GAMES.map((game) => {
          const isSelected = game.id === activeGameId;
          return (
            <button
              key={game.id}
              onClick={() => setActiveGameId(game.id)}
              className="relative px-5 py-2.5 rounded-lg border-[1.5px] border-[#18181B] font-mono text-xs font-black tracking-wider transition-all cursor-pointer group"
              style={{
                backgroundColor: game.tapeColor,
                boxShadow: isSelected ? "3px 3px 0px #18181B" : "1.5px 1.5px 0px #18181B",
                transform: isSelected ? "translateY(-1.5px)" : "none",
              }}
            >
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-[#18181B] opacity-70 group-hover:scale-125 transition-transform" />
                <span>{game.label}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Draggable Arcade Cabinet Physics Board */}
      <div className="relative w-full min-h-[680px] bg-[#FAF8F5] border-[1.5px] border-dashed border-[#18181B]/40 rounded-3xl p-4 sm:p-8 flex items-center justify-center overflow-hidden">
        {/* Background Grid Accent */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(#18181B 1.5px, transparent 1.5px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Floating Instruction Annotation */}
        <div className="absolute top-4 right-6 hidden md:flex items-center space-x-2 font-handwriting text-xl text-[#52525B] -rotate-2 select-none pointer-events-none">
          <Sparkles className="w-4 h-4 text-[#FFD43B]" />
          <span style={{ fontFamily: "var(--font-handwriting), cursive" }}>
            grab the top bar to drag the cabinet anywhere on the desk!
          </span>
        </div>

        {/* Draggable Arcade Cabinet */}
        <motion.div
          drag
          dragConstraints={{ left: -150, right: 150, top: -100, bottom: 100 }}
          dragElastic={0.2}
          whileDrag={{ scale: 1.02, cursor: "grabbing" }}
          className="relative w-full max-w-lg bg-white/95 border-[1.5px] border-[#18181B] rounded-3xl p-5 sm:p-7 hard-shadow-xl z-10 cursor-grab"
          style={{
            boxShadow: "0 20px 30px -10px rgba(0,0,0,0.1), 6px 6px 0px #18181B",
          }}
        >
          {/* Top Tape Strips */}
          <div
            className="absolute -top-3.5 left-12 w-28 h-6 tape-strip z-20 pointer-events-none -rotate-2"
            style={{ backgroundColor: activeGame.tapeColor }}
          />

          {/* Cabinet Header / Drag Grip */}
          <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b-[1.5px] border-[#18181B] select-none">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-[#EF4444] border border-[#18181B]" />
              <div className="w-3 h-3 rounded-full bg-[#FACC15] border border-[#18181B]" />
              <div className="w-3 h-3 rounded-full bg-[#10B981] border border-[#18181B]" />
              <span className="font-mono text-xs font-black tracking-widest text-[#18181B] ml-2">
                {activeGame.title}
              </span>
            </div>

            <div className="flex items-center space-x-2 text-[#52525B]">
              <span className="font-mono text-[10px] font-bold bg-[#FAF8F5] border border-[#18181B] px-2 py-0.5 rounded">
                DRAG ME
              </span>
              <Move className="w-4 h-4" />
            </div>
          </div>

          {/* Active Game Cabinet Body */}
          <div className="w-full">
            <ActiveGameComponent />
          </div>

          {/* Cabinet Base Foil */}
          <div className="mt-4 pt-3 border-t-[1.5px] border-[#18181B]/15 flex items-center justify-between font-mono text-[10px] text-[#52525B]">
            <span>ENGINEERING LAB ARCADE // UNIT-0{ARCADE_GAMES.findIndex((g) => g.id === activeGameId) + 1}</span>
            <span className="text-[#18181B] font-bold">READY TO PLAY</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
