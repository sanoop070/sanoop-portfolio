"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Play, RotateCcw, Trophy, ArrowLeft, ArrowRight, ArrowDown, RotateCw } from "lucide-react";

const COLS = 10;
const ROWS = 20;

// Tetromino definitions
const TETROMINOES = {
  I: { shape: [[1, 1, 1, 1]], color: "#06B6D4" }, // Cyan
  O: { shape: [[1, 1], [1, 1]], color: "#FACC15" }, // Yellow
  T: { shape: [[0, 1, 0], [1, 1, 1]], color: "#A855F7" }, // Purple
  S: { shape: [[0, 1, 1], [1, 1, 0]], color: "#22C55E" }, // Green
  Z: { shape: [[1, 1, 0], [0, 1, 1]], color: "#EF4444" }, // Red
  J: { shape: [[1, 0, 0], [1, 1, 1]], color: "#3B82F6" }, // Blue
  L: { shape: [[0, 0, 1], [1, 1, 1]], color: "#F97316" }, // Orange
};

type TetrominoKey = keyof typeof TETROMINOES;
const KEYS = Object.keys(TETROMINOES) as TetrominoKey[];

export default function TetrisGame() {
  const [board, setBoard] = useState<(string | null)[][]>(() =>
    Array.from({ length: ROWS }, () => Array(COLS).fill(null))
  );
  const [currentPiece, setCurrentPiece] = useState<{
    shape: number[][];
    color: string;
    x: number;
    y: number;
  } | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [linesCleared, setLinesCleared] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;
  const boardRef = useRef(board);
  boardRef.current = board;
  const currentPieceRef = useRef(currentPiece);
  currentPieceRef.current = currentPiece;

  const getRandomPiece = useCallback(() => {
    const key = KEYS[Math.floor(Math.random() * KEYS.length)];
    const def = TETROMINOES[key];
    return {
      shape: def.shape,
      color: def.color,
      x: Math.floor((COLS - def.shape[0].length) / 2),
      y: 0,
    };
  }, []);

  const checkCollision = (
    piece: { shape: number[][]; x: number; y: number },
    targetBoard: (string | null)[][]
  ) => {
    for (let r = 0; r < piece.shape.length; r++) {
      for (let c = 0; c < piece.shape[r].length; c++) {
        if (piece.shape[r][c]) {
          const newX = piece.x + c;
          const newY = piece.y + r;
          if (newX < 0 || newX >= COLS || newY >= ROWS) return true;
          if (newY >= 0 && targetBoard[newY][newX] !== null) return true;
        }
      }
    }
    return false;
  };

  const lockPiece = useCallback(() => {
    const piece = currentPieceRef.current;
    if (!piece) return;

    const newBoard = boardRef.current.map((row) => [...row]);

    // Stamp piece onto board
    for (let r = 0; r < piece.shape.length; r++) {
      for (let c = 0; c < piece.shape[r].length; c++) {
        if (piece.shape[r][c]) {
          const y = piece.y + r;
          const x = piece.x + c;
          if (y >= 0 && y < ROWS && x >= 0 && x < COLS) {
            newBoard[y][x] = piece.color;
          }
        }
      }
    }

    // Clear filled rows
    let cleared = 0;
    const filteredBoard = newBoard.filter((row) => {
      const isFull = row.every((cell) => cell !== null);
      if (isFull) cleared++;
      return !isFull;
    });

    while (filteredBoard.length < ROWS) {
      filteredBoard.unshift(Array(COLS).fill(null));
    }

    if (cleared > 0) {
      const addedPoints = [0, 100, 300, 500, 800][cleared] || cleared * 200;
      setScore((s) => {
        const next = s + addedPoints;
        setHighScore((hs) => Math.max(hs, next));
        return next;
      });
      setLinesCleared((l) => l + cleared);
    }

    setBoard(filteredBoard);

    // Spawn next piece
    const nextPiece = getRandomPiece();
    if (checkCollision(nextPiece, filteredBoard)) {
      setGameOver(true);
      setIsPlaying(false);
      setCurrentPiece(null);
    } else {
      setCurrentPiece(nextPiece);
    }
  }, [getRandomPiece]);

  const moveLeft = useCallback(() => {
    const piece = currentPieceRef.current;
    if (!piece || !isPlayingRef.current) return;
    const next = { ...piece, x: piece.x - 1 };
    if (!checkCollision(next, boardRef.current)) {
      setCurrentPiece(next);
    }
  }, []);

  const moveRight = useCallback(() => {
    const piece = currentPieceRef.current;
    if (!piece || !isPlayingRef.current) return;
    const next = { ...piece, x: piece.x + 1 };
    if (!checkCollision(next, boardRef.current)) {
      setCurrentPiece(next);
    }
  }, []);

  const moveDown = useCallback(() => {
    const piece = currentPieceRef.current;
    if (!piece || !isPlayingRef.current) return;
    const next = { ...piece, y: piece.y + 1 };
    if (!checkCollision(next, boardRef.current)) {
      setCurrentPiece(next);
    } else {
      lockPiece();
    }
  }, [lockPiece]);

  const rotate = useCallback(() => {
    const piece = currentPieceRef.current;
    if (!piece || !isPlayingRef.current) return;
    // Transpose and reverse rows
    const rotated = piece.shape[0].map((_, index) =>
      piece.shape.map((row) => row[index]).reverse()
    );
    const next = { ...piece, shape: rotated };
    if (!checkCollision(next, boardRef.current)) {
      setCurrentPiece(next);
    }
  }, []);

  const startGame = () => {
    setBoard(Array.from({ length: ROWS }, () => Array(COLS).fill(null)));
    setScore(0);
    setLinesCleared(0);
    setGameOver(false);
    setIsPlaying(true);
    setCurrentPiece(getRandomPiece());
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlayingRef.current) return;
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        e.preventDefault();
        moveLeft();
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        e.preventDefault();
        moveRight();
      } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
        e.preventDefault();
        moveDown();
      } else if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        e.preventDefault();
        rotate();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [moveLeft, moveRight, moveDown, rotate]);

  // Tick interval for dropping piece
  useEffect(() => {
    if (!isPlaying || gameOver) return;
    const interval = setInterval(() => {
      moveDown();
    }, 550);
    return () => clearInterval(interval);
  }, [isPlaying, gameOver, moveDown]);

  // Render combined view with current dropping piece
  const displayGrid = board.map((row) => [...row]);
  if (currentPiece) {
    for (let r = 0; r < currentPiece.shape.length; r++) {
      for (let c = 0; c < currentPiece.shape[r].length; c++) {
        if (currentPiece.shape[r][c]) {
          const y = currentPiece.y + r;
          const x = currentPiece.x + c;
          if (y >= 0 && y < ROWS && x >= 0 && x < COLS) {
            displayGrid[y][x] = currentPiece.color;
          }
        }
      }
    }
  }

  return (
    <div className="flex flex-col items-center select-none">
      {/* Header */}
      <div className="w-full flex items-center justify-between bg-[#111111] text-[#FAF9F6] px-4 py-2 rounded-t-xl font-mono text-xs font-bold">
        <span>LINES: {linesCleared} | SCORE: {score}</span>
        <div className="flex items-center space-x-1 text-[#FFD43B]">
          <Trophy className="w-3.5 h-3.5" />
          <span>BEST: {highScore}</span>
        </div>
      </div>

      {/* Grid Canvas */}
      <div className="relative w-full aspect-[1/1.6] bg-[#0A0A0A] border-x-2 border-b-2 border-[#111111] p-1.5 flex items-center justify-center">
        <div
          className="w-full h-full grid gap-[1px]"
          style={{
            gridTemplateColumns: `repeat(${COLS}, 1fr)`,
            gridTemplateRows: `repeat(${ROWS}, 1fr)`,
          }}
        >
          {displayGrid.flatMap((row, r) =>
            row.map((cell, c) => (
              <div
                key={`${r}-${c}`}
                className="w-full h-full rounded-[1px] border-[0.5px] border-[#1E1E1E]"
                style={{
                  backgroundColor: cell || "#141414",
                  boxShadow: cell ? `inset 1px 1px 0px rgba(255,255,255,0.4)` : "none",
                }}
              />
            ))
          )}
        </div>

        {/* Start / Game Over Overlay */}
        {!isPlaying && (
          <div className="absolute inset-0 bg-black/85 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center">
            {gameOver ? (
              <>
                <p className="font-mono text-xl font-black text-[#EF4444] mb-1">
                  MATRIX STACK OVERFLOW!
                </p>
                <p className="font-mono text-xs text-neutral-300 mb-4">
                  LINES CLEARED: {linesCleared} // SCORE: {score}
                </p>
                <button
                  onClick={startGame}
                  className="bg-[#FFD43B] hover:bg-[#FACC15] text-[#111111] px-4 py-2 rounded-lg font-mono text-xs font-black border-2 border-white hard-shadow-sm flex items-center space-x-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>PLAY AGAIN</span>
                </button>
              </>
            ) : (
              <>
                <p className="font-mono text-base font-bold text-[#FFD43B] mb-1">
                  RETRO TETRIS PUZZLE
                </p>
                <p className="font-mono text-[11px] text-neutral-400 mb-4 max-w-xs">
                  Stack tetromino blocks and complete horizontal lines to clear.
                </p>
                <button
                  onClick={startGame}
                  className="bg-[#FFD43B] hover:bg-[#FACC15] text-[#111111] px-5 py-2.5 rounded-lg font-mono text-xs font-black border-2 border-white hard-shadow-sm flex items-center space-x-1.5"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>START GAME</span>
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* On-screen Controls */}
      <div className="w-full bg-[#FAF9F6] border-2 border-t-0 border-[#111111] p-3 rounded-b-xl flex items-center justify-around">
        <button
          onClick={moveLeft}
          className="p-2.5 bg-white border border-[#111111] rounded-lg hard-shadow-sm active:translate-y-0.5"
          aria-label="Move Left"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <button
          onClick={rotate}
          className="p-2.5 bg-[#FFD43B] border border-[#111111] rounded-lg hard-shadow-sm active:translate-y-0.5 font-mono text-xs font-bold flex items-center space-x-1"
          aria-label="Rotate"
        >
          <RotateCw className="w-4 h-4" />
          <span>ROTATE</span>
        </button>
        <button
          onClick={moveDown}
          className="p-2.5 bg-white border border-[#111111] rounded-lg hard-shadow-sm active:translate-y-0.5"
          aria-label="Soft Drop"
        >
          <ArrowDown className="w-4 h-4" />
        </button>
        <button
          onClick={moveRight}
          className="p-2.5 bg-white border border-[#111111] rounded-lg hard-shadow-sm active:translate-y-0.5"
          aria-label="Move Right"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
