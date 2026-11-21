"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Play, RotateCcw, Trophy, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Gauge } from "lucide-react";

type Difficulty = "easy" | "medium" | "hard";

const DIFFICULTY_GHOST: Record<Difficulty, { ghostInterval: number; randomChance: number; color: string }> = {
  easy: { ghostInterval: 380, randomChance: 0.65, color: "#10B981" },
  medium: { ghostInterval: 240, randomChance: 0.25, color: "#F59E0B" },
  hard: { ghostInterval: 175, randomChance: 0.05, color: "#EF4444" },
};

// 15x15 Maze layout: 1 = wall, 0 = dot, 2 = empty
const INITIAL_MAZE = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1],
  [1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 1],
  [1, 1, 0, 1, 0, 1, 2, 2, 2, 1, 0, 1, 0, 1, 1],
  [1, 0, 0, 1, 0, 1, 2, 2, 2, 1, 0, 1, 0, 0, 1],
  [1, 0, 1, 1, 0, 0, 0, 2, 0, 0, 0, 1, 1, 0, 1],
  [1, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 0, 1],
  [1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 1],
  [1, 0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 0, 1],
  [1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1],
  [1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];

export default function PacmanGame() {
  const [difficulty, setDifficulty] = useState<Difficulty>("easy"); // Default to friendly EASY
  const [maze, setMaze] = useState(INITIAL_MAZE);
  const [pacman, setPacman] = useState({ x: 7, y: 11 });
  const [ghost, setGhost] = useState({ x: 7, y: 6 });
  const [direction, setDirection] = useState({ x: 0, y: 0 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [chomp, setChomp] = useState(false);

  const directionRef = useRef(direction);
  directionRef.current = direction;
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;
  const difficultyRef = useRef(difficulty);
  difficultyRef.current = difficulty;

  const resetGame = () => {
    setMaze(INITIAL_MAZE.map((row) => [...row]));
    setPacman({ x: 7, y: 11 });
    setGhost({ x: 7, y: 6 });
    setDirection({ x: 0, y: 0 });
    setScore(0);
    setGameOver(false);
    setIsPlaying(true);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isPlayingRef.current) return;
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
      setDirection({ x: 0, y: -1 });
    } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
      setDirection({ x: 0, y: 1 });
    } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      setDirection({ x: -1, y: 0 });
    } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      setDirection({ x: 1, y: 0 });
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Pacman tick (player movement)
  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const interval = setInterval(() => {
      setChomp((c) => !c);

      setPacman((prev) => {
        const nextX = prev.x + directionRef.current.x;
        const nextY = prev.y + directionRef.current.y;

        // Check wall collision
        if (maze[nextY] && maze[nextY][nextX] !== 1) {
          // Eat dot
          if (maze[nextY][nextX] === 0) {
            setMaze((m) => {
              const updated = m.map((row) => [...row]);
              updated[nextY][nextX] = 2; // eaten
              return updated;
            });
            setScore((s) => {
              const nextScore = s + 10;
              setHighScore((hs) => Math.max(hs, nextScore));
              return nextScore;
            });
          }
          return { x: nextX, y: nextY };
        }
        return prev;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [isPlaying, gameOver, maze]);

  // Ghost tick (AI movement tuned by difficulty)
  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const ghostInterval = DIFFICULTY_GHOST[difficulty].ghostInterval;
    const interval = setInterval(() => {
      setGhost((g) => {
        const possibleMoves: { x: number; y: number }[] = [
          { x: g.x + 1, y: g.y },
          { x: g.x - 1, y: g.y },
          { x: g.x, y: g.y + 1 },
          { x: g.x, y: g.y - 1 },
        ].filter((p) => maze[p.y] && maze[p.y][p.x] !== 1);

        if (possibleMoves.length === 0) return g;

        // Sort moves by distance to player
        possibleMoves.sort((a, b) => {
          const distA = Math.hypot(a.x - pacman.x, a.y - pacman.y);
          const distB = Math.hypot(b.x - pacman.x, b.y - pacman.y);
          return distA - distB;
        });

        // Use difficulty chance for wandering
        const randomChance = DIFFICULTY_GHOST[difficultyRef.current].randomChance;
        const chosen =
          Math.random() < randomChance
            ? possibleMoves[Math.floor(Math.random() * possibleMoves.length)]
            : possibleMoves[0];

        // Ghost collision check
        if (chosen.x === pacman.x && chosen.y === pacman.y) {
          setGameOver(true);
          setIsPlaying(false);
        }

        return chosen;
      });
    }, ghostInterval);

    return () => clearInterval(interval);
  }, [isPlaying, gameOver, maze, pacman, difficulty]);

  return (
    <div className="flex flex-col items-center select-none">
      {/* Difficulty Selector Bar */}
      <div className="w-full flex items-center justify-between bg-[#1F2937] px-3 py-1.5 rounded-t-xl border-b border-[#374151] text-xs font-mono">
        <div className="flex items-center space-x-1 text-neutral-300">
          <Gauge className="w-3.5 h-3.5" />
          <span className="text-[10px] uppercase font-bold">LEVEL:</span>
        </div>
        <div className="flex items-center space-x-1.5">
          {(["easy", "medium", "hard"] as Difficulty[]).map((lvl) => (
            <button
              key={lvl}
              onClick={() => {
                setDifficulty(lvl);
                if (isPlaying) resetGame();
              }}
              className={`px-2.5 py-0.5 rounded text-[10px] font-black uppercase transition-all ${
                difficulty === lvl
                  ? "bg-white text-[#111111] shadow-xs scale-105"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Header */}
      <div className="w-full flex items-center justify-between bg-[#111111] text-[#FAF8F5] px-4 py-2 font-mono text-xs font-bold">
        <div className="flex items-center space-x-2">
          <span>DOTS // SCORE: {score}</span>
          <span
            className="text-[9px] px-1.5 py-0.2 rounded font-black uppercase"
            style={{ backgroundColor: DIFFICULTY_GHOST[difficulty].color, color: "#111111" }}
          >
            {difficulty}
          </span>
        </div>
        <div className="flex items-center space-x-1 text-[#FFD43B]">
          <Trophy className="w-3.5 h-3.5" />
          <span>BEST: {highScore}</span>
        </div>
      </div>

      {/* Retro Maze Screen */}
      <div className="relative w-full aspect-square bg-[#050515] border-x-2 border-b-2 border-[#111111] p-2 flex items-center justify-center">
        <div
          className="w-full h-full grid gap-[1px]"
          style={{
            gridTemplateColumns: `repeat(15, 1fr)`,
            gridTemplateRows: `repeat(15, 1fr)`,
          }}
        >
          {maze.flatMap((row, y) =>
            row.map((cell, x) => {
              const isPacman = pacman.x === x && pacman.y === y;
              const isGhost = ghost.x === x && ghost.y === y;

              if (isPacman) {
                return (
                  <div
                    key={`${y}-${x}`}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <div
                      className={`w-[85%] h-[85%] rounded-full bg-[#FFD43B] border border-[#111111] shadow-sm shadow-[#FFD43B] ${
                        chomp ? "scale-90" : "scale-100"
                      }`}
                    />
                  </div>
                );
              }

              if (isGhost) {
                return (
                  <div
                    key={`${y}-${x}`}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <div className="w-[85%] h-[85%] rounded-t-full bg-[#EF4444] border border-[#111111] shadow-sm shadow-[#EF4444]" />
                  </div>
                );
              }

              if (cell === 1) {
                // Wall
                return (
                  <div
                    key={`${y}-${x}`}
                    className="w-full h-full bg-[#1E3A8A] rounded-[2px] border border-[#3B82F6]/40"
                  />
                );
              }

              if (cell === 0) {
                // Dot
                return (
                  <div
                    key={`${y}-${x}`}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FDE047]" />
                  </div>
                );
              }

              // Empty corridor
              return <div key={`${y}-${x}`} className="w-full h-full" />;
            })
          )}
        </div>

        {/* Start / Game Over Overlay */}
        {!isPlaying && (
          <div className="absolute inset-0 bg-black/85 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center">
            {gameOver ? (
              <>
                <p className="font-mono text-xl font-black text-[#EF4444] mb-1">
                  CAUGHT BY GHOST!
                </p>
                <p className="font-mono text-xs text-neutral-300 mb-4">
                  FINAL SCORE: {score} ({difficulty.toUpperCase()})
                </p>
                <button
                  onClick={resetGame}
                  className="bg-[#FFD43B] hover:bg-[#FACC15] text-[#111111] px-4 py-2 rounded-lg font-mono text-xs font-black border-2 border-white hard-shadow-sm flex items-center space-x-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>PLAY AGAIN</span>
                </button>
              </>
            ) : (
              <>
                <p className="font-mono text-base font-bold text-[#FFD43B] mb-1">
                  PAC-MAN ARCADE MAZE
                </p>
                <p className="font-mono text-[11px] text-neutral-400 mb-4 max-w-xs">
                  Mode: <strong className="text-white uppercase">{difficulty}</strong>. Eat yellow dots in the maze and evade the ghost.
                </p>
                <button
                  onClick={resetGame}
                  className="bg-[#FFD43B] hover:bg-[#FACC15] text-[#111111] px-5 py-2.5 rounded-lg font-mono text-xs font-black border-2 border-white hard-shadow-sm flex items-center space-x-1.5"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>START MAZE</span>
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* D-Pad Controls */}
      <div className="w-full bg-[#FAF8F5] border-2 border-t-0 border-[#111111] p-3 rounded-b-xl flex flex-col items-center">
        <div className="grid grid-cols-3 gap-1.5 w-36">
          <div />
          <button
            onClick={() => setDirection({ x: 0, y: -1 })}
            className="p-2 bg-white border border-[#111111] rounded flex items-center justify-center hard-shadow-sm active:translate-y-0.5"
            aria-label="Up"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <div />
          <button
            onClick={() => setDirection({ x: -1, y: 0 })}
            className="p-2 bg-white border border-[#111111] rounded flex items-center justify-center hard-shadow-sm active:translate-y-0.5"
            aria-label="Left"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDirection({ x: 0, y: 1 })}
            className="p-2 bg-white border border-[#111111] rounded flex items-center justify-center hard-shadow-sm active:translate-y-0.5"
            aria-label="Down"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDirection({ x: 1, y: 0 })}
            className="p-2 bg-white border border-[#111111] rounded flex items-center justify-center hard-shadow-sm active:translate-y-0.5"
            aria-label="Right"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
