"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Play, RotateCcw, Trophy, Gauge } from "lucide-react";

type Difficulty = "easy" | "medium" | "hard";

const DIFFICULTY_SPECS: Record<Difficulty, { gravity: number; pipeGap: number; flapForce: number; speed: number; color: string }> = {
  easy: { gravity: 0.22, pipeGap: 135, flapForce: -5.4, speed: 1.8, color: "#10B981" },
  medium: { gravity: 0.32, pipeGap: 95, flapForce: -6.5, speed: 2.4, color: "#F59E0B" },
  hard: { gravity: 0.44, pipeGap: 75, flapForce: -7.5, speed: 3.1, color: "#EF4444" },
};

export default function FlappyBirdGame() {
  const [difficulty, setDifficulty] = useState<Difficulty>("easy"); // Default to friendly EASY
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const difficultyRef = useRef(difficulty);
  difficultyRef.current = difficulty;

  const gameStateRef = useRef({
    birdY: 150,
    velocity: 0,
    pipes: [] as { x: number; topHeight: number; passed: boolean }[],
    score: 0,
    lastPipeX: 300,
  });

  const flap = useCallback(() => {
    if (!isPlaying) {
      startGame();
      return;
    }
    const specs = DIFFICULTY_SPECS[difficultyRef.current];
    gameStateRef.current.velocity = specs.flapForce;
  }, [isPlaying]);

  const startGame = () => {
    const specs = DIFFICULTY_SPECS[difficultyRef.current];
    gameStateRef.current = {
      birdY: 140,
      velocity: -4,
      pipes: [
        { x: 300, topHeight: 70, passed: false },
        { x: 490, topHeight: 110, passed: false },
      ],
      score: 0,
      lastPipeX: 490,
    };
    setScore(0);
    setGameOver(false);
    setIsPlaying(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.key === "ArrowUp") {
        e.preventDefault();
        flap();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [flap]);

  // Main 60fps Loop
  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const birdX = 60;
    const birdSize = 20;
    const pipeWidth = 42;

    const loop = () => {
      const state = gameStateRef.current;
      const specs = DIFFICULTY_SPECS[difficultyRef.current];

      // Gravity & Bird
      state.velocity += specs.gravity;
      state.birdY += state.velocity;

      // Floor & Ceiling Collision
      if (state.birdY + birdSize >= canvas.height || state.birdY <= 0) {
        setGameOver(true);
        setIsPlaying(false);
        return;
      }

      // Move Pipes & Check Collision
      for (let i = state.pipes.length - 1; i >= 0; i--) {
        const pipe = state.pipes[i];
        pipe.x -= specs.speed;

        // Collision with top pipe
        if (
          birdX + birdSize > pipe.x &&
          birdX < pipe.x + pipeWidth &&
          state.birdY < pipe.topHeight
        ) {
          setGameOver(true);
          setIsPlaying(false);
          return;
        }

        // Collision with bottom pipe
        const bottomPipeY = pipe.topHeight + specs.pipeGap;
        if (
          birdX + birdSize > pipe.x &&
          birdX < pipe.x + pipeWidth &&
          state.birdY + birdSize > bottomPipeY
        ) {
          setGameOver(true);
          setIsPlaying(false);
          return;
        }

        // Score increment
        if (!pipe.passed && pipe.x + pipeWidth < birdX) {
          pipe.passed = true;
          state.score += 1;
          setScore(state.score);
          setHighScore((hs) => Math.max(hs, state.score));
        }

        // Remove offscreen
        if (pipe.x < -pipeWidth) {
          state.pipes.splice(i, 1);
        }
      }

      // Spawn new pipes
      const lastPipe = state.pipes[state.pipes.length - 1];
      if (!lastPipe || lastPipe.x < canvas.width - 170) {
        const minTop = 35;
        const maxTop = canvas.height - specs.pipeGap - 45;
        const randomTop = Math.floor(Math.random() * (maxTop - minTop)) + minTop;
        state.pipes.push({
          x: canvas.width + 20,
          topHeight: randomTop,
          passed: false,
        });
      }

      // CLEAR & RENDER
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Sky Background
      ctx.fillStyle = "#E0F2FE";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Cloud outlines
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(80, 50, 25, 0, Math.PI * 2);
      ctx.arc(110, 45, 30, 0, Math.PI * 2);
      ctx.arc(140, 50, 25, 0, Math.PI * 2);
      ctx.fill();

      // Draw Pipes
      state.pipes.forEach((pipe) => {
        // Top Pipe
        ctx.fillStyle = "#10B981";
        ctx.strokeStyle = "#18181B";
        ctx.lineWidth = 2;
        ctx.fillRect(pipe.x, 0, pipeWidth, pipe.topHeight);
        ctx.strokeRect(pipe.x, 0, pipeWidth, pipe.topHeight);

        // Pipe rim top
        ctx.fillRect(pipe.x - 3, pipe.topHeight - 12, pipeWidth + 6, 12);
        ctx.strokeRect(pipe.x - 3, pipe.topHeight - 12, pipeWidth + 6, 12);

        // Bottom Pipe
        const bY = pipe.topHeight + specs.pipeGap;
        const bH = canvas.height - bY;
        ctx.fillRect(pipe.x, bY, pipeWidth, bH);
        ctx.strokeRect(pipe.x, bY, pipeWidth, bH);

        // Pipe rim bottom
        ctx.fillRect(pipe.x - 3, bY, pipeWidth + 6, 12);
        ctx.strokeRect(pipe.x - 3, bY, pipeWidth + 6, 12);
      });

      // Draw Bird
      ctx.save();
      ctx.translate(birdX + birdSize / 2, state.birdY + birdSize / 2);
      const angle = Math.min(Math.PI / 4, Math.max(-Math.PI / 4, state.velocity * 0.08));
      ctx.rotate(angle);

      // Bird body
      ctx.fillStyle = "#FFD43B";
      ctx.strokeStyle = "#18181B";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, birdSize / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Bird eye
      ctx.fillStyle = "#18181B";
      ctx.beginPath();
      ctx.arc(4, -3, 3, 0, Math.PI * 2);
      ctx.fill();

      // Beak
      ctx.fillStyle = "#FF5500";
      ctx.beginPath();
      ctx.moveTo(8, -1);
      ctx.lineTo(15, 2);
      ctx.lineTo(8, 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.restore();

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, gameOver]);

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
                if (isPlaying) startGame();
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
          <span>GATES: {score}</span>
          <span
            className="text-[9px] px-1.5 py-0.2 rounded font-black uppercase"
            style={{ backgroundColor: DIFFICULTY_SPECS[difficulty].color, color: "#111111" }}
          >
            {difficulty}
          </span>
        </div>
        <div className="flex items-center space-x-1 text-[#FFD43B]">
          <Trophy className="w-3.5 h-3.5" />
          <span>BEST: {highScore}</span>
        </div>
      </div>

      {/* Canvas */}
      <div
        onClick={flap}
        className="relative w-full aspect-[4/3] bg-[#E0F2FE] border-2 border-[#111111] cursor-pointer overflow-hidden"
      >
        <canvas
          ref={canvasRef}
          width={400}
          height={300}
          className="w-full h-full block"
        />

        {/* Overlay */}
        {!isPlaying && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex flex-col items-center justify-center p-4">
            {gameOver ? (
              <div className="text-center">
                <p className="font-mono text-xl font-black text-[#EF4444] mb-1">
                  FLIGHT TERMINATED
                </p>
                <p className="font-mono text-xs text-[#52525B] mb-4">
                  PIPES CLEARED: {score} ({difficulty.toUpperCase()})
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    startGame();
                  }}
                  className="bg-[#FFD43B] hover:bg-[#FACC15] text-[#111111] px-4 py-2 rounded-lg font-mono text-xs font-black border-2 border-[#111111] hard-shadow-sm inline-flex items-center space-x-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>FLAP AGAIN</span>
                </button>
              </div>
            ) : (
              <div className="text-center">
                <p className="font-mono text-base font-bold text-[#111111] mb-1">
                  TACTILE FLAPPY BIRD
                </p>
                <p className="font-mono text-xs text-[#52525B] mb-4">
                  Level: <strong className="text-[#111111] uppercase">{difficulty}</strong> (Gap: {DIFFICULTY_SPECS[difficulty].pipeGap}px). Tap or Space to flap.
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    startGame();
                  }}
                  className="bg-[#FFD43B] hover:bg-[#FACC15] text-[#111111] px-5 py-2.5 rounded-lg font-mono text-xs font-black border-2 border-[#111111] hard-shadow-sm inline-flex items-center space-x-1.5"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>LAUNCH BIRD</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Tap Control */}
      <button
        onClick={flap}
        className="w-full bg-white hover:bg-[#FFD43B] border-2 border-t-0 border-[#111111] py-3 rounded-b-xl font-mono text-xs font-black text-[#111111] transition-colors"
      >
        TAP / SPACE / CLICK TO FLAP WINGS
      </button>
    </div>
  );
}
