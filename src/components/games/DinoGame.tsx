"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Play, RotateCcw, Trophy, Gauge } from "lucide-react";

type Difficulty = "easy" | "medium" | "hard";

const DIFFICULTY_CONFIG: Record<Difficulty, { initialSpeed: number; minGap: number; maxHeight: number; color: string }> = {
  easy: { initialSpeed: 3.6, minGap: 1400, maxHeight: 26, color: "#10B981" },
  medium: { initialSpeed: 5.5, minGap: 950, maxHeight: 35, color: "#F59E0B" },
  hard: { initialSpeed: 7.8, minGap: 650, maxHeight: 42, color: "#EF4444" },
};

export default function DinoGame() {
  const [difficulty, setDifficulty] = useState<Difficulty>("easy"); // Default to friendly EASY
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const difficultyRef = useRef(difficulty);
  difficultyRef.current = difficulty;

  // Physics state stored in refs for 60fps canvas loop
  const gameStateRef = useRef({
    dinoY: 0,
    velocity: 0,
    isJumping: false,
    obstacles: [] as { x: number; width: number; height: number }[],
    speed: 3.6,
    lastObstacleTime: 0,
    score: 0,
  });

  const jump = useCallback(() => {
    if (!isPlaying) {
      startGame();
      return;
    }
    const state = gameStateRef.current;
    if (!state.isJumping) {
      // Jump impulse
      state.velocity = -12;
      state.isJumping = true;
    }
  }, [isPlaying]);

  const startGame = () => {
    const config = DIFFICULTY_CONFIG[difficultyRef.current];
    gameStateRef.current = {
      dinoY: 0,
      velocity: 0,
      isJumping: false,
      obstacles: [{ x: 450, width: 16, height: config.maxHeight - 5 }],
      speed: config.initialSpeed,
      lastObstacleTime: Date.now(),
      score: 0,
    };
    setScore(0);
    setGameOver(false);
    setIsPlaying(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.key === "ArrowUp") {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [jump]);

  // Main Canvas Render Loop
  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const groundY = 160;
    const dinoX = 40;
    const dinoWidth = 26;
    const dinoHeight = 32;

    const loop = () => {
      const state = gameStateRef.current;
      const config = DIFFICULTY_CONFIG[difficultyRef.current];

      // Update Dino physics
      state.velocity += 0.65; // Gravity
      state.dinoY += state.velocity;

      if (state.dinoY >= 0) {
        state.dinoY = 0;
        state.velocity = 0;
        state.isJumping = false;
      }

      // Spawn obstacles based on difficulty gap
      const now = Date.now();
      if (now - state.lastObstacleTime > config.minGap) {
        if (Math.random() > 0.35) {
          const height = Math.random() > 0.5 ? config.maxHeight : config.maxHeight - 8;
          state.obstacles.push({
            x: canvas.width + 20,
            width: 16,
            height: height,
          });
          state.lastObstacleTime = now;
        }
      }

      // Move obstacles & collision check
      for (let i = state.obstacles.length - 1; i >= 0; i--) {
        const obs = state.obstacles[i];
        obs.x -= state.speed;

        // Collision Check (AABB)
        const dinoActualY = groundY - dinoHeight + state.dinoY;
        const obsActualY = groundY - obs.height;

        if (
          dinoX < obs.x + obs.width &&
          dinoX + dinoWidth > obs.x &&
          dinoActualY < obsActualY + obs.height &&
          dinoActualY + dinoHeight > obsActualY
        ) {
          // Collision!
          setGameOver(true);
          setIsPlaying(false);
          return;
        }

        // Remove offscreen
        if (obs.x < -30) {
          state.obstacles.splice(i, 1);
        }
      }

      // Update score & subtle speed ramp
      state.score += 1;
      if (state.score % 600 === 0 && state.speed < 10) {
        state.speed += 0.3;
      }
      setScore(Math.floor(state.score / 6));
      setHighScore((hs) => Math.max(hs, Math.floor(state.score / 6)));

      // CLEAR & DRAW
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background Paper
      ctx.fillStyle = "#FAF8F5";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Ground Line
      ctx.strokeStyle = "#18181B";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(canvas.width, groundY);
      ctx.stroke();

      // Ground dashes
      ctx.lineWidth = 1;
      for (let x = 10; x < canvas.width; x += 35) {
        ctx.beginPath();
        ctx.moveTo(x, groundY + 6);
        ctx.lineTo(x + 14, groundY + 6);
        ctx.stroke();
      }

      // Draw Dino (Vector pixel aesthetic)
      const currentDinoY = groundY - dinoHeight + state.dinoY;
      ctx.fillStyle = "#18181B";
      // Body
      ctx.fillRect(dinoX, currentDinoY, dinoWidth, dinoHeight);
      // Eye
      ctx.fillStyle = "#FAF8F5";
      ctx.fillRect(dinoX + dinoWidth - 8, currentDinoY + 4, 4, 4);
      // Feet
      ctx.fillStyle = "#18181B";
      if (!state.isJumping) {
        const step = Math.floor(state.score / 5) % 2;
        if (step === 0) {
          ctx.fillRect(dinoX + 4, currentDinoY + dinoHeight, 6, 4);
        } else {
          ctx.fillRect(dinoX + dinoWidth - 10, currentDinoY + dinoHeight, 6, 4);
        }
      }

      // Draw Obstacles (Cactus)
      ctx.fillStyle = "#FF5500";
      ctx.strokeStyle = "#18181B";
      ctx.lineWidth = 2;
      state.obstacles.forEach((obs) => {
        const obsY = groundY - obs.height;
        ctx.fillRect(obs.x, obsY, obs.width, obs.height);
        ctx.strokeRect(obs.x, obsY, obs.width, obs.height);
        // Cactus arms
        ctx.fillRect(obs.x - 5, obsY + 8, 5, 8);
        ctx.fillRect(obs.x + obs.width, obsY + 12, 5, 8);
      });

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
          <span>DISTANCE: {score}m</span>
          <span
            className="text-[9px] px-1.5 py-0.2 rounded font-black uppercase"
            style={{ backgroundColor: DIFFICULTY_CONFIG[difficulty].color, color: "#111111" }}
          >
            {difficulty}
          </span>
        </div>
        <div className="flex items-center space-x-1 text-[#FFD43B]">
          <Trophy className="w-3.5 h-3.5" />
          <span>RECORD: {highScore}m</span>
        </div>
      </div>

      {/* Canvas Area */}
      <div
        onClick={jump}
        className="relative w-full aspect-[2/1] bg-[#FAF8F5] border-2 border-[#111111] cursor-pointer overflow-hidden"
      >
        <canvas
          ref={canvasRef}
          width={500}
          height={200}
          className="w-full h-full block"
        />

        {/* Start / Game Over overlay */}
        {!isPlaying && (
          <div className="absolute inset-0 bg-white/85 backdrop-blur-xs flex flex-col items-center justify-center p-4">
            {gameOver ? (
              <div className="text-center">
                <p className="font-mono text-xl font-black text-[#EF4444] mb-1">
                  OBSTACLE IMPACT!
                </p>
                <p className="font-mono text-xs text-[#52525B] mb-4">
                  DISTANCE: {score}m ({difficulty.toUpperCase()})
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    startGame();
                  }}
                  className="bg-[#FFD43B] hover:bg-[#FACC15] text-[#111111] px-4 py-2 rounded-lg font-mono text-xs font-black border-2 border-[#111111] hard-shadow-sm inline-flex items-center space-x-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>JUMP AGAIN</span>
                </button>
              </div>
            ) : (
              <div className="text-center">
                <p className="font-mono text-base font-bold text-[#111111] mb-1">
                  VECTOR DINO RUNNER
                </p>
                <p className="font-mono text-xs text-[#52525B] mb-4">
                  Level: <strong className="text-[#111111] uppercase">{difficulty}</strong> • Space or Click to Jump.
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    startGame();
                  }}
                  className="bg-[#FFD43B] hover:bg-[#FACC15] text-[#111111] px-5 py-2.5 rounded-lg font-mono text-xs font-black border-2 border-[#111111] hard-shadow-sm inline-flex items-center space-x-1.5"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>START RUN</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Tap to Jump Bar */}
      <button
        onClick={jump}
        className="w-full bg-white hover:bg-[#FFD43B] border-2 border-t-0 border-[#111111] py-3 rounded-b-xl font-mono text-xs font-black text-[#111111] transition-colors"
      >
        TAP / SPACE / CLICK TO JUMP
      </button>
    </div>
  );
}
