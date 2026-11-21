"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Play, RotateCcw, Trophy } from "lucide-react";

export default function DinoGame() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Physics state stored in refs for 60fps canvas loop
  const gameStateRef = useRef({
    dinoY: 0,
    velocity: 0,
    isJumping: false,
    obstacles: [] as { x: number; width: number; height: number }[],
    speed: 5.5,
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
      state.velocity = -12;
      state.isJumping = true;
    }
  }, [isPlaying]);

  const startGame = () => {
    gameStateRef.current = {
      dinoY: 0,
      velocity: 0,
      isJumping: false,
      obstacles: [{ x: 450, width: 18, height: 35 }],
      speed: 5.5,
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

      // Update Dino physics
      state.velocity += 0.65; // Gravity
      state.dinoY += state.velocity;

      if (state.dinoY >= 0) {
        state.dinoY = 0;
        state.velocity = 0;
        state.isJumping = false;
      }

      // Spawn obstacles
      const now = Date.now();
      if (now - state.lastObstacleTime > Math.max(900, 2200 - state.speed * 120)) {
        if (Math.random() > 0.3) {
          const height = Math.random() > 0.5 ? 38 : 28;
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

      // Update score & speed
      state.score += 1;
      if (state.score % 500 === 0) {
        state.speed += 0.5;
      }
      setScore(Math.floor(state.score / 6));
      setHighScore((hs) => Math.max(hs, Math.floor(state.score / 6)));

      // CLEAR & DRAW
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background Paper
      ctx.fillStyle = "#FAF9F6";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Ground Line
      ctx.strokeStyle = "#111111";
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
      ctx.fillStyle = "#111111";
      // Body
      ctx.fillRect(dinoX, currentDinoY, dinoWidth, dinoHeight);
      // Eye
      ctx.fillStyle = "#FAF9F6";
      ctx.fillRect(dinoX + dinoWidth - 8, currentDinoY + 4, 4, 4);
      // Feet
      ctx.fillStyle = "#111111";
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
      ctx.strokeStyle = "#111111";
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
      {/* Header */}
      <div className="w-full flex items-center justify-between bg-[#111111] text-[#FAF9F6] px-4 py-2 rounded-t-xl font-mono text-xs font-bold">
        <span>RUNNER DISTANCE: {score}m</span>
        <div className="flex items-center space-x-1 text-[#FFD43B]">
          <Trophy className="w-3.5 h-3.5" />
          <span>RECORD: {highScore}m</span>
        </div>
      </div>

      {/* Canvas Area */}
      <div
        onClick={jump}
        className="relative w-full aspect-[2/1] bg-[#FAF9F6] border-2 border-[#111111] cursor-pointer overflow-hidden"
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
                  DISTANCE SURVIVED: {score} METERS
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
                  Press Space, Arrow Up, or Click to Jump over orange hazards.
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
