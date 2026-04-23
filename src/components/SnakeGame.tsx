import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 150;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  // Ref to hold the latest direction so we don't rapid-turn into ourselves
  const directionRef = useRef(direction);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setIsPaused(false);
    setScore(0);
  };

  useEffect(() => {
    setFood(generateFood(INITIAL_SNAKE));
  }, [generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ') {
        if (gameOver) resetGame();
        else setIsPaused(p => !p);
        return;
      }

      if (isPaused || gameOver) return;

      const { x, y } = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (y !== 1) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (y !== -1) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (x !== 1) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (x !== -1) directionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaused, gameOver]);

  useEffect(() => {
    if (isPaused || gameOver) return;

    const moveSnake = () => {
      setDirection(directionRef.current);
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
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => {
            const newScore = s + 10;
            setHighScore((hs) => Math.max(hs, newScore));
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 10);
    const interval = setInterval(moveSnake, speed);
    
    return () => clearInterval(interval);
  }, [snake, direction, food, isPaused, gameOver, generateFood, score]);

  return (
    <div className="w-full max-w-md bg-black/80 border-2 border-cyan-500/50 rounded-2xl p-6 backdrop-blur-md shadow-[0_0_40px_rgba(6,182,212,0.15)] flex flex-col gap-6 relative">
      <div className="flex justify-between items-center bg-cyan-950/30 px-4 py-3 rounded-xl border border-cyan-500/20 shadow-[inset_0_0_20px_rgba(6,182,212,0.1)]">
        <div className="font-mono text-cyan-400">
          <span className="text-xs uppercase tracking-widest opacity-70 block mb-1">Score</span>
          <span className="text-2xl font-bold font-mono">{score.toString().padStart(4, '0')}</span>
        </div>
        
        <div className="font-mono text-fuchsia-400 text-right">
          <span className="text-xs uppercase tracking-widest opacity-70 block mb-1">High Score</span>
          <span className="text-2xl font-bold font-mono">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative aspect-square w-full bg-slate-950 rounded-lg overflow-hidden border border-cyan-500/30 shadow-[inset_0_0_50px_rgba(0,0,0,1)]">
        {/* Grid lines background (optional tech aesthetic) */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ 
               backgroundImage: `linear-gradient(rgba(6, 182, 212, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.5) 1px, transparent 1px)`, 
               backgroundSize: `${100/GRID_SIZE}% ${100/GRID_SIZE}%` 
             }} 
        />

        {/* Game Area */}
        <div 
          className="absolute inset-0 grid" 
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnake = snake.some((segment) => segment.x === x && segment.y === y);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`w-full h-full relative flex items-center justify-center ${isSnake ? 'z-10' : ''}`}
              >
                {isSnake && (
                  <div className={`w-[90%] h-[90%] bg-cyan-400 rounded-sm ${isHead ? 'bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,1)]' : 'shadow-[0_0_5px_rgba(34,211,238,0.5)] opacity-80'}`} />
                )}
                {isFood && (
                  <div className="w-[80%] h-[80%] bg-fuchsia-500 rounded-full shadow-[0_0_10px_rgba(217,70,239,1)] animate-pulse" />
                )}
              </div>
            );
          })}
        </div>
        
        {/* Overlays */}
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-20">
            <div className="text-center">
              <h3 className="text-3xl font-black font-mono tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 filter drop-shadow-[0_0_10px_rgba(6,182,212,0.8)] mb-6">
                {gameOver ? 'SYSTEM FAILURE' : 'SYSTEM PAUSED'}
              </h3>
              
              <button 
                onClick={gameOver ? resetGame : () => setIsPaused(false)}
                className="group relative px-6 py-3 font-mono font-bold text-white uppercase tracking-wider overflow-hidden rounded border border-white/20 transition-all hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] bg-slate-900/50"
              >
                <div className="absolute inset-0 w-0 bg-cyan-500/20 transition-all duration-300 ease-out group-hover:w-full"></div>
                <span className="relative flex items-center justify-center gap-2">
                  {gameOver ? <><RotateCcw size={18} /> Reboot</> : <><Play size={18} /> Resume</>}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center text-xs font-mono text-cyan-600/60 uppercase tracking-widest">
        <span>Use <span className="text-cyan-400 font-bold">W A S D</span> or Arrows to move</span>
        <span><span className="text-cyan-400 font-bold">SPACE</span> to Pause/Resume</span>
      </div>
    </div>
  );
}
