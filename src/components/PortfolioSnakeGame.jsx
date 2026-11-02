import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Gamepad2, 
  X, 
  RotateCcw, 
  Trophy, 
  Flame, 
  ArrowUp, 
  ArrowDown, 
  ArrowLeft, 
  ArrowRight,
  Sparkles,
  Zap
} from 'lucide-react';

const GRID_SIZE = 24;
const INITIAL_SPEED = 110;

// Portfolio section triggers the snake can "eat"
const PORTFOLIO_SNACKS = [
  { name: 'About', target: '#about', icon: '👤' },
  { name: 'Projects', target: '#projects', icon: '🚀' },
  { name: 'Experience', target: '#experience', icon: '💼' },
  { name: 'Contact', target: '#contact', icon: '📫' },
  { name: 'Ollama LLM', target: '#projects', icon: '🤖' },
  { name: 'L&T / DRDO', target: '#projects', icon: '🛰️' },
  { name: 'Clean Arch', target: '#experience', icon: '⚡' },
];

export const PortfolioSnakeGame = ({ isOpen, onClose }) => {
  const [snake, setSnake] = useState([
    { x: 10, y: 12 },
    { x: 9, y: 12 },
    { x: 8, y: 12 }
  ]);
  const [direction, setDirection] = useState({ x: 1, y: 0 }); // 'RIGHT'
  const [nextDirection, setNextDirection] = useState({ x: 1, y: 0 });
  const [food, setFood] = useState({ x: 16, y: 12, ...PORTFOLIO_SNACKS[0] });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('sagar_snake_highscore') || '0', 10);
  });
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [eatenBanner, setEatenBanner] = useState(null);

  const boardRef = useRef(null);

  // Generate food not on snake body
  const spawnFood = useCallback((currentSnake) => {
    let newX, newY;
    let collision = true;
    while (collision) {
      newX = Math.floor(Math.random() * GRID_SIZE);
      newY = Math.floor(Math.random() * GRID_SIZE);
      collision = currentSnake.some((segment) => segment.x === newX && segment.y === newY);
    }
    const snackInfo = PORTFOLIO_SNACKS[Math.floor(Math.random() * PORTFOLIO_SNACKS.length)];
    return { x: newX, y: newY, ...snackInfo };
  }, []);

  const resetGame = () => {
    const initialSnake = [
      { x: 10, y: 12 },
      { x: 9, y: 12 },
      { x: 8, y: 12 }
    ];
    setSnake(initialSnake);
    setDirection({ x: 1, y: 0 });
    setNextDirection({ x: 1, y: 0 });
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood(spawnFood(initialSnake));
    setEatenBanner(null);
  };

  // Keyboard controls
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' || e.key === 'p' || e.key === 'P') {
        setIsPaused((p) => !p);
        return;
      }

      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        if (direction.y === 0) setNextDirection({ x: 0, y: -1 });
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        if (direction.y === 0) setNextDirection({ x: 0, y: 1 });
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        if (direction.x === 0) setNextDirection({ x: -1, y: 0 });
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        if (direction.x === 0) setNextDirection({ x: 1, y: 0 });
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, direction, onClose]);

  // Game Loop
  useEffect(() => {
    if (!isOpen || gameOver || isPaused) return;

    const interval = setInterval(() => {
      setDirection(nextDirection);

      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + nextDirection.x,
          y: head.y + nextDirection.y
        };

        // Wall collision (wrap around or wall death - standard walls)
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Self collision
        if (prevSnake.some((seg) => seg.x === newHead.x && seg.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        // Eat Food
        if (newHead.x === food.x && newHead.y === food.y) {
          const newScore = score + 10;
          setScore(newScore);
          if (newScore > highScore) {
            setHighScore(newScore);
            localStorage.setItem('sagar_snake_highscore', newScore.toString());
          }

          // Trigger section banner
          setEatenBanner(`Unlocked: ${food.name}`);
          setTimeout(() => setEatenBanner(null), 2500);

          const nextSnake = [newHead, ...prevSnake];
          setFood(spawnFood(nextSnake));
          return nextSnake;
        }

        // Normal move
        return [newHead, ...prevSnake.slice(0, -1)];
      });
    }, INITIAL_SPEED);

    return () => clearInterval(interval);
  }, [isOpen, gameOver, isPaused, nextDirection, food, score, highScore, spawnFood]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.94, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.94, opacity: 0, y: 20 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl bg-[#09090B] border border-white/10 rounded-3xl overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.95)]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-[#0D0D11] border-b border-white/[0.06]">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              </div>

              <div className="flex items-center gap-2 text-xs font-mono-code font-bold text-white tracking-wide">
                <Gamepad2 size={16} className="text-white" />
                <span>SAGAR_PORTFOLIO_SNAKE.EXE</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-xs font-mono-code bg-white/[0.05] px-3 py-1 rounded-full text-white/80">
                <Trophy size={13} className="text-white" />
                <span>Score: <strong className="text-white">{score}</strong></span>
                <span className="text-white/20">|</span>
                <span className="text-white/50">Best: {highScore}</span>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-full bg-white/[0.06] hover:bg-white text-white hover:text-black transition-all cursor-pointer"
                aria-label="Close game"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Main Board Viewport */}
          <div className="p-4 sm:p-6 flex flex-col items-center">
            
            {/* Notification Banner when unlocking portfolio snack */}
            <div className="h-7 mb-2 flex items-center justify-center">
              {eatenBanner && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white text-black text-xs font-mono-code font-bold shadow-md"
                >
                  <Sparkles size={12} />
                  <span>{eatenBanner}</span>
                </motion.div>
              )}
            </div>

            {/* Game Canvas Container */}
            <div 
              ref={boardRef}
              className="relative w-full aspect-square max-w-[420px] bg-[#050507] rounded-2xl border border-white/[0.08] overflow-hidden shadow-inner p-1"
            >
              {/* Subtle Internal Grid Lines */}
              <div 
                className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                style={{
                  backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
                  backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
                }}
              />

              {/* Snake Render */}
              {snake.map((segment, idx) => {
                const isHead = idx === 0;
                return (
                  <div
                    key={idx}
                    className={`absolute rounded-sm transition-all duration-75 ${
                      isHead 
                        ? 'bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)] z-20' 
                        : 'bg-white/80 z-10'
                    }`}
                    style={{
                      width: `${100 / GRID_SIZE}%`,
                      height: `${100 / GRID_SIZE}%`,
                      left: `${(segment.x / GRID_SIZE) * 100}%`,
                      top: `${(segment.y / GRID_SIZE) * 100}%`,
                    }}
                  />
                );
              })}

              {/* Food Render */}
              <div
                className="absolute flex items-center justify-center text-xs animate-bounce z-20"
                style={{
                  width: `${100 / GRID_SIZE}%`,
                  height: `${100 / GRID_SIZE}%`,
                  left: `${(food.x / GRID_SIZE) * 100}%`,
                  top: `${(food.y / GRID_SIZE) * 100}%`,
                }}
                title={food.name}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_#ffffff]" />
              </div>

              {/* Game Over Screen */}
              {gameOver && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 z-30 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center"
                >
                  <Flame size={38} className="text-white mb-2" />
                  <h3 className="text-xl font-bold text-white mb-1">Game Over</h3>
                  <p className="text-xs font-mono-code text-white/60 mb-5">
                    Final Score: <span className="text-white font-bold">{score}</span>
                  </p>
                  <button
                    onClick={resetGame}
                    className="btn-primary !text-xs !py-2.5 !px-5 flex items-center gap-2 cursor-pointer shadow-lg"
                  >
                    <RotateCcw size={14} />
                    <span>Play Again (Space)</span>
                  </button>
                </motion.div>
              )}

              {/* Paused Screen */}
              {isPaused && !gameOver && (
                <div className="absolute inset-0 z-30 bg-black/75 backdrop-blur-sm flex flex-col items-center justify-center">
                  <span className="text-sm font-mono-code font-bold uppercase tracking-widest text-white">
                    Game Paused
                  </span>
                  <span className="text-[11px] font-mono-code text-white/50 mt-1">
                    Press Space to Resume
                  </span>
                </div>
              )}
            </div>

            {/* Mobile / Touch Arrow Navigation D-Pad */}
            <div className="mt-5 flex flex-col items-center gap-1.5 sm:hidden">
              <button
                onClick={() => {
                  if (direction.y === 0) setNextDirection({ x: 0, y: -1 });
                }}
                className="p-3 bg-white/10 rounded-xl text-white active:bg-white active:text-black cursor-pointer"
              >
                <ArrowUp size={16} />
              </button>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    if (direction.x === 0) setNextDirection({ x: -1, y: 0 });
                  }}
                  className="p-3 bg-white/10 rounded-xl text-white active:bg-white active:text-black cursor-pointer"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  onClick={() => {
                    if (direction.y === 0) setNextDirection({ x: 0, y: 1 });
                  }}
                  className="p-3 bg-white/10 rounded-xl text-white active:bg-white active:text-black cursor-pointer"
                >
                  <ArrowDown size={16} />
                </button>
                <button
                  onClick={() => {
                    if (direction.x === 0) setNextDirection({ x: 1, y: 0 });
                  }}
                  className="p-3 bg-white/10 rounded-xl text-white active:bg-white active:text-black cursor-pointer"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Controls Helper */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 w-full text-[11px] font-mono-code text-white/40 px-2">
              <span className="hidden sm:inline">Use Arrow Keys or WASD to navigate</span>
              <span>Space: Pause / Restart</span>
              <span className="flex items-center gap-1 text-white/60">
                <Zap size={11} className="text-white" />
                <span>Eat snacks to level up</span>
              </span>
            </div>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
