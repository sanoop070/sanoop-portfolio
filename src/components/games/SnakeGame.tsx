"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Play, RotateCcw, Trophy, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Gauge } from "lucide-react";

const GRID_SIZE = 20;

type Point = { x: number; y: number };
type Difficulty = "easy" | "medium" | "hard";

const DIFFICULTY_SETTINGS: Record<Difficulty, { speed: number; label: string; color: string; scoreBonus: number }> = {
  easy: { speed: 165, label: "EASY", color: "#10B981", scoreBonus: 10 },
  medium: { speed: 110, label: "MEDIUM", color: "#F59E0B", scoreBonus: 15 },
  hard: { speed: 65, label: "HARD", color: "#EF4444", scoreBonus: 25 },
};

export default function SnakeGame() {
  const [difficulty, setDifficulty] = useState<Difficulty>("easy"); // Default to friendly EASY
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
  const difficultyRef = useRef(difficulty);
  difficultyRef.current = difficulty;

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

    const currentSpeed = DIFFICULTY_SETTINGS[difficulty].speed;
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
          const bonus = DIFFICULTY_SETTINGS[difficultyRef.current].scoreBonus;
          setScore((s) => {
            const nextScore = s + bonus;
            setHighScore((hs) => Math.max(hs, nextScore));
            return nextScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, currentSpeed);

    return () => clearInterval(interval);
  }, [isPlaying, gameOver, food, generateFood, difficulty]);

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

      {/* Score Header */}
      <div className="w-full flex items-center justify-between bg-[#111111] text-[#A7F3D0] px-4 py-2 font-mono text-xs font-bold border-b border-[#222]">
        <div className="flex items-center space-x-2">
          <span>SCORE: {score}</span>
          <span
            className="text-[9px] px-1.5 py-0.2 rounded font-black uppercase"
            style={{ backgroundColor: DIFFICULTY_SETTINGS[difficulty].color, color: "#111111" }}
          >
            {difficulty}
          </span>
        </div>
        <div className="flex items-center space-x-1 text-[#FFD43B]">
          <Trophy className="w-3.5 h-3.5" />
          <span>BEST: {highScore}</span>
        </div>
      </div>

      {/* Retro CRT / Terminal Matrix Screen */}
      <div className="relative w-full aspect-square bg-[#051F0D] border-x-2 border-b-2 border-[#111111] overflow-hidden flex items-center justify-center p-2">
        {/* CRT Scanline overlay */}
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
                  FINAL SCORE: {score} ({difficulty.toUpperCase()})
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
                  TERMINAL SNAKE
                </p>
                <p className="font-mono text-[11px] text-neutral-400 mb-4 max-w-xs">
                  Mode: <strong className="text-white uppercase">{difficulty}</strong> (Use top buttons to switch).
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

      {/* D-Pad controls */}
      <div className="w-full bg-[#FAF8F5] border-2 border-t-0 border-[#111111] p-3 rounded-b-xl flex flex-col items-center">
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
