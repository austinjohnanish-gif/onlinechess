import {
  Compass,
  Eye,
  Flame,
  Gamepad2,
  GraduationCap,
  LayoutDashboard,
  Puzzle,
  ScrollText,
  ShieldAlert,
  Target,
  Trophy,
  Unlock,
  X,
} from 'lucide-react';
import type { PlayerProfile, TabId } from '../types/chess';

interface ClubSidePanelProps {
  activeTab: TabId;
  profile: PlayerProfile;
  solvedCount: number;
  perfectPuzzles: number;
  dailyStreak: number;
  realmLevel: number;
  conqueredCount: number;
  onlineCount: number;
  staffUnlocked: boolean;
  onSelectTab: (tab: TabId) => void;
  onCloseMobile?: () => void;
}

export function RookeMark({ size = 'sm' }: { size?: 'sm' | 'md' | 'lg' }) {
  const box =
    size === 'lg'
      ? 'w-14 h-14 rounded-2xl'
      : size === 'md'
        ? 'w-12 h-12 rounded-xl'
        : 'w-9 h-9 rounded-lg';
  const glyph = size === 'lg' ? 'w-8 h-8' : size === 'md' ? 'w-7 h-7' : 'w-5 h-5';
  return (
    <div
      aria-hidden="true"
      className={`${box} bg-[#1b4d3e] border border-[#143a2e] flex items-center justify-center shrink-0 text-[#f5ecd9] shadow-xs`}
    >
      <svg viewBox="0 0 24 24" className={glyph} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 4h2v2h3V4h2v2h3V4h2v5l-2 2v7H8v-7L6 9V4Z" />
        <path d="M6 20h12" />
        <circle cx="10.2" cy="12.5" r="0.9" fill="currentColor" stroke="none" />
        <circle cx="13.8" cy="12.5" r="0.9" fill="currentColor" stroke="none" />
        <path d="M10.2 15.2h3.6" />
      </svg>
    </div>
  );
}

export function ClubSidePanel({
  activeTab,
  profile,
  solvedCount,
  perfectPuzzles,
  dailyStreak,
  realmLevel,
  conqueredCount,
  onlineCount,
  staffUnlocked,
  onSelectTab,
  onCloseMobile,
}: ClubSidePanelProps) {
  const puzzleRate = solvedCount > 0 ? Math.min(100, Math.round((perfectPuzzles / solvedCount) * 100)) : 0;

  const navItems: { id: TabId; label: string; icon: typeof LayoutDashboard; tint: string }[] = [
    { id: 'lobby', label: 'Lobby', icon: LayoutDashboard, tint: 'text-[#1b4d3e]' },
    { id: 'play', label: 'Play', icon: Gamepad2, tint: 'text-[#b5791e]' },
    { id: 'puzzles', label: 'Puzzles', icon: Puzzle, tint: 'text-[#235789]' },
    { id: 'story', label: 'Story Mode', icon: ScrollText, tint: 'text-[#1b4d3e]' },
    { id: 'learn', label: 'Learn', icon: GraduationCap, tint: 'text-[#235789]' },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy, tint: 'text-[#b5791e]' },
    { id: 'watch', label: 'Watch Live', icon: Eye, tint: 'text-[#8c2f39]' },
    {
      id: 'staff',
      label: 'Staff Area',
      icon: staffUnlocked ? Unlock : ShieldAlert,
      tint: staffUnlocked ? 'text-[#1b4d3e]' : 'text-[#636058]',
    },
  ];

  const handleNav = (id: TabId) => {
    onSelectTab(id);
    onCloseMobile?.();
  };

  return (
    <div className="bg-[#fdfbf7] border border-[#dfd6c5] rounded-xl p-3.5 space-y-3.5 shadow-xs">
      {/* Compact Header (zero AI image) */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#e8e0d1]">
        <button
          type="button"
          onClick={() => handleNav('lobby')}
          className="flex items-center gap-2.5 text-left cursor-pointer min-w-0"
        >
          <RookeMark size="sm" />
          <div className="min-w-0">
            <div className="font-royal font-bold text-sm text-[#1a1e1b] leading-tight truncate">
              Your Stats
            </div>
            <div className="text-[11px] text-[#1b4d3e] font-mono tabular-nums font-medium">
              {onlineCount} online
            </div>
          </div>
        </button>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close side panel"
            className="p-1.5 rounded-lg bg-[#f5f1e8] hover:bg-[#ebe4d6] text-[#5c5a54] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 4 Standout Color-Coded Stat Tiles */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => handleNav('leaderboard')}
          className="text-left rounded-lg bg-[#fbf2e1] border border-[#e5cb96] p-2.5 hover:border-[#b5791e] transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide text-[#8a5b14]">
            <span>Elo</span>
            <Trophy className="w-3 h-3 text-[#b5791e]" />
          </div>
          <div className="font-mono tabular-nums text-base font-bold text-[#1a1e1b] mt-1 leading-none">
            {profile.isAdmin ? 'ADM' : profile.elo}
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleNav('puzzles')}
          className="text-left rounded-lg bg-[#eaf2f8] border border-[#b7cfe3] p-2.5 hover:border-[#235789] transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide text-[#1d476e]">
            <span>Puzzle</span>
            <Target className="w-3 h-3 text-[#235789]" />
          </div>
          <div className="font-mono tabular-nums text-base font-bold text-[#1a1e1b] mt-1 leading-none">
            {solvedCount > 0 ? `${puzzleRate}%` : `S${solvedCount + 1}`}
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleNav('puzzles')}
          className="text-left rounded-lg bg-[#f9ecec] border border-[#dfc0c3] p-2.5 hover:border-[#8c2f39] transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide text-[#73262e]">
            <span>Streak</span>
            <Flame className="w-3 h-3 text-[#8c2f39]" />
          </div>
          <div className="font-mono tabular-nums text-base font-bold text-[#1a1e1b] mt-1 leading-none">
            {dailyStreak}d
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleNav('story')}
          className="text-left rounded-lg bg-[#e8f1ed] border border-[#b2cfc3] p-2.5 hover:border-[#1b4d3e] transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide text-[#164033]">
            <span>Story</span>
            <Compass className="w-3 h-3 text-[#1b4d3e]" />
          </div>
          <div className="font-mono tabular-nums text-base font-bold text-[#1a1e1b] mt-1 leading-none">
            R{realmLevel} · {Math.min(conqueredCount, 60)}
          </div>
        </button>
      </div>

      {/* Navigation Links */}
      <nav aria-label="Club side navigation" className="space-y-0.5 pt-1 border-t border-[#e8e0d1]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#1b4d3e] text-white font-semibold'
                  : 'text-[#3d403b] hover:bg-[#efe8da] hover:text-[#1a1e1b]'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#f0dfac]' : item.tint}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
