import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Gamepad2, 
  RotateCcw, 
  CheckCircle2, 
  Copy, 
  Check, 
  Sparkles, 
  HelpCircle, 
  Terminal,
  Trophy
} from 'lucide-react';

/* -------------------------------------------------------------
   PROGRAMMING SNIPPETS (Clean Architecture, Sockets, Local LLM)
-------------------------------------------------------------- */
const SNIPPETS = [
  {
    id: 'las',
    file: 'defence_tracking_cubit.dart',
    title: 'L&T / DRDO Defence GIS',
    badge: 'Clean Architecture • BLoC',
    code: `class DefenceTrackingCubit extends Cubit<TrackingState> {
  final IGeospatialRepository _geoRepo;
  final OfflineSyncWorker _offlineQueue;

  Future<void> streamOperationalCoordinates() async {
    await _geoRepo.watchContinuousCoords()
      .where((sample) => sample.accuracy <= 10.0)
      .asyncMap((coord) => _offlineQueue.bufferOrDispatch(coord))
      .listen(
        (ack) => emit(TrackingState.live(ack)),
        onError: (err) => emit(TrackingState.offline(err)),
      );
  }
}`
  },
  {
    id: 'op',
    file: 'offline_socket_mesh.dart',
    title: 'Offline P2P Sockets',
    badge: 'TCP / UDP • Zero Internet',
    code: `class OfflineSocketMesh {
  RawDatagramSocket? _udpBroadcast;
  ServerSocket? _tcpServer;

  Future<void> bindAdHocMesh({required int meshPort}) async {
    _udpBroadcast = await RawDatagramSocket.bind(InternetAddress.anyIPv4, meshPort);
    _udpBroadcast?.broadcastEnabled = true;

    _tcpServer = await ServerSocket.bind(InternetAddress.anyIPv4, 8089);
    _tcpServer?.listen((peer) => peer.listen(_handleContinuousBinaryPacket));
  }
}`
  },
  {
    id: 'donna',
    file: 'ollama_inference_isolate.dart',
    title: 'Local LLM & Ollama',
    badge: 'DeepSeek • Background Stream',
    code: `Stream<String> promptLocalLLM({required String prompt}) async* {
  final client = HttpClient()..connectionTimeout = const Duration(seconds: 4);
  final req = await client.postUrl(Uri.parse('http://127.0.0.1:11434/api/generate'));
  req.add(utf8.encode(jsonEncode({'model': 'deepseek-r1:8b', 'prompt': prompt, 'stream': true})));

  final res = await req.close();
  yield* res.transform(utf8.decoder).transform(const LineSplitter());
}`
  }
];

/* -------------------------------------------------------------
   SUDOKU PUZZLES (Curated 9x9 Grids with Known Solutions)
-------------------------------------------------------------- */
const PUZZLE_SETS = [
  {
    initial: [
      [5, 3, 0, 0, 7, 0, 0, 0, 0],
      [6, 0, 0, 1, 9, 5, 0, 0, 0],
      [0, 9, 8, 0, 0, 0, 0, 6, 0],
      [8, 0, 0, 0, 6, 0, 0, 0, 3],
      [4, 0, 0, 8, 0, 3, 0, 0, 1],
      [7, 0, 0, 0, 2, 0, 0, 0, 6],
      [0, 6, 0, 0, 0, 0, 2, 8, 0],
      [0, 0, 0, 4, 1, 9, 0, 0, 5],
      [0, 0, 0, 0, 8, 0, 0, 7, 9],
    ],
    solution: [
      [5, 3, 4, 6, 7, 8, 9, 1, 2],
      [6, 7, 2, 1, 9, 5, 3, 4, 8],
      [1, 9, 8, 3, 4, 2, 5, 6, 7],
      [8, 5, 9, 7, 6, 1, 4, 2, 3],
      [4, 2, 6, 8, 5, 3, 7, 9, 1],
      [7, 1, 3, 9, 2, 4, 8, 5, 6],
      [9, 6, 1, 5, 3, 7, 2, 8, 4],
      [2, 8, 7, 4, 1, 9, 6, 3, 5],
      [3, 4, 5, 2, 8, 6, 1, 7, 9],
    ]
  },
  {
    initial: [
      [0, 0, 0, 2, 6, 0, 7, 0, 1],
      [6, 8, 0, 0, 7, 0, 0, 9, 0],
      [1, 9, 0, 0, 0, 4, 5, 0, 0],
      [8, 2, 0, 1, 0, 0, 0, 4, 0],
      [0, 0, 4, 6, 0, 2, 9, 0, 0],
      [0, 5, 0, 0, 0, 3, 0, 2, 8],
      [0, 0, 9, 3, 0, 0, 0, 7, 4],
      [0, 4, 0, 0, 5, 0, 0, 3, 6],
      [7, 0, 3, 0, 1, 8, 0, 0, 0],
    ],
    solution: [
      [4, 3, 5, 2, 6, 9, 7, 8, 1],
      [6, 8, 2, 5, 7, 1, 4, 9, 3],
      [1, 9, 7, 8, 3, 4, 5, 6, 2],
      [8, 2, 6, 1, 9, 5, 3, 4, 7],
      [3, 7, 4, 6, 8, 2, 9, 1, 5],
      [9, 5, 1, 7, 4, 3, 6, 2, 8],
      [5, 1, 9, 3, 2, 6, 8, 7, 4],
      [2, 4, 8, 9, 5, 7, 1, 3, 6],
      [7, 6, 3, 4, 1, 8, 2, 5, 9],
    ]
  }
];

const HeroProgrammingScene = () => {
  const [viewMode, setViewMode] = useState('code'); // 'code' | 'sudoku'
  const [codeTab, setCodeTab] = useState(0);
  const [copied, setCopied] = useState(false);

  // Sudoku State
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [grid, setGrid] = useState(PUZZLE_SETS[0].initial);
  const [selectedCell, setSelectedCell] = useState([0, 2]); // default [r, c]
  const [isCompleted, setIsCompleted] = useState(false);
  const [errors, setErrors] = useState(new Set());

  const currentSnippet = SNIPPETS[codeTab];

  // Reset Sudoku
  const resetSudoku = (pIdx = puzzleIndex) => {
    setGrid(PUZZLE_SETS[pIdx].initial.map((row) => [...row]));
    setSelectedCell([0, 0]);
    setIsCompleted(false);
    setErrors(new Set());
  };

  const handleCellClick = (r, c) => {
    setSelectedCell([r, c]);
  };

  const handleNumberInput = useCallback((num) => {
    if (!selectedCell) return;
    const [r, c] = selectedCell;
    const initialVal = PUZZLE_SETS[puzzleIndex].initial[r][c];
    if (initialVal !== 0) return; // Cannot edit pre-filled clues

    const newGrid = grid.map((row) => [...row]);
    newGrid[r][c] = num;
    setGrid(newGrid);

    // Validate if cell matches solution
    const expected = PUZZLE_SETS[puzzleIndex].solution[r][c];
    const key = `${r}-${c}`;
    const newErrors = new Set(errors);

    if (num !== 0 && num !== expected) {
      newErrors.add(key);
    } else {
      newErrors.delete(key);
    }
    setErrors(newErrors);

    // Check completion
    const complete = newGrid.every((row, rowIdx) =>
      row.every((cell, colIdx) => cell === PUZZLE_SETS[puzzleIndex].solution[rowIdx][colIdx])
    );
    if (complete) {
      setIsCompleted(true);
    }
  }, [selectedCell, puzzleIndex, grid, errors]);

  // Keyboard navigation for Sudoku
  useEffect(() => {
    if (viewMode !== 'sudoku') return;

    const handleKeyDown = (e) => {
      if (!selectedCell) return;
      const [r, c] = selectedCell;

      if (e.key >= '1' && e.key <= '9') {
        handleNumberInput(parseInt(e.key, 10));
      } else if (e.key === 'Backspace' || e.key === '0' || e.key === 'Delete') {
        handleNumberInput(0);
      } else if (e.key === 'ArrowUp') {
        setSelectedCell([Math.max(0, r - 1), c]);
      } else if (e.key === 'ArrowDown') {
        setSelectedCell([Math.min(8, r + 1), c]);
      } else if (e.key === 'ArrowLeft') {
        setSelectedCell([r, Math.max(0, c - 1)]);
      } else if (e.key === 'ArrowRight') {
        setSelectedCell([r, Math.min(8, c + 1)]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, selectedCell, handleNumberInput]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNextPuzzle = () => {
    const next = (puzzleIndex + 1) % PUZZLE_SETS.length;
    setPuzzleIndex(next);
    resetSudoku(next);
  };

  return (
    <div className="w-full max-w-5xl mx-auto my-6 text-left relative z-20">
      
      {/* Subtle Monochrome Ambient Glow */}
      <div className="absolute -inset-1 bg-white/[0.035] rounded-3xl blur-2xl pointer-events-none" />

      {/* Main Glass Panel */}
      <div className="relative rounded-2xl sm:rounded-3xl bg-[#09090B]/95 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden">
        
        {/* Top Header & Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between px-4 sm:px-6 py-3.5 bg-white/[0.02] gap-3">
          
          {/* Left Title with Mac-style Dots */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            </div>

            <span className="text-white/20 text-xs hidden sm:inline">/</span>

            <div className="flex items-center gap-2 text-xs font-mono-code font-medium text-white/80">
              {viewMode === 'code' ? (
                <>
                  <Code2 size={14} className="text-white" />
                  <span>{currentSnippet.file}</span>
                </>
              ) : (
                <>
                  <Gamepad2 size={14} className="text-white" />
                  <span>SUDOKU.DART — Interactive Engine</span>
                </>
              )}
            </div>
          </div>

          {/* Mode Switcher: Code vs Sudoku */}
          <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-full">
            <button
              onClick={() => setViewMode('code')}
              className={`flex items-center gap-1.5 text-xs font-mono-code px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                viewMode === 'code'
                  ? 'bg-white text-black font-semibold shadow-sm'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              <Terminal size={12} />
              <span>Source Code</span>
            </button>
            <button
              onClick={() => setViewMode('sudoku')}
              className={`flex items-center gap-1.5 text-xs font-mono-code px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                viewMode === 'sudoku'
                  ? 'bg-white text-black font-semibold shadow-sm'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              <Gamepad2 size={12} />
              <span>Play Sudoku</span>
            </button>
          </div>

          {/* Right Action */}
          <div className="flex items-center gap-2">
            {viewMode === 'code' ? (
              <button
                onClick={handleCopyCode}
                className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-mono-code"
                title="Copy code"
              >
                {copied ? <Check size={14} className="text-white" /> : <Copy size={14} />}
                <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => resetSudoku()}
                  className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                  title="Reset puzzle"
                >
                  <RotateCcw size={14} />
                </button>
                <button
                  onClick={handleNextPuzzle}
                  className="text-xs font-mono-code px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white hover:text-black text-white/70 transition-all cursor-pointer"
                >
                  New Puzzle
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Content Body */}
        {viewMode === 'code' ? (
          /* =========================================================
             CODE VIEW (Clean, Bigger, Tabbed)
             ========================================================= */
          <div className="p-6 sm:p-8">
            {/* Pill Tabs for Snippets */}
            <div className="flex items-center justify-between mb-4 pb-3">
              <div className="flex flex-wrap items-center gap-2">
                {SNIPPETS.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setCodeTab(idx)}
                    className={`text-xs font-mono-code px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                      codeTab === idx
                        ? 'bg-white text-black font-semibold shadow-sm'
                        : 'bg-white/[0.03] text-white/50 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    {s.title}
                  </button>
                ))}
              </div>

              <span className="text-[11px] font-mono-code text-white/40 hidden sm:inline">
                {currentSnippet.badge}
              </span>
            </div>

            {/* Code Output */}
            <div className="overflow-x-auto font-mono-code text-xs sm:text-[14px] leading-relaxed text-[#EDEDEF]">
              <AnimatePresence mode="wait">
                <motion.pre
                  key={currentSnippet.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="font-mono-code whitespace-pre"
                >
                  <code>
                    {currentSnippet.code.split('\n').map((line, lIdx) => (
                      <div key={lIdx} className="h-6 leading-6 flex items-center">
                        <span className="w-8 select-none text-white/20 text-right pr-4 shrink-0 text-xs">
                          {lIdx + 1}
                        </span>
                        <span>
                          {line.split(/(\bclass\b|\bFuture\b|\bvoid\b|\basync\b|\bawait\b|\bconst\b|\bfinal\b|\brequired\b|\btrue\b|\bfalse\b|\breturn\b|\byield\b|\bStream\b)/g).map((token, tIdx) => {
                            if (/^(class|Future|void|async|await|const|final|required|true|false|return|yield|Stream)$/.test(token)) {
                              return <span key={tIdx} className="text-white font-semibold">{token}</span>;
                            }
                            if (token.includes('Cubit') || token.includes('Mesh') || token.includes('Socket') || token.includes('Worker')) {
                              return <span key={tIdx} className="text-[#E0E0E0]">{token}</span>;
                            }
                            return <span key={tIdx} className="text-[#888888]">{token}</span>;
                          })}
                        </span>
                      </div>
                    ))}
                  </code>
                </motion.pre>
              </AnimatePresence>
            </div>
          </div>
        ) : (
          /* =========================================================
             SUDOKU GAME VIEW (Clean Monochrome Minimalist 9x9)
             ========================================================= */
          <div className="p-5 sm:p-8 flex flex-col md:flex-row items-center justify-center gap-8">
            
            {/* Left 9x9 Grid */}
            <div className="relative">
              {isCompleted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 z-30 bg-black/80 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center text-center p-6"
                >
                  <Trophy size={42} className="text-white mb-2 animate-bounce" />
                  <h3 className="text-xl font-bold text-white tracking-tight">Puzzle Solved!</h3>
                  <p className="text-xs text-white/70 max-w-xs mt-1 mb-4">
                    Excellent algorithmic deduction. You conquered the grid cleanly.
                  </p>
                  <button
                    onClick={handleNextPuzzle}
                    className="btn-primary !text-xs !py-2 !px-4 cursor-pointer"
                  >
                    Play Next Puzzle
                  </button>
                </motion.div>
              )}

              {/* 9x9 Grid Surface */}
              <div className="grid grid-cols-9 bg-white/[0.08] p-1.5 rounded-2xl gap-[1px] shadow-2xl">
                {grid.map((row, rIdx) =>
                  row.map((val, cIdx) => {
                    const isSelected = selectedCell && selectedCell[0] === rIdx && selectedCell[1] === cIdx;
                    const isClue = PUZZLE_SETS[puzzleIndex].initial[rIdx][cIdx] !== 0;
                    const hasError = errors.has(`${rIdx}-${cIdx}`);
                    
                    // Thicker block borders between 3x3 zones
                    const borderBottom = (rIdx === 2 || rIdx === 5) ? 'mb-1' : '';
                    const borderRight = (cIdx === 2 || cIdx === 5) ? 'mr-1' : '';

                    return (
                      <button
                        key={`${rIdx}-${cIdx}`}
                        onClick={() => handleCellClick(rIdx, cIdx)}
                        className={`w-8 h-8 sm:w-10 sm:h-10 text-xs sm:text-sm font-mono-code font-semibold flex items-center justify-center transition-all cursor-pointer rounded-md ${borderBottom} ${borderRight} ${
                          isSelected
                            ? 'bg-white text-black scale-105 z-10 shadow-lg'
                            : isClue
                            ? 'bg-[#121216] text-white hover:bg-white/10'
                            : val !== 0
                            ? hasError
                              ? 'bg-white/15 text-white/50 line-through'
                              : 'bg-[#18181E] text-white hover:bg-white/15'
                            : 'bg-[#0E0E12] text-white/40 hover:bg-white/[0.06]'
                        }`}
                      >
                        {val !== 0 ? val : ''}
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right Sudoku Controls */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-xs">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={14} className="text-white" />
                <span className="text-xs font-mono-code font-semibold uppercase tracking-wider text-white">
                  Developer Sudoku Engine
                </span>
              </div>
              <p className="text-xs text-white/60 leading-relaxed mb-5">
                Click a cell and tap numbers 1–9 or use your keyboard arrows and number keys.
              </p>

              {/* Number Pad for Mobile/Quick Click */}
              <div className="grid grid-cols-5 gap-1.5 w-full mb-4">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                  <button
                    key={num}
                    onClick={() => handleNumberInput(num)}
                    className="p-2.5 rounded-xl bg-white/[0.06] hover:bg-white hover:text-black text-white text-xs font-mono-code font-bold transition-all cursor-pointer"
                  >
                    {num}
                  </button>
                ))}
                <button
                  onClick={() => handleNumberInput(0)}
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-white/60 text-xs font-mono-code transition-all cursor-pointer"
                >
                  Clear
                </button>
              </div>

              {/* Sudoku Instructions & Status */}
              <div className="flex items-center gap-2 text-[11px] font-mono-code text-white/40 pt-2">
                <HelpCircle size={12} className="text-white/60" />
                <span>Keyboard 1-9 • Backspace to Erase</span>
              </div>
            </div>

          </div>
        )}

        {/* Bottom Sub-Bar */}
        <div className="px-6 py-3 bg-white/[0.015] flex items-center justify-between text-xs font-mono-code text-white/40">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-dot" />
            <span className="text-white/70">
              {viewMode === 'code' ? 'Production Ready Architecture' : `Sudoku Level: Classic (Puzzle #${puzzleIndex + 1})`}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-white/40 hidden sm:flex">
            <CheckCircle2 size={12} className="text-white" />
            <span>Dart 3.6 • 60 FPS</span>
          </div>
        </div>

      </div>

    </div>
  );
};

export default HeroProgrammingScene;
