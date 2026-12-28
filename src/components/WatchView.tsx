import { Chess } from 'chess.js';
import { Eye, Gamepad2, Tv } from 'lucide-react';
import type { WatchableGame } from '../types/chess';
import { ChessBoardView } from './ChessBoardView';

interface WatchViewProps {
  games: WatchableGame[];
  selectedGameId: string | null;
  pieceStyleId: string;
  onSelectGame: (id: string) => void;
  onGoToPlay: () => void;
}

export function WatchView({
  games,
  selectedGameId,
  pieceStyleId,
  onSelectGame,
  onGoToPlay,
}: WatchViewProps) {
  // Defensive filter: only display active, unfinished games
  const activeGames = games.filter((g) => !g.status.toUpperCase().startsWith('FINISHED'));
  const current = activeGames.find((g) => g.id === selectedGameId) || activeGames[0] || null;

  let turnLabel = 'White to move';
  if (current) {
    try {
      turnLabel = new Chess(current.fen).turn() === 'w' ? 'White to move' : 'Black to move';
    } catch {
      turnLabel = 'White to move';
    }
  }

  return (
    <div className="space-y-4 animate-panel">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#fdfbf7] border border-[#dfd6c5] rounded-xl px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <Eye className="w-4 h-4 text-[#1b4d3e]" />
          <h1 className="font-royal text-lg font-bold text-[#1a1e1b]">Watch Live</h1>
          <span aria-hidden="true" className="text-[#b8ae9c]">
            ·
          </span>
          <span className="text-xs text-[#636058] tabular-nums">
            {activeGames.length} active {activeGames.length === 1 ? 'game' : 'games'}
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#b8ae9c]">
            ·
          </span>
          <span className="hidden sm:inline text-xs text-[#636058]">
            Finished &amp; idle games are removed automatically
          </span>
        </div>
        <button
          type="button"
          onClick={onGoToPlay}
          className="px-4 py-2 rounded-lg bg-[#1b4d3e] hover:bg-[#23614e] text-white text-xs font-semibold transition inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <Gamepad2 className="w-3.5 h-3.5 text-[#f0dfac]" />
          <span>Start a Game</span>
        </button>
      </div>

      {!current ? (
        <div className="bg-[#fdfbf7] border border-[#dfd6c5] rounded-xl p-10 text-center space-y-2.5">
          <Tv className="w-9 h-9 text-[#847f75] mx-auto" />
          <h2 className="font-royal text-xl font-bold text-[#1a1e1b]">No active games right now</h2>
          <p className="text-sm text-[#636058] max-w-md mx-auto">
            Only live, recently played matches appear here. Start a game to play or share with friends.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-4 bg-[#fdfbf7] border border-[#dfd6c5] rounded-xl p-4 space-y-3">
            <h2 className="text-xs font-semibold text-[#5b5850] px-1">Live Now</h2>
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
              {activeGames.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => onSelectGame(g.id)}
                  className={`w-full p-3 rounded-lg border text-left transition cursor-pointer ${
                    g.id === current.id
                      ? 'bg-[#e8f2ed] border-[#1b4d3e]'
                      : 'bg-white border-[#dfd6c5] hover:border-[#b5791e]'
                  }`}
                >
                  <div className="text-xs font-bold text-[#1a1e1b] truncate">{g.title}</div>
                  <div className="text-[11px] font-mono text-[#1b4d3e] mt-0.5">{g.status}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <div className="md:col-span-7 flex flex-col items-center">
              <div className="w-full max-w-[440px] bg-white border border-[#dfd6c5] rounded-t-xl px-4 py-2.5 flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#1a1e1b] truncate">Black · {current.blackName}</span>
                <span className="font-mono text-[11px] font-semibold text-[#1b4d3e] shrink-0">
                  {current.status}
                </span>
              </div>
              <div className="w-full max-w-[440px] aspect-square bg-[#4c3724] p-1.5 border-x border-[#4c3724]">
                <ChessBoardView
                  fen={current.fen}
                  pieceStyleId={pieceStyleId}
                  pieceSizeClass="text-2xl sm:text-3xl"
                  showCoords={false}
                  ariaLabel={`Watching ${current.title}`}
                />
              </div>
              <div className="w-full max-w-[440px] bg-white border border-[#dfd6c5] rounded-b-xl px-4 py-2.5 flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#1a1e1b] truncate">White · {current.whiteName}</span>
                <span className="text-xs font-semibold text-[#8a5b14] shrink-0">{turnLabel}</span>
              </div>
            </div>

            <div className="md:col-span-5 bg-[#fdfbf7] border border-[#dfd6c5] rounded-xl p-4 space-y-3">
              <h2 className="text-sm font-bold text-[#1a1e1b]">Moves</h2>
              <p className="text-xs text-[#636058] truncate">{current.title}</p>
              <div className="bg-white border border-[#e5ddcf] rounded-lg p-2.5 h-64 overflow-y-auto font-mono tabular-nums text-xs space-y-1">
                {current.moves.length > 0 ? (
                  current.moves.map((m, idx) => (
                    <div key={`${m}-${idx}`} className="px-2 py-1 rounded bg-[#f5f1e8] text-[#1a1e1b]">
                      <span className="text-[#7c776b] mr-2">{idx + 1}.</span>
                      <span className="font-bold text-[#1b4d3e]">{m}</span>
                    </div>
                  ))
                ) : (
                  <div className="text-[#7c776b] text-center py-8">Board updates live as moves are played.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
