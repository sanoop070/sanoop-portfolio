"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Play, RotateCcw, Trophy, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";

const GRID_SIZE = 20;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([
    { x: 10, y: 10 },
    { x: 10, y: 11 },
    { x: 10, y: 12 },
  ]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const directionRef = useRef(direction);
  directionRef.current = direction;

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      const collides = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!collides) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    const initialSnake = [
      { x: 10, y: 10 },
      { x: 10, y: 11 },
      { x: 10, y: 12 },
    ];
    setSnake(initialSnake);
    setDirection({ x: 0, y: -1 });
    setFood(generateFood(initialSnake));
    setScore(0);
    setGameOver(false);
    setIsPlaying(true);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const cur = directionRef.current;
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
      if (cur.y === 0) setDirection({ x: 0, y: -1 });
    } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
      if (cur.y === 0) setDirection({ x: 0, y: 1 });
    } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      if (cur.x === 0) setDirection({ x: -1, y: 0 });
    } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      if (cur.x === 0) setDirection({ x: 1, y: 0 });
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const interval = setInterval(() => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        // Check wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          setIsPlaying(false);
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some((seg) => seg.x === newHead.x && seg.y === newHead.y)) {
          setGameOver(true);
          setIsPlaying(false);
          return prevSnake;
        }

        // Check food collision
        const ateFood = newHead.x === food.x && newHead.y === food.y;
        const newSnake = [newHead, ...prevSnake];

        if (ateFood) {
          setScore((s) => {
            const nextScore = s + 10;
            setHighScore((hs) => Math.max(hs, nextScore));
            return nextScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, 110);

    return () => clearInterval(interval);
  }, [isPlaying, gameOver, food, generateFood]);

  return (
    <div className="flex flex-col items-center">
      {/* Score Header */}
      <div className="w-full flex items-center justify-between bg-[#111111] text-[#A7F3D0] px-4 py-2 rounded-t-xl font-mono text-xs font-bold border-b border-[#222]">
        <div className="flex items-center space-x-2">
          <span>SCORE: {score}</span>
        </div>
        <div className="flex items-center space-x-1 text-[#FFD43B]">
          <Trophy className="w-3.5 h-3.5" />
          <span>BEST: {highScore}</span>
        </div>
      </div>

      {/* Retro CRT / Terminal Matrix Screen */}
      <div className="relative w-full aspect-square bg-[#051F0D] border-x-2 border-b-2 border-[#111111] overflow-hidden flex items-center justify-center p-2">
        {/* Subtle CRT Scanline overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.4) 50%)",
            backgroundSize: "100% 4px",
          }}
        />

        {/* 20x20 Grid Display */}
        <div
          className="w-full h-full grid"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
            const x = idx % GRID_SIZE;
            const y = Math.floor(idx / GRID_SIZE);

            const isHead = snake[0]?.x === x && snake[0]?.y === y;
            const isBody = snake.slice(1).some((s) => s.x === x && s.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={idx}
                className="w-full h-full flex items-center justify-center border-[0.5px] border-[#0A3317]"
              >
                {isHead && (
                  <div className="w-full h-full bg-[#34D399] rounded-sm shadow-sm shadow-[#34D399]" />
                )}
                {isBody && (
                  <div className="w-[85%] h-[85%] bg-[#059669] rounded-sm" />
                )}
                {isFood && (
                  <div className="w-[80%] h-[80%] bg-[#EF4444] rounded-full animate-pulse shadow-sm shadow-[#EF4444]" />
                )}
              </div>
            );
          })}
        </div>

        {/* Overlay when game over or not playing */}
        {!isPlaying && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center z-10">
            {gameOver ? (
              <>
                <p className="font-mono text-xl font-black text-[#EF4444] mb-1">
                  CRASH DETECTED
                </p>
                <p className="font-mono text-xs text-white mb-4">
                  FINAL SCORE: {score}
                </p>
                <button
                  onClick={resetGame}
                  className="bg-[#34D399] text-[#111111] px-4 py-2 rounded-lg font-mono text-xs font-black border-2 border-white hard-shadow-sm flex items-center space-x-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>PLAY AGAIN</span>
                </button>
              </>
            ) : (
              <>
                <p className="font-mono text-base font-bold text-[#34D399] mb-1">
                  TERMINAL SNAKE 2.0
                </p>
                <p className="font-mono text-[11px] text-neutral-400 mb-4 max-w-xs">
                  Use Arrow keys or WASD to navigate. Eat red packets to grow.
                </p>
                <button
                  onClick={resetGame}
                  className="bg-[#34D399] hover:bg-emerald-400 text-[#111111] px-5 py-2.5 rounded-lg font-mono text-xs font-black border-2 border-white hard-shadow-sm flex items-center space-x-1.5"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>START RUN</span>
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* D-Pad controls for Mobile & Easy Play */}
      <div className="w-full bg-[#FAF9F6] border-2 border-t-0 border-[#111111] p-3 rounded-b-xl flex flex-col items-center">
        <div className="grid grid-cols-3 gap-1.5 w-36">
          <div />
          <button
            onClick={() => {
              if (directionRef.current.y === 0) setDirection({ x: 0, y: -1 });
            }}
            className="p-2 bg-white border border-[#111111] rounded flex items-center justify-center hard-shadow-sm active:translate-y-0.5"
            aria-label="Up"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <div />
          <button
            onClick={() => {
              if (directionRef.current.x === 0) setDirection({ x: -1, y: 0 });
            }}
            className="p-2 bg-white border border-[#111111] rounded flex items-center justify-center hard-shadow-sm active:translate-y-0.5"
            aria-label="Left"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              if (directionRef.current.y === 0) setDirection({ x: 0, y: 1 });
            }}
            className="p-2 bg-white border border-[#111111] rounded flex items-center justify-center hard-shadow-sm active:translate-y-0.5"
            aria-label="Down"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              if (directionRef.current.x === 0) setDirection({ x: 1, y: 0 });
            }}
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
