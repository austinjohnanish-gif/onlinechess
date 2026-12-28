import { useEffect, useMemo, useState } from 'react';
import { Chess, type Move } from 'chess.js';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Flame,
  Heart,
  Lock,
  RotateCcw,
  Share2,
} from 'lucide-react';
import { PUZZLES_50 } from '../data/puzzles';
import { getDailyPuzzle } from '../data/dailyPuzzles';
import type { LastMove } from '../types/chess';
import { playSoundTone } from '../utils/safety';
import { ChessBoardView } from './ChessBoardView';

const MAX_LIVES = 5;

export type PuzzleMode = 'ladder' | 'daily';

interface PuzzlesViewProps {
  initialMode?: PuzzleMode;
  solvedIds: number[];
  dailySolvedDates: string[];
  dailyStreak: number;
  currentPuzzleRun: number;
  bestPuzzleRun: number;
  pieceStyleId: string;
  showLegalDots: boolean;
  soundFx: boolean;
  onMarkSolved: (puzzleId: number, perfect: boolean) => void;
  onMarkDailySolved: (dateKey: string, perfect: boolean) => void;
  onWrongMove: () => void;
  onToast: (message: string, type?: 'info' | 'success' | 'error') => void;
}

export function PuzzlesView({
  initialMode = 'ladder',
  solvedIds,
  dailySolvedDates,
  dailyStreak,
  currentPuzzleRun,
  bestPuzzleRun,
  pieceStyleId,
  showLegalDots,
  soundFx,
  onMarkSolved,
  onMarkDailySolved,
  onWrongMove,
  onToast,
}: PuzzlesViewProps) {
  const [mode, setMode] = useState<PuzzleMode>(initialMode);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const daily = useMemo(() => getDailyPuzzle(), []);
  const dailyAlreadyDone = dailySolvedDates.includes(daily.dateKey);

  const firstUnsolvedIdx = useMemo(() => {
    const idx = PUZZLES_50.findIndex((p) => !solvedIds.includes(p.id));
    return idx === -1 ? PUZZLES_50.length - 1 : idx;
  }, [solvedIds]);

  const [index, setIndex] = useState<number>(firstUnsolvedIdx);

  useEffect(() => {
    setIndex((curr) => (curr > firstUnsolvedIdx ? firstUnsolvedIdx : curr));
  }, [firstUnsolvedIdx]);

  const [lives, setLives] = useState<number>(MAX_LIVES);
  const [fen, setFen] = useState<string>(() =>
    initialMode === 'daily' ? daily.puzzle.fen : PUZZLES_50[firstUnsolvedIdx].fen,
  );
  const [selectedSq, setSelectedSq] = useState<string | null>(null);
  const [legalMoves, setLegalMoves] = useState<Move[]>([]);
  const [lastMove, setLastMove] = useState<LastMove | null>(null);
  const [solvedCurrent, setSolvedCurrent] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ text: string; tone: 'success' | 'error' } | null>(null);

  const isDaily = mode === 'daily';
  const activePuzzle = isDaily ? daily.puzzle : PUZZLES_50[index];
  const alreadyDone = isDaily ? dailyAlreadyDone : solvedIds.includes(PUZZLES_50[index].id);
  const outOfLives = lives <= 0 && !solvedCurrent;

  useEffect(() => {
    const nextFen = mode === 'daily' ? daily.puzzle.fen : PUZZLES_50[index].fen;
    const nextExplain = mode === 'daily' ? daily.puzzle.explain : PUZZLES_50[index].explain;
    const done =
      mode === 'daily'
        ? dailySolvedDates.includes(daily.dateKey)
        : solvedIds.includes(PUZZLES_50[index].id);
    setFen(nextFen);
    setLives(MAX_LIVES);
    setSelectedSq(null);
    setLegalMoves([]);
    setLastMove(null);
    setSolvedCurrent(false);
    setFeedback(done ? { text: `Cleared — ${nextExplain}`, tone: 'success' } : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, index]);

  const handleRestart = () => {
    setFen(activePuzzle.fen);
    setLives(MAX_LIVES);
    setSelectedSq(null);
    setLegalMoves([]);
    setLastMove(null);
    setSolvedCurrent(false);
    setFeedback(alreadyDone ? { text: `Cleared — ${activePuzzle.explain}`, tone: 'success' } : null);
  };

  const handleSquareClick = (sq: string) => {
    if (solvedCurrent || outOfLives) return;
    const chess = new Chess(fen);
    const chosen = legalMoves.find((m) => m.to === sq);
    if (chosen) {
      const testBoard = new Chess(fen);
      const testMove = testBoard.move({ from: chosen.from, to: chosen.to, promotion: 'q' });
      const isMate = Boolean(testMove && testBoard.isCheckmate());

      if (isMate) {
        const move = chess.move({ from: chosen.from, to: chosen.to, promotion: 'q' });
        setFen(chess.fen());
        setLastMove({ from: move.from, to: move.to });
        setSelectedSq(null);
        setLegalMoves([]);
        setSolvedCurrent(true);
        playSoundTone(soundFx, Boolean(move.captured));
        const perfect = lives === MAX_LIVES;
        if (!alreadyDone) {
          if (isDaily) {
            onMarkDailySolved(daily.dateKey, perfect);
          } else {
            onMarkSolved(PUZZLES_50[index].id, perfect);
          }
        }
        setFeedback({ text: `Checkmate — ${activePuzzle.explain}`, tone: 'success' });
        onToast(
          isDaily
            ? 'Daily Puzzle cleared.'
            : perfect
            ? `Stage ${index + 1} cleared flawlessly.`
            : `Stage ${index + 1} cleared.`,
          'success',
        );
      } else {
        const nextLives = Math.max(0, lives - 1);
        setLives(nextLives);
        setSelectedSq(null);
        setLegalMoves([]);
        playSoundTone(soundFx, false);
        onWrongMove();
        if (nextLives === 0) {
          setFeedback({
            text: 'No lives remaining. Restart to try this position again.',
            tone: 'error',
          });
        } else {
          setFeedback({
            text: `${chosen.from}${chosen.to} is not checkmate. ${nextLives} ${nextLives === 1 ? 'life' : 'lives'} left.`,
            tone: 'error',
          });
        }
      }
      return;
    }

    const piece = chess.get(sq as Parameters<typeof chess.get>[0]);
    if (piece && piece.color === chess.turn()) {
      setSelectedSq(sq);
      setLegalMoves(
        chess.moves({ square: sq as Parameters<typeof chess.moves>[0]['square'], verbose: true }),
      );
    } else {
      setSelectedSq(null);
      setLegalMoves([]);
    }
  };

  const handleCopyChallenge = async () => {
    const shareUrl = `${window.location.origin}/?tab=puzzles`;
    const msg = `Can you solve today's Online Chess Daily Puzzle (${daily.dayLabel})? Five lives, no hints. ${shareUrl}`;
    try {
      await navigator.clipboard.writeText(msg);
      onToast('Challenge link copied.', 'success');
    } catch {
      onToast('Copy the page link from your browser to share.', 'info');
    }
  };

  const turnColor = (() => {
    try {
      return new Chess(fen).turn();
    } catch {
      return 'w' as const;
    }
  })();

  const allCleared = solvedIds.length >= PUZZLES_50.length;
  const canGoNext = !isDaily && index < firstUnsolvedIdx;
  const visibleLockedSlots = Math.min(10, Math.max(0, PUZZLES_50.length - 1 - firstUnsolvedIdx));

  return (
    <div className="space-y-6 animate-panel">
      {/* Header & Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#dfd6c5] pb-3">
        <div className="flex items-center gap-6 text-sm font-medium">
          <button
            type="button"
            onClick={() => setMode('daily')}
            className={`pb-3 -mb-[13px] border-b-2 transition cursor-pointer whitespace-nowrap inline-flex items-center gap-2 ${
              isDaily
                ? 'text-[#1b4d3e] border-[#1b4d3e] font-semibold'
                : 'text-[#636058] border-transparent hover:text-[#1a1e1b]'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Daily Puzzle</span>
            {dailyAlreadyDone && <CheckCircle2 className="w-3.5 h-3.5 text-[#1b4d3e]" />}
          </button>
          <button
            type="button"
            onClick={() => setMode('ladder')}
            className={`pb-3 -mb-[13px] border-b-2 transition cursor-pointer whitespace-nowrap ${
              !isDaily
                ? 'text-[#1b4d3e] border-[#1b4d3e] font-semibold'
                : 'text-[#636058] border-transparent hover:text-[#1a1e1b]'
            }`}
          >
            Checkmate Ladder
          </button>
        </div>

        <div className="flex items-center gap-5 text-xs font-mono tabular-nums text-[#5c5a54]">
          <span className="inline-flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-[#8c2f39]" />
            <strong className="text-[#1a1e1b]">{dailyStreak}d</strong> streak
          </span>
          <span>
            Run <strong className="text-[#1a1e1b]">{currentPuzzleRun}</strong>
            {bestPuzzleRun > 0 && <span className="text-[#847f75]"> (best {bestPuzzleRun})</span>}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Board Column */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="w-full max-w-[540px] flex items-end justify-between gap-3 pb-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-[#636058]">
                <span className="font-mono font-semibold text-[#875920] whitespace-nowrap">
                  {isDaily ? `Daily · ${daily.dayLabel}` : `Stage ${index + 1}`}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">
                  {isDaily
                    ? daily.puzzle.difficulty
                    : alreadyDone || solvedCurrent
                    ? activePuzzle.theme
                    : 'Mate in one'}
                </span>
              </div>
              <h2 className="font-royal text-2xl font-bold text-[#1a1e1b] mt-0.5 truncate">
                {isDaily
                  ? daily.puzzle.title
                  : alreadyDone || solvedCurrent
                  ? activePuzzle.title
                  : `Stage ${index + 1}`}
              </h2>
            </div>

            <div className="text-right shrink-0">
              <div className="text-[11px] font-mono tabular-nums text-[#5c5a54]">
                Lives {lives} / {MAX_LIVES}
              </div>
              <div className="flex items-center justify-end gap-1 mt-1" aria-label={`${lives} of ${MAX_LIVES} lives remaining`}>
                {Array.from({ length: MAX_LIVES }, (_, i) => (
                  <Heart
                    key={i}
                    className={`w-4 h-4 ${
                      i < lives
                        ? 'text-[#8c2f39] fill-[#8c2f39]'
                        : 'text-[#d6cbb7] fill-transparent'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="relative w-full max-w-[540px] aspect-square rounded-xl overflow-hidden border-[8px] border-[#4c3724] shadow-lg bg-[#4c3724]">
            <ChessBoardView
              fen={fen}
              orientation={turnColor}
              pieceStyleId={pieceStyleId}
              selectedSq={selectedSq}
              legalMoves={legalMoves}
              lastMove={lastMove}
              showLegalDots={showLegalDots}
              interactive={!solvedCurrent && !outOfLives}
              onSquareClick={handleSquareClick}
              ariaLabel={
                isDaily ? `Daily chess puzzle ${daily.dayLabel}` : `Checkmate ladder stage ${index + 1}`
              }
            />

            {outOfLives && (
              <div className="absolute inset-0 bg-[#1a1e1b]/88 flex flex-col items-center justify-center p-6 text-center gap-3">
                <div className="text-xs font-mono uppercase tracking-wider text-[#f3b3b8]">
                  0 / {MAX_LIVES} Lives
                </div>
                <h3 className="font-royal text-2xl font-bold text-white">Out of lives</h3>
                <p className="text-sm text-[#e8e0d1] max-w-xs">
                  Check every escape square around the king and try again.
                </p>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="mt-1 px-5 py-2.5 rounded-lg bg-[#1b4d3e] hover:bg-[#23614e] text-white text-sm font-semibold inline-flex items-center gap-2 transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Restart with 5 Lives</span>
                </button>
              </div>
            )}
          </div>

          <div className="w-full max-w-[540px] pt-3 flex items-center justify-between gap-2 text-sm">
            <span className="font-medium text-[#3d403b]">
              {solvedCurrent
                ? 'Solved with zero hints.'
                : outOfLives
                ? 'Restart to restore 5 lives.'
                : turnColor === 'w'
                ? 'White to move — find checkmate in one'
                : 'Black to move — find checkmate in one'}
            </span>
            {solvedCurrent && !isDaily && index < PUZZLES_50.length - 1 && (
              <button
                type="button"
                onClick={() => setIndex(Math.min(PUZZLES_50.length - 1, index + 1))}
                className="px-4 py-2 rounded-lg bg-[#1b4d3e] hover:bg-[#23614e] text-white font-semibold text-xs transition inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>Next Stage</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right Panel */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-[#dfd6c5] rounded-xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-royal text-xl font-bold text-[#1a1e1b]">
                  {isDaily ? 'Daily Challenge' : 'Checkmate Ladder'}
                </h3>
                <p className="text-xs text-[#636058] mt-1 leading-relaxed">
                  {isDaily
                    ? 'A fresh custom position unlocks every day. No hints, no answers.'
                    : 'Positions unlock one at a time. Clear the current stage to advance.'}
                </p>
              </div>
              {!isDaily && (
                <span className="text-xs font-mono tabular-nums text-[#875920] font-semibold whitespace-nowrap">
                  {solvedIds.length} cleared
                </span>
              )}
            </div>

            {feedback && (
              <div
                className={`p-3.5 rounded-lg border text-sm leading-relaxed ${
                  feedback.tone === 'success'
                    ? 'bg-[#e6f0ec] border-[#79a795] text-[#164033]'
                    : 'bg-[#f9eaea] border-[#d9a3a8] text-[#71252d]'
                }`}
              >
                {feedback.text}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleRestart}
                className="flex-1 py-2.5 px-3 rounded-lg bg-[#f5f1e8] hover:bg-[#ebe4d6] border border-[#d6cbb7] text-xs font-semibold text-[#1a1e1b] transition inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restart</span>
              </button>
              <button
                type="button"
                onClick={handleCopyChallenge}
                className="flex-1 py-2.5 px-3 rounded-lg bg-[#1b4d3e] hover:bg-[#23614e] text-xs font-semibold text-white transition inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Challenge Friend</span>
              </button>
            </div>

            {!isDaily && (
              <div className="flex items-center justify-between pt-3 border-t border-[#e8e0d1]">
                <button
                  type="button"
                  disabled={index <= 0}
                  onClick={() => setIndex((i) => Math.max(0, i - 1))}
                  className="px-3.5 py-2 rounded-lg bg-[#f5f1e8] border border-[#d6cbb7] text-xs font-semibold text-[#1a1e1b] hover:bg-[#ebe4d6] disabled:opacity-35 disabled:cursor-not-allowed transition inline-flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  disabled={!canGoNext}
                  onClick={() => setIndex((i) => Math.min(firstUnsolvedIdx, i + 1))}
                  className="px-3.5 py-2 rounded-lg bg-[#f5f1e8] border border-[#d6cbb7] text-xs font-semibold text-[#1a1e1b] hover:bg-[#ebe4d6] disabled:opacity-35 disabled:cursor-not-allowed transition inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {isDaily && (
              <div className="pt-3 border-t border-[#e8e0d1] flex items-center justify-between text-xs text-[#636058]">
                <span>{dailyAlreadyDone ? 'New puzzle unlocks at midnight.' : 'Counts toward your daily streak.'}</span>
                <button
                  type="button"
                  onClick={() => setMode('ladder')}
                  className="text-[#1b4d3e] hover:underline font-semibold cursor-pointer whitespace-nowrap"
                >
                  Open Ladder
                </button>
              </div>
            )}
          </div>

          {!isDaily && (
            <div className="bg-white border border-[#dfd6c5] rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#1a1e1b]">Unlocked Stages</span>
                <span className="text-[#636058] font-mono tabular-nums">
                  {allCleared ? 'All cleared' : `Stage ${firstUnsolvedIdx + 1}`}
                </span>
              </div>

              <div className="grid grid-cols-6 gap-1.5 max-h-56 overflow-y-auto pr-1">
                {PUZZLES_50.slice(0, firstUnsolvedIdx + 1).map((p, idx) => {
                  const current = idx === index;
                  const done = solvedIds.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setIndex(idx)}
                      className={`py-2 rounded-lg border text-xs font-mono tabular-nums transition cursor-pointer ${
                        current
                          ? 'bg-[#1b4d3e] border-[#164033] text-white font-bold'
                          : done
                          ? 'bg-[#e6f0ec] border-[#79a795] text-[#164033] font-semibold'
                          : 'bg-[#f5f1e8] border-[#d6cbb7] text-[#1a1e1b] hover:border-[#1b4d3e]'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}

                {Array.from({ length: visibleLockedSlots }, (_, offset) => (
                  <div
                    key={`locked_${offset}`}
                    aria-label="Locked stage"
                    className="py-2 rounded-lg border border-[#e8e0d1] bg-[#f5f1e8] text-[#b5aea1] flex items-center justify-center cursor-not-allowed"
                  >
                    <Lock className="w-3 h-3" />
                  </div>
                ))}
              </div>

              {!allCleared && (
                <p className="text-[11px] text-[#636058]">
                  Solve Stage {firstUnsolvedIdx + 1} to unlock what comes next.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
