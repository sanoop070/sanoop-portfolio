"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Play, RotateCcw, Trophy } from "lucide-react";

export default function FlappyBirdGame() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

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
    gameStateRef.current.velocity = -6.5;
  }, [isPlaying]);

  const startGame = () => {
    gameStateRef.current = {
      birdY: 140,
      velocity: -4,
      pipes: [
        { x: 300, topHeight: 80, passed: false },
        { x: 480, topHeight: 120, passed: false },
      ],
      score: 0,
      lastPipeX: 480,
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

    const gravity = 0.32;
    const birdX = 60;
    const birdSize = 20;
    const pipeWidth = 42;
    const pipeGap = 95;
    const pipeSpeed = 2.4;

    const loop = () => {
      const state = gameStateRef.current;

      // Gravity & Bird
      state.velocity += gravity;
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
        pipe.x -= pipeSpeed;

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
        const bottomPipeY = pipe.topHeight + pipeGap;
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
      if (!lastPipe || lastPipe.x < canvas.width - 160) {
        const minTop = 40;
        const maxTop = canvas.height - pipeGap - 50;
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
        ctx.strokeStyle = "#111111";
        ctx.lineWidth = 2;
        ctx.fillRect(pipe.x, 0, pipeWidth, pipe.topHeight);
        ctx.strokeRect(pipe.x, 0, pipeWidth, pipe.topHeight);

        // Pipe rim top
        ctx.fillRect(pipe.x - 3, pipe.topHeight - 12, pipeWidth + 6, 12);
        ctx.strokeRect(pipe.x - 3, pipe.topHeight - 12, pipeWidth + 6, 12);

        // Bottom Pipe
        const bY = pipe.topHeight + pipeGap;
        const bH = canvas.height - bY;
        ctx.fillRect(pipe.x, bY, pipeWidth, bH);
        ctx.strokeRect(pipe.x, bY, pipeWidth, bH);

        // Pipe rim bottom
        ctx.fillRect(pipe.x - 3, bY, pipeWidth + 6, 12);
        ctx.strokeRect(pipe.x - 3, bY, pipeWidth + 6, 12);
      });

      // Draw Bird (Yellow avatar with wing)
      ctx.save();
      ctx.translate(birdX + birdSize / 2, state.birdY + birdSize / 2);
      const angle = Math.min(Math.PI / 4, Math.max(-Math.PI / 4, state.velocity * 0.08));
      ctx.rotate(angle);

      // Bird body
      ctx.fillStyle = "#FFD43B";
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, birdSize / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Bird eye
      ctx.fillStyle = "#111111";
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
      {/* Header */}
      <div className="w-full flex items-center justify-between bg-[#111111] text-[#FAF9F6] px-4 py-2 rounded-t-xl font-mono text-xs font-bold">
        <span>GATES PASSED: {score}</span>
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
                  PIPES CLEARED: {score}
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
                  TACTILE FLAPPY FLIGHT
                </p>
                <p className="font-mono text-xs text-[#52525B] mb-4">
                  Tap / Space to counteract gravity and navigate the gate gaps.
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
