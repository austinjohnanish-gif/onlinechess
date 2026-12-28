import { useMemo, useState, type FormEvent } from 'react';
import { Chess, type Move } from 'chess.js';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Compass,
  Crown,
  Eye,
  Flame,
  Gamepad2,
  Heart,
  Lock,
  Map as MapIcon,
  MessageSquare,
  RotateCcw,
  ScrollText,
  Share2,
  Shield,
  Star,
  Swords,
  Target,
  Trophy,
  Users,
  X,
  Zap,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  TOTAL_ACHIEVEMENTS,
  getDisplayStreak,
  type AchievementCategory,
  type AchievementIconKey,
  type AchievementMeta,
} from '../data/achievements';
import { getDailyPuzzle, getTodayDateKey } from '../data/dailyPuzzles';
import type { RealmSaveState } from '../data/storyCampaign';
import type { LastMove, PlayerProfile, TabId, WatchableGame } from '../types/chess';
import { isInappropriateText, playSoundTone } from '../utils/safety';
import { ChessBoardView } from './ChessBoardView';
import { RookePanel } from './RookePanel';

const DAILY_MAX_LIVES = 5;

interface LobbyViewProps {
  profile: PlayerProfile;
  solvedCount: number;
  realmState: RealmSaveState;
  achievementMeta: AchievementMeta;
  liveGames: WatchableGame[];
  onlineCount: number;
  onSwitchTab: (tab: TabId) => void;
  onOpenDailyPuzzle: () => void;
  onMarkDailySolved: (dateKey: string, perfect: boolean) => void;
  onWrongPuzzleMove: () => void;
  onOpenProfile: () => void;
  onToast: (message: string, type?: 'info' | 'success' | 'error') => void;
}

const CATEGORIES: { id: AchievementCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'streaks', label: 'Streaks' },
  { id: 'puzzles', label: 'Ladder' },
  { id: 'rating', label: 'Rating & Play' },
  { id: 'story', label: 'Story' },
  { id: 'heroes', label: 'Heroes' },
  { id: 'towns', label: 'Towns' },
];

const TIER_BADGE = {
  bronze: 'bg-[#f4e8dc] text-[#7c4d21] border-[#d9bca0]',
  silver: 'bg-[#edf0f2] text-[#42505c] border-[#c4cfd7]',
  gold: 'bg-[#fbf2e1] text-[#8a5b14] border-[#e5cb96]',
  royal: 'bg-[#e6f0ec] text-[#164033] border-[#9ec2b3]',
};

function AchievementIcon({ icon, unlocked }: { icon: AchievementIconKey; unlocked: boolean }) {
  const cls = `w-4 h-4 ${unlocked ? 'text-[#1b4d3e]' : 'text-[#847f75]'}`;
  switch (icon) {
    case 'flame':
      return <Flame className={cls} />;
    case 'target':
      return <Target className={cls} />;
    case 'trophy':
      return <Trophy className={cls} />;
    case 'crown':
      return <Crown className={cls} />;
    case 'shield':
      return <Shield className={cls} />;
    case 'swords':
      return <Swords className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
    case 'book':
      return <BookOpen className={cls} />;
    case 'calendar':
      return <Calendar className={cls} />;
    case 'zap':
      return <Zap className={cls} />;
    case 'map':
      return <MapIcon className={cls} />;
    case 'lock':
      return <Lock className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'star':
      return <Star className={cls} />;
    default:
      return <Award className={cls} />;
  }
}

export function LobbyView({
  profile,
  solvedCount,
  realmState,
  achievementMeta,
  liveGames,
  onlineCount,
  onSwitchTab,
  onOpenDailyPuzzle,
  onMarkDailySolved,
  onWrongPuzzleMove,
  onOpenProfile,
  onToast,
}: LobbyViewProps) {
  const [achievementsOpen, setAchievementsOpen] = useState(false);
  const [achCategory, setAchCategory] = useState<AchievementCategory>('all');
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackKind, setFeedbackKind] = useState('Suggestion');
  const [feedbackText, setFeedbackText] = useState('');

  const daily = useMemo(() => getDailyPuzzle(), []);
  const todayKey = getTodayDateKey();
  const activeToday = achievementMeta.lastActiveDate === todayKey;
  const dailyPuzzleDone = achievementMeta.dailyPuzzleDates.includes(daily.dateKey);
  const displayStreak = getDisplayStreak(achievementMeta);
  const conqueredCount = realmState.conqueredWars.length;
  const puzzleRate =
    solvedCount > 0
      ? Math.min(100, Math.round((achievementMeta.perfectPuzzles / solvedCount) * 100))
      : 0;

  // Simple, clean, professional Trophy names
  const trophies = useMemo(
    () => [
      {
        id: 't_first',
        name: 'First Match',
        desc: 'Play 1 game or clear Stage 1',
        earned: achievementMeta.gamesStarted >= 1 || solvedCount >= 1,
        status: achievementMeta.gamesStarted >= 1 || solvedCount >= 1 ? 'Earned' : '0/1',
        bg: 'bg-[#f6eadf]',
        border: 'border-[#d3ae8c]',
        badge: 'bg-[#b37442] text-white',
        icon: Trophy,
      },
      {
        id: 't_daily',
        name: 'Daily Player',
        desc: 'Solve 3 Daily Puzzles',
        earned: achievementMeta.dailyPuzzlesSolved >= 3,
        status: `${Math.min(3, achievementMeta.dailyPuzzlesSolved)}/3`,
        bg: 'bg-[#eaf2f8]',
        border: 'border-[#9ec0dc]',
        badge: 'bg-[#235789] text-white',
        icon: Calendar,
      },
      {
        id: 't_ladder',
        name: 'Puzzle Solver',
        desc: 'Clear 10 Ladder stages',
        earned: solvedCount >= 10,
        status: `${Math.min(10, solvedCount)}/10`,
        bg: 'bg-[#eef1f3]',
        border: 'border-[#bcc6cf]',
        badge: 'bg-[#5c6f7e] text-white',
        icon: Target,
      },
      {
        id: 't_elo',
        name: '1350 Rating',
        desc: 'Reach 1350 club Elo',
        earned: profile.elo >= 1350,
        status: `${profile.elo}/1350`,
        bg: 'bg-[#fbf2e1]',
        border: 'border-[#e0be78]',
        badge: 'bg-[#b5791e] text-white',
        icon: Crown,
      },
      {
        id: 't_streak',
        name: '7-Day Streak',
        desc: 'Play 7 days in a row',
        earned: achievementMeta.bestDailyStreak >= 7,
        status: `${Math.min(7, achievementMeta.bestDailyStreak)}/7`,
        bg: 'bg-[#f9ecec]',
        border: 'border-[#d8aeb2]',
        badge: 'bg-[#8c2f39] text-white',
        icon: Flame,
      },
      {
        id: 't_story',
        name: 'Story Explorer',
        desc: 'Win 12 Story Mode battles',
        earned: conqueredCount >= 12 || realmState.realmLevel >= 2,
        status: `${Math.min(12, conqueredCount)}/12`,
        bg: 'bg-[#e8f2ed]',
        border: 'border-[#93bead]',
        badge: 'bg-[#1b4d3e] text-white',
        icon: Compass,
      },
      {
        id: 't_clean',
        name: 'Clean Sweep',
        desc: '10 solves with all 5 lives',
        earned: achievementMeta.perfectPuzzles >= 10,
        status: `${Math.min(10, achievementMeta.perfectPuzzles)}/10`,
        bg: 'bg-[#fcf5e0]',
        border: 'border-[#d9b24c]',
        badge: 'bg-[#a67c14] text-white',
        icon: Star,
      },
      {
        id: 't_bot',
        name: 'Bot Beater',
        desc: 'Beat Hard or Expert bot',
        earned: achievementMeta.botWinsHard >= 1 || achievementMeta.botWinsExpert >= 1,
        status:
          achievementMeta.botWinsHard >= 1 || achievementMeta.botWinsExpert >= 1 ? 'Earned' : '0/1',
        bg: 'bg-[#ebeaf6]',
        border: 'border-[#b3b0d9]',
        badge: 'bg-[#4b4782] text-white',
        icon: Shield,
      },
    ],
    [achievementMeta, conqueredCount, profile.elo, realmState.realmLevel, solvedCount],
  );

  const earnedTrophiesCount = trophies.filter((t) => t.earned).length;

  // Compact inline Daily Puzzle right in the Lobby
  const [puzzleFen, setPuzzleFen] = useState<string>(daily.puzzle.fen);
  const [puzzleLives, setPuzzleLives] = useState<number>(DAILY_MAX_LIVES);
  const [selectedSq, setSelectedSq] = useState<string | null>(null);
  const [legalMoves, setLegalMoves] = useState<Move[]>([]);
  const [lastMove, setLastMove] = useState<LastMove | null>(null);
  const [solvedInline, setSolvedInline] = useState<boolean>(false);
  const [puzzleMsg, setPuzzleMsg] = useState<{ text: string; tone: 'ok' | 'err' } | null>(null);

  const outOfLives = puzzleLives <= 0 && !solvedInline;
  const turnColor = useMemo(() => {
    try {
      return new Chess(puzzleFen).turn();
    } catch {
      return 'w' as const;
    }
  }, [puzzleFen]);

  const handleRestartInline = () => {
    setPuzzleFen(daily.puzzle.fen);
    setPuzzleLives(DAILY_MAX_LIVES);
    setSelectedSq(null);
    setLegalMoves([]);
    setLastMove(null);
    setSolvedInline(false);
    setPuzzleMsg(null);
  };

  const handleInlineSquareClick = (sq: string) => {
    if (solvedInline || outOfLives) return;
    const chess = new Chess(puzzleFen);
    const chosen = legalMoves.find((m) => m.to === sq);
    if (chosen) {
      const test = new Chess(puzzleFen);
      const mv = test.move({ from: chosen.from, to: chosen.to, promotion: 'q' });
      if (mv && test.isCheckmate()) {
        const applied = chess.move({ from: chosen.from, to: chosen.to, promotion: 'q' });
        setPuzzleFen(chess.fen());
        setLastMove({ from: applied.from, to: applied.to });
        setSelectedSq(null);
        setLegalMoves([]);
        setSolvedInline(true);
        playSoundTone(profile.soundFx, Boolean(applied.captured));
        if (!dailyPuzzleDone) {
          onMarkDailySolved(daily.dateKey, puzzleLives === DAILY_MAX_LIVES);
        }
        setPuzzleMsg({ text: `Checkmate! ${daily.puzzle.explain}`, tone: 'ok' });
        onToast('Daily Puzzle solved.', 'success');
      } else {
        const nextLives = Math.max(0, puzzleLives - 1);
        setPuzzleLives(nextLives);
        setSelectedSq(null);
        setLegalMoves([]);
        playSoundTone(profile.soundFx, false);
        onWrongPuzzleMove();
        setPuzzleMsg({
          text:
            nextLives === 0
              ? 'Out of lives. Reset to try again.'
              : `${chosen.from}${chosen.to} is not mate. ${nextLives} ${nextLives === 1 ? 'life' : 'lives'} left.`,
          tone: 'err',
        });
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

  const activeLive = liveGames.filter((g) => !g.status.startsWith('FINISHED'));

  const evaluatedAchievements = useMemo(() => {
    const stats = { profile, solvedCount, realm: realmState, extra: achievementMeta };
    return ACHIEVEMENTS.map((def) => {
      const prog = def.progress(stats);
      return { ...def, unlocked: def.check(stats), current: prog.current, target: prog.target };
    });
  }, [achievementMeta, profile, realmState, solvedCount]);

  const unlockedCount = useMemo(
    () => evaluatedAchievements.filter((a) => a.unlocked).length,
    [evaluatedAchievements],
  );

  const filteredAchievements = useMemo(() => {
    return achCategory === 'all'
      ? evaluatedAchievements
      : evaluatedAchievements.filter((a) => a.category === achCategory);
  }, [achCategory, evaluatedAchievements]);

  const handleInviteFriend = async () => {
    const url = window.location.origin;
    const msg = `Play chess with me on Online Chess — free games, daily no-hint puzzles, and Story Mode: ${url}`;
    try {
      await navigator.clipboard.writeText(msg);
      onToast('Invite link copied.', 'success');
    } catch {
      onToast('Copy this page URL to invite a friend.', 'info');
    }
  };

  const handleShareDaily = async () => {
    const url = `${window.location.origin}/?tab=puzzles`;
    const msg = `Can you solve today's Online Chess puzzle (${daily.dayLabel})? 5 lives, no hints. ${url}`;
    try {
      await navigator.clipboard.writeText(msg);
      onToast('Puzzle link copied.', 'success');
    } catch {
      onToast('Copy the page link to challenge a friend.', 'info');
    }
  };

  const handleFeedback = (e: FormEvent) => {
    e.preventDefault();
    const clean = feedbackText.trim();
    if (!clean) return;
    if (isInappropriateText(clean)) {
      onToast('Please keep feedback respectful.', 'error');
      return;
    }
    setFeedbackText('');
    setFeedbackOpen(false);
    onToast(`${feedbackKind} received. Thank you.`, 'success');
  };

  return (
    <div className="space-y-4 animate-panel">
      {/* Row 1: Compact Greeting & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#dfd6c5]">
        <div className="min-w-0">
          <h1 className="font-royal text-2xl sm:text-3xl font-bold text-[#1a1e1b] leading-tight">
            Welcome back, <span className="text-[#1b4d3e]">{profile.username}</span>
          </h1>
          <p className="text-xs text-[#636058] mt-0.5 font-mono tabular-nums">
            {onlineCount} online · {activeToday ? 'Active today' : 'Play today to grow your streak'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onSwitchTab('play')}
            className="px-4 py-2 rounded-lg bg-[#1b4d3e] hover:bg-[#23614e] text-white text-sm font-semibold transition inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Gamepad2 className="w-4 h-4 text-[#f0dfac]" />
            <span>Play Now</span>
          </button>
          <button
            type="button"
            onClick={handleInviteFriend}
            className="px-3.5 py-2 rounded-lg bg-[#fbf2e1] hover:bg-[#f3e3c4] border border-[#e0be78] text-[#7c4e0e] text-sm font-semibold transition inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Share2 className="w-3.5 h-3.5 text-[#b5791e]" />
            <span>Invite Friend</span>
          </button>
          {!profile.loggedIn && (
            <button
              type="button"
              onClick={onOpenProfile}
              className="px-3.5 py-2 rounded-lg bg-white hover:bg-[#ebe4d6] border border-[#d6cbb7] text-[#1a1e1b] text-sm font-semibold transition cursor-pointer whitespace-nowrap"
            >
              Sign In
            </button>
          )}
        </div>
      </div>

      {/* Live Match Strip (only when active) */}
      {activeLive.length > 0 && (
        <div className="bg-[#e8f2ed] border border-[#79a795] rounded-lg px-4 py-2 flex items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-[11px] font-bold text-[#1b4d3e]">LIVE</span>
            <span className="font-semibold text-[#1a1e1b] truncate">{activeLive[0].title}</span>
          </div>
          <button
            type="button"
            onClick={() => onSwitchTab('watch')}
            className="px-3 py-1 rounded bg-[#1b4d3e] hover:bg-[#23614e] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Watch</span>
          </button>
        </div>
      )}

      {/* Row 2: 4 Compact Standout Color Stat Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => onSwitchTab('leaderboard')}
          className="text-left rounded-xl bg-[#fbf2e1] border border-[#dfc082] px-4 py-2.5 hover:border-[#b5791e] transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#8a5b14]">
            <span>Your Elo</span>
            <Trophy className="w-3.5 h-3.5 text-[#b5791e]" />
          </div>
          <div className="font-mono tabular-nums text-xl font-bold text-[#1a1e1b] mt-0.5 leading-tight">
            {profile.isAdmin ? 'Admin' : profile.elo}
          </div>
          <div className="text-[11px] text-[#7c5c2e] tabular-nums">
            {achievementMeta.gamesWon} wins · {achievementMeta.gamesStarted} games
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSwitchTab('puzzles')}
          className="text-left rounded-xl bg-[#eaf2f8] border border-[#a9c7df] px-4 py-2.5 hover:border-[#235789] transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#1d476e]">
            <span>Puzzle Rate</span>
            <Target className="w-3.5 h-3.5 text-[#235789]" />
          </div>
          <div className="font-mono tabular-nums text-xl font-bold text-[#1a1e1b] mt-0.5 leading-tight">
            {solvedCount > 0 ? `${puzzleRate}%` : 'Stage 1'}
          </div>
          <div className="text-[11px] text-[#355c7d] tabular-nums">
            {solvedCount} cleared · Best run {achievementMeta.bestPuzzleRun}
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenDailyPuzzle}
          className="text-left rounded-xl bg-[#f9ecec] border border-[#d9b2b6] px-4 py-2.5 hover:border-[#8c2f39] transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#73262e]">
            <span>Daily Streak</span>
            <Flame className="w-3.5 h-3.5 text-[#8c2f39]" />
          </div>
          <div className="font-mono tabular-nums text-xl font-bold text-[#1a1e1b] mt-0.5 leading-tight">
            {displayStreak}d
          </div>
          <div className="text-[11px] text-[#7a3f46] tabular-nums">
            Best {achievementMeta.bestDailyStreak}d · {dailyPuzzleDone ? 'Puzzle done' : 'Daily open'}
          </div>
        </button>

        <button
          type="button"
          onClick={() => setAchievementsOpen(true)}
          className="text-left rounded-xl bg-[#e8f2ed] border border-[#a0c6b7] px-4 py-2.5 hover:border-[#1b4d3e] transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#164033]">
            <span>Trophies</span>
            <Crown className="w-3.5 h-3.5 text-[#1b4d3e]" />
          </div>
          <div className="font-mono tabular-nums text-xl font-bold text-[#1a1e1b] mt-0.5 leading-tight">
            {earnedTrophiesCount}/{trophies.length}
          </div>
          <div className="text-[11px] text-[#316351] tabular-nums">
            {unlockedCount}/{TOTAL_ACHIEVEMENTS} achievements
          </div>
        </button>
      </div>

      {/* Row 3: Prominent Rook-E Centerpiece + Compact Daily Puzzle */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        {/* Left: Bigger, Noticeable Rook-E Companion Block */}
        <div className="xl:col-span-7 flex flex-col">
          <RookePanel />
        </div>

        {/* Right: Smaller Compact Daily Puzzle Board */}
        <section className="xl:col-span-5 bg-white border border-[#d6cbb7] rounded-xl p-4 flex flex-col justify-between gap-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-[#235789]">
                Daily Puzzle · {daily.dayLabel}
              </div>
              <h2 className="font-royal text-base font-bold text-[#1a1e1b] leading-snug truncate">
                {daily.puzzle.title}
              </h2>
            </div>
            <div className="text-right shrink-0">
              <div className="text-[10px] font-mono tabular-nums text-[#5c5a54]">
                Lives {puzzleLives}/{DAILY_MAX_LIVES}
              </div>
              <div
                className="flex items-center gap-0.5 mt-0.5 justify-end"
                aria-label={`${puzzleLives} lives remaining`}
              >
                {Array.from({ length: DAILY_MAX_LIVES }, (_, i) => (
                  <Heart
                    key={i}
                    className={`w-3 h-3 ${
                      i < puzzleLives
                        ? 'text-[#8c2f39] fill-[#8c2f39]'
                        : 'text-[#d6cbb7] fill-transparent'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="relative w-full max-w-[232px] mx-auto aspect-square rounded-lg overflow-hidden border-[4px] border-[#4c3724] bg-[#4c3724]">
            <ChessBoardView
              fen={puzzleFen}
              orientation={turnColor}
              pieceStyleId={profile.pieceStyle}
              selectedSq={selectedSq}
              legalMoves={legalMoves}
              lastMove={lastMove}
              showLegalDots={profile.legalDots}
              interactive={!solvedInline && !outOfLives}
              onSquareClick={handleInlineSquareClick}
              pieceSizeClass="text-lg sm:text-xl"
              ariaLabel={`Daily puzzle: ${daily.puzzle.title}`}
            />
            {outOfLives && (
              <div className="absolute inset-0 bg-[#1a1e1b]/88 flex flex-col items-center justify-center p-3 text-center gap-2">
                <div className="font-royal text-base font-bold text-white">Out of lives</div>
                <button
                  type="button"
                  onClick={handleRestartInline}
                  className="px-3.5 py-1.5 rounded-lg bg-[#1b4d3e] hover:bg-[#23614e] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Try Again</span>
                </button>
              </div>
            )}
          </div>

          {puzzleMsg ? (
            <div
              className={`rounded-lg border px-3 py-1.5 text-xs leading-snug text-center ${
                puzzleMsg.tone === 'ok'
                  ? 'bg-[#e6f0ec] border-[#79a795] text-[#164033]'
                  : 'bg-[#f9eaea] border-[#d9a3a8] text-[#71252d]'
              }`}
            >
              {puzzleMsg.text}
            </div>
          ) : (
            <div className="text-[11px] text-[#636058] text-center">
              {turnColor === 'w' ? 'White' : 'Black'} to move · Mate in one · No hints
            </div>
          )}

          <div className="flex items-center justify-between gap-2 pt-0.5 border-t border-[#efe8da]">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleRestartInline}
                className="px-2.5 py-1.5 rounded-lg bg-[#f5f1e8] hover:bg-[#ebe4d6] border border-[#d6cbb7] text-[#1a1e1b] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={handleShareDaily}
                className="px-2.5 py-1.5 rounded-lg bg-[#235789] hover:bg-[#1d476e] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <Share2 className="w-3 h-3" />
                <span>Share</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => onSwitchTab('puzzles')}
              className="text-xs font-semibold text-[#1b4d3e] hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>Ladder</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>
      </div>

      {/* Row 4: Quick Modes + Trophy Case Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Compact 2x2 Quick Play Modes */}
        <section className="lg:col-span-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onSwitchTab('play')}
            className="text-left rounded-xl bg-white hover:bg-[#fbf2e1]/60 border border-[#dfd6c5] hover:border-[#b5791e] p-3 transition cursor-pointer flex items-center gap-2.5"
          >
            <div className="w-9 h-9 rounded-lg bg-[#fbf2e1] text-[#b5791e] flex items-center justify-center shrink-0">
              <Users className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-[#1a1e1b] truncate">Play Friends</div>
              <div className="text-[11px] text-[#636058] truncate">Rooms &amp; events</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSwitchTab('play')}
            className="text-left rounded-xl bg-white hover:bg-[#f9ecec]/60 border border-[#dfd6c5] hover:border-[#8c2f39] p-3 transition cursor-pointer flex items-center gap-2.5"
          >
            <div className="w-9 h-9 rounded-lg bg-[#f9ecec] text-[#8c2f39] flex items-center justify-center shrink-0">
              <Swords className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-[#1a1e1b] truncate">Bot Match</div>
              <div className="text-[11px] text-[#636058] truncate">4 levels · Elo</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSwitchTab('puzzles')}
            className="text-left rounded-xl bg-white hover:bg-[#eaf2f8]/60 border border-[#dfd6c5] hover:border-[#235789] p-3 transition cursor-pointer flex items-center gap-2.5"
          >
            <div className="w-9 h-9 rounded-lg bg-[#eaf2f8] text-[#235789] flex items-center justify-center shrink-0">
              <Target className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-[#1a1e1b] truncate">Checkmate Ladder</div>
              <div className="text-[11px] text-[#636058] truncate">Stage {solvedCount + 1} · 5 lives</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSwitchTab('story')}
            className="text-left rounded-xl bg-white hover:bg-[#e8f2ed]/60 border border-[#dfd6c5] hover:border-[#1b4d3e] p-3 transition cursor-pointer flex items-center gap-2.5"
          >
            <div className="w-9 h-9 rounded-lg bg-[#e8f2ed] text-[#1b4d3e] flex items-center justify-center shrink-0">
              <ScrollText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-[#1a1e1b] truncate">Story Mode</div>
              <div className="text-[11px] text-[#636058] truncate">
                Realm {realmState.realmLevel} · {Math.min(conqueredCount, 60)}/60
              </div>
            </div>
          </button>
        </section>

        {/* Compact Colorful Trophy Case */}
        <section className="lg:col-span-7 bg-white border border-[#dfd6c5] rounded-xl p-3.5 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm">
              <h2 className="font-royal text-base font-bold text-[#1a1e1b]">Trophies</h2>
              <span className="text-xs font-mono tabular-nums text-[#636058]">
                {earnedTrophiesCount}/{trophies.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setAchievementsOpen(true)}
              className="text-xs font-semibold text-[#1b4d3e] hover:underline cursor-pointer whitespace-nowrap"
            >
              Achievements ({unlockedCount}/{TOTAL_ACHIEVEMENTS})
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {trophies.map((t) => {
              const Icon = t.icon;
              return (
                <div
                  key={t.id}
                  title={t.desc}
                  className={`rounded-lg border px-2 py-1.5 flex items-center gap-2 transition ${
                    t.earned
                      ? `${t.bg} ${t.border}`
                      : 'bg-[#f8f5ee] border-[#e5ddcf] opacity-75'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                      t.earned ? t.badge : 'bg-[#e6dfd1] text-[#8f897d]'
                    }`}
                  >
                    <Icon className="w-3 h-3" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-[#1a1e1b] truncate leading-tight">
                      {t.name}
                    </div>
                    <div className="text-[10px] font-mono tabular-nums text-[#636058] leading-tight">
                      {t.status}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Subtle Bottom Bar for Feedback & Quick Links */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#636058]">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onSwitchTab('learn')}
            className="hover:text-[#1b4d3e] font-medium cursor-pointer"
          >
            Learn Chess
          </button>
          <button
            type="button"
            onClick={() => onSwitchTab('leaderboard')}
            className="hover:text-[#1b4d3e] font-medium cursor-pointer"
          >
            Leaderboard
          </button>
          <button
            type="button"
            onClick={() => onSwitchTab('watch')}
            className="hover:text-[#1b4d3e] font-medium cursor-pointer"
          >
            Watch Live
          </button>
        </div>
        <button
          type="button"
          onClick={() => setFeedbackOpen((v) => !v)}
          className="inline-flex items-center gap-1 hover:text-[#1a1e1b] cursor-pointer"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>{feedbackOpen ? 'Hide feedback' : 'Feedback'}</span>
        </button>
      </div>

      {feedbackOpen && (
        <form
          onSubmit={handleFeedback}
          className="bg-white border border-[#dfd6c5] rounded-xl p-3 flex flex-col sm:flex-row gap-2 items-stretch sm:items-center"
        >
          <select
            value={feedbackKind}
            onChange={(e) => setFeedbackKind(e.target.value)}
            className="bg-[#f5f1e8] border border-[#d6cbb7] rounded-lg px-2.5 py-2 text-xs text-[#1a1e1b]"
          >
            <option value="Suggestion">Suggestion</option>
            <option value="Bug report">Bug report</option>
            <option value="Other">Other</option>
          </select>
          <input
            type="text"
            maxLength={500}
            required
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            placeholder="Share a note or idea..."
            className="flex-1 bg-[#f5f1e8] border border-[#d6cbb7] rounded-lg px-3 py-2 text-xs text-[#1a1e1b]"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-[#1b4d3e] hover:bg-[#23614e] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            Send
          </button>
        </form>
      )}

      {/* Achievements Modal (keeps Lobby compact with zero blog scrolling!) */}
      {achievementsOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#1a1e1b]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setAchievementsOpen(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[82vh] bg-[#fdfbf7] border border-[#dfd6c5] rounded-xl shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#dfd6c5] flex items-center justify-between gap-3">
              <div>
                <h3 className="font-royal text-xl font-bold text-[#1a1e1b]">Achievements</h3>
                <p className="text-xs text-[#636058] tabular-nums">
                  {unlockedCount} of {TOTAL_ACHIEVEMENTS} completed
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAchievementsOpen(false)}
                aria-label="Close achievements"
                className="p-1.5 rounded-lg bg-[#f5f1e8] hover:bg-[#ebe4d6] text-[#5c5a54] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-5 pt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[#e8e0d1] pb-2 text-xs font-medium">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setAchCategory(cat.id)}
                  className={`pb-2 -mb-[9px] border-b-2 transition cursor-pointer whitespace-nowrap ${
                    achCategory === cat.id
                      ? 'text-[#1b4d3e] border-[#1b4d3e] font-semibold'
                      : 'text-[#636058] border-transparent hover:text-[#1a1e1b]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="p-5 overflow-y-auto divide-y divide-[#e8e0d1]">
              {filteredAchievements.map((item) => {
                const pct =
                  item.target > 0 ? Math.min(100, Math.round((item.current / item.target) * 100)) : 0;
                return (
                  <div key={item.id} className="py-3 flex items-center gap-3.5">
                    <div
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${
                        item.unlocked
                          ? 'bg-[#e6f0ec] border-[#79a795]'
                          : 'bg-[#f5f1e8] border-[#dfd6c5]'
                      }`}
                    >
                      <AchievementIcon icon={item.icon} unlocked={item.unlocked} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#1a1e1b] truncate">
                          {item.title}
                        </span>
                        <span
                          className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border shrink-0 ${TIER_BADGE[item.tier]}`}
                        >
                          {item.tier}
                        </span>
                      </div>
                      <p className="text-xs text-[#636058] mt-0.5">{item.desc}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <div className="h-1.5 flex-1 bg-[#e8e0d1] rounded-full overflow-hidden">
                          <div
                            className={item.unlocked ? 'h-full bg-[#1b4d3e]' : 'h-full bg-[#b5791e]'}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-mono tabular-nums text-[#636058] shrink-0">
                          {item.unlocked ? 'Done' : `${item.current}/${item.target}`}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
