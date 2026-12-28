import type { PlayerProfile } from '../types/chess';
import type { HeroPieceRole, RealmSaveState } from './storyCampaign';
import { getTodayDateKey, getYesterdayDateKey } from './dailyPuzzles';

export type AchievementCategory =
  | 'all'
  | 'streaks'
  | 'puzzles'
  | 'rating'
  | 'story'
  | 'towns'
  | 'heroes';

export type AchievementIconKey =
  | 'flame'
  | 'target'
  | 'trophy'
  | 'crown'
  | 'shield'
  | 'swords'
  | 'compass'
  | 'book'
  | 'award'
  | 'calendar'
  | 'zap'
  | 'map'
  | 'lock'
  | 'users'
  | 'star';

export interface AchievementStats {
  profile: PlayerProfile;
  solvedCount: number;
  realm: RealmSaveState;
  extra: AchievementMeta;
}

export interface AchievementMeta {
  gamesStarted: number;
  gamesWon: number;
  botWinsHard: number;
  botWinsExpert: number;
  tournamentsCreated: number;
  dailyStreak: number;
  bestDailyStreak: number;
  lastActiveDate: string;
  dailyPuzzlesSolved: number;
  dailyPuzzleDates: string[];
  currentPuzzleRun: number;
  bestPuzzleRun: number;
  perfectPuzzles: number;
  watchedGame: boolean;
  visitedLearn: boolean;
  feedbackSent: boolean;
  flippedBoard: boolean;
}

export interface AchievementDef {
  id: string;
  title: string;
  desc: string;
  category: Exclude<AchievementCategory, 'all'>;
  icon: AchievementIconKey;
  tier: 'bronze' | 'silver' | 'gold' | 'royal';
  progress: (s: AchievementStats) => { current: number; target: number };
  check: (s: AchievementStats) => boolean;
}

const META_KEY = 'spectacular_achievements_meta_v1';
const META_BY_ACCOUNT_KEY = 'spectacular_achievements_meta_by_account_v1';
const META_LEGACY_CLAIMED_KEY = 'spectacular_achievements_meta_legacy_claimed_v1';

export const DEFAULT_ACHIEVEMENT_META: AchievementMeta = {
  gamesStarted: 0,
  gamesWon: 0,
  botWinsHard: 0,
  botWinsExpert: 0,
  tournamentsCreated: 0,
  dailyStreak: 0,
  bestDailyStreak: 0,
  lastActiveDate: '',
  dailyPuzzlesSolved: 0,
  dailyPuzzleDates: [],
  currentPuzzleRun: 0,
  bestPuzzleRun: 0,
  perfectPuzzles: 0,
  watchedGame: false,
  visitedLearn: false,
  feedbackSent: false,
  flippedBoard: false,
};

function uniqueStrings(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return [...new Set(raw.filter((x): x is string => typeof x === 'string' && x.length > 0))].slice(-120);
}

export function sanitizeAchievementMeta(raw: unknown): AchievementMeta {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_ACHIEVEMENT_META };
  const obj = raw as Record<string, unknown>;
  const dailyPuzzleDates = uniqueStrings(obj.dailyPuzzleDates);
  return {
    gamesStarted: Math.max(0, Number(obj.gamesStarted) || 0),
    gamesWon: Math.max(0, Number(obj.gamesWon) || 0),
    botWinsHard: Math.max(0, Number(obj.botWinsHard) || 0),
    botWinsExpert: Math.max(0, Number(obj.botWinsExpert) || 0),
    tournamentsCreated: Math.max(0, Number(obj.tournamentsCreated) || 0),
    dailyStreak: Math.max(0, Number(obj.dailyStreak) || 0),
    bestDailyStreak: Math.max(0, Number(obj.bestDailyStreak) || 0),
    lastActiveDate: typeof obj.lastActiveDate === 'string' ? obj.lastActiveDate : '',
    dailyPuzzlesSolved: Math.max(dailyPuzzleDates.length, Number(obj.dailyPuzzlesSolved) || 0),
    dailyPuzzleDates,
    currentPuzzleRun: Math.max(0, Number(obj.currentPuzzleRun) || 0),
    bestPuzzleRun: Math.max(0, Number(obj.bestPuzzleRun) || 0),
    perfectPuzzles: Math.max(0, Number(obj.perfectPuzzles) || 0),
    watchedGame: Boolean(obj.watchedGame),
    visitedLearn: Boolean(obj.visitedLearn),
    feedbackSent: Boolean(obj.feedbackSent),
    flippedBoard: Boolean(obj.flippedBoard),
  };
}

export function mergeAchievementMeta(local: AchievementMeta, remote: AchievementMeta): AchievementMeta {
  const dailyPuzzleDates = [...new Set([...local.dailyPuzzleDates, ...remote.dailyPuzzleDates])].slice(-120);
  const lastActiveDate =
    local.lastActiveDate >= remote.lastActiveDate ? local.lastActiveDate : remote.lastActiveDate;
  const dailyStreak =
    local.lastActiveDate > remote.lastActiveDate
      ? local.dailyStreak
      : remote.lastActiveDate > local.lastActiveDate
      ? remote.dailyStreak
      : Math.max(local.dailyStreak, remote.dailyStreak);
  return {
    gamesStarted: Math.max(local.gamesStarted, remote.gamesStarted),
    gamesWon: Math.max(local.gamesWon, remote.gamesWon),
    botWinsHard: Math.max(local.botWinsHard, remote.botWinsHard),
    botWinsExpert: Math.max(local.botWinsExpert, remote.botWinsExpert),
    tournamentsCreated: Math.max(local.tournamentsCreated, remote.tournamentsCreated),
    dailyStreak,
    bestDailyStreak: Math.max(local.bestDailyStreak, remote.bestDailyStreak, dailyStreak),
    lastActiveDate,
    dailyPuzzlesSolved: Math.max(local.dailyPuzzlesSolved, remote.dailyPuzzlesSolved, dailyPuzzleDates.length),
    dailyPuzzleDates,
    currentPuzzleRun: Math.max(local.currentPuzzleRun, remote.currentPuzzleRun),
    bestPuzzleRun: Math.max(local.bestPuzzleRun, remote.bestPuzzleRun),
    perfectPuzzles: Math.max(local.perfectPuzzles, remote.perfectPuzzles),
    watchedGame: local.watchedGame || remote.watchedGame,
    visitedLearn: local.visitedLearn || remote.visitedLearn,
    feedbackSent: local.feedbackSent || remote.feedbackSent,
    flippedBoard: local.flippedBoard || remote.flippedBoard,
  };
}

export function getDisplayStreak(meta: AchievementMeta, now: Date = new Date()): number {
  if (!meta.lastActiveDate) return 0;
  const today = getTodayDateKey(now);
  const yesterday = getYesterdayDateKey(now);
  if (meta.lastActiveDate === today || meta.lastActiveDate === yesterday) {
    return meta.dailyStreak;
  }
  return 0;
}

export function recordDailyActivity(meta: AchievementMeta, now: Date = new Date()): AchievementMeta {
  const today = getTodayDateKey(now);
  if (meta.lastActiveDate === today) {
    return meta;
  }
  const yesterday = getYesterdayDateKey(now);
  const nextStreak = meta.lastActiveDate === yesterday ? Math.max(1, meta.dailyStreak + 1) : 1;
  return {
    ...meta,
    dailyStreak: nextStreak,
    bestDailyStreak: Math.max(meta.bestDailyStreak, nextStreak),
    lastActiveDate: today,
  };
}

export function loadAchievementMeta(accountKey?: string): AchievementMeta {
  try {
    if (accountKey) {
      const normalized = accountKey.toLowerCase().trim();
      const mapObj = JSON.parse(localStorage.getItem(META_BY_ACCOUNT_KEY) || '{}');
      if (mapObj && typeof mapObj === 'object' && mapObj[normalized]) {
        return sanitizeAchievementMeta(mapObj[normalized]);
      }
      const claimed = localStorage.getItem(META_LEGACY_CLAIMED_KEY);
      if (!claimed) {
        const legacyRaw = JSON.parse(localStorage.getItem(META_KEY) || 'null');
        if (legacyRaw && typeof legacyRaw === 'object') {
          const migrated = sanitizeAchievementMeta(legacyRaw);
          if (!normalized.startsWith('guest_')) {
            mapObj[normalized] = migrated;
            localStorage.setItem(META_BY_ACCOUNT_KEY, JSON.stringify(mapObj));
            localStorage.setItem(META_LEGACY_CLAIMED_KEY, normalized);
          }
          return migrated;
        }
      }
      return { ...DEFAULT_ACHIEVEMENT_META };
    }

    const raw = JSON.parse(localStorage.getItem(META_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      return sanitizeAchievementMeta(raw);
    }
  } catch {
    // ignore
  }
  return { ...DEFAULT_ACHIEVEMENT_META };
}

export function saveAchievementMeta(meta: AchievementMeta, accountKey?: string): void {
  try {
    if (accountKey) {
      const normalized = accountKey.toLowerCase().trim();
      const mapObj = JSON.parse(localStorage.getItem(META_BY_ACCOUNT_KEY) || '{}');
      mapObj[normalized] = meta;
      localStorage.setItem(META_BY_ACCOUNT_KEY, JSON.stringify(mapObj));
      if (!localStorage.getItem(META_LEGACY_CLAIMED_KEY) && !normalized.startsWith('guest_')) {
        localStorage.setItem(META_LEGACY_CLAIMED_KEY, normalized);
      }
      return;
    }
    localStorage.setItem(META_KEY, JSON.stringify(meta));
  } catch {
    // ignore
  }
}

function heroLv(realm: RealmSaveState, role: HeroPieceRole): number {
  return realm.heroLevels?.[role] || 1;
}

function maxHeroLv(realm: RealmSaveState): number {
  const levels = realm.heroLevels || { k: 1, q: 1, r: 1, b: 1, n: 1, p: 1 };
  return Math.max(...(Object.values(levels) as number[]));
}

function totalHeroLevels(realm: RealmSaveState): number {
  const levels = realm.heroLevels || { k: 1, q: 1, r: 1, b: 1, n: 1, p: 1 };
  return (Object.values(levels) as number[]).reduce((sum, n) => sum + Math.max(1, n), 0);
}

function clampProg(current: number, target: number) {
  return { current: Math.min(Math.max(0, current), target), target };
}

export const ACHIEVEMENTS: AchievementDef[] = [
  // DAILY & STREAKS
  {
    id: 'st_3',
    title: 'Three-Day Habit',
    desc: 'Play a match or solve a puzzle 3 days in a row.',
    category: 'streaks',
    icon: 'flame',
    tier: 'bronze',
    progress: (s) => clampProg(s.extra.bestDailyStreak, 3),
    check: (s) => s.extra.bestDailyStreak >= 3,
  },
  {
    id: 'st_7',
    title: 'Full Week Discipline',
    desc: 'Maintain a 7-day chess streak without missing a day.',
    category: 'streaks',
    icon: 'flame',
    tier: 'silver',
    progress: (s) => clampProg(s.extra.bestDailyStreak, 7),
    check: (s) => s.extra.bestDailyStreak >= 7,
  },
  {
    id: 'st_14',
    title: 'Iron Fortnight',
    desc: 'Hold an unbroken 14-day play streak.',
    category: 'streaks',
    icon: 'calendar',
    tier: 'gold',
    progress: (s) => clampProg(s.extra.bestDailyStreak, 14),
    check: (s) => s.extra.bestDailyStreak >= 14,
  },
  {
    id: 'st_30',
    title: 'Unstoppable Routine',
    desc: 'Show up and play for 30 consecutive days.',
    category: 'streaks',
    icon: 'crown',
    tier: 'royal',
    progress: (s) => clampProg(s.extra.bestDailyStreak, 30),
    check: (s) => s.extra.bestDailyStreak >= 30,
  },
  {
    id: 'dp_3',
    title: 'Daily Solver',
    desc: 'Complete 3 Daily Puzzles on separate days.',
    category: 'streaks',
    icon: 'target',
    tier: 'bronze',
    progress: (s) => clampProg(s.extra.dailyPuzzlesSolved, 3),
    check: (s) => s.extra.dailyPuzzlesSolved >= 3,
  },
  {
    id: 'dp_10',
    title: 'Dedicated Calculator',
    desc: 'Complete 10 Daily Puzzles with zero hints.',
    category: 'streaks',
    icon: 'zap',
    tier: 'gold',
    progress: (s) => clampProg(s.extra.dailyPuzzlesSolved, 10),
    check: (s) => s.extra.dailyPuzzlesSolved >= 10,
  },
  {
    id: 'dp_25',
    title: 'Daily Mastermind',
    desc: 'Crack 25 Daily Puzzles across the calendar.',
    category: 'streaks',
    icon: 'trophy',
    tier: 'royal',
    progress: (s) => clampProg(s.extra.dailyPuzzlesSolved, 25),
    check: (s) => s.extra.dailyPuzzlesSolved >= 25,
  },

  // CHECKMATE LADDER (NO HINTS, 5 LIVES)
  {
    id: 'p_5',
    title: 'Opening Clearance',
    desc: 'Break through Stage 5 of the Checkmate Ladder.',
    category: 'puzzles',
    icon: 'target',
    tier: 'bronze',
    progress: (s) => clampProg(s.solvedCount, 5),
    check: (s) => s.solvedCount >= 5,
  },
  {
    id: 'p_15',
    title: 'Pattern Breaker',
    desc: 'Clear 15 sequential stages with no hints.',
    category: 'puzzles',
    icon: 'swords',
    tier: 'silver',
    progress: (s) => clampProg(s.solvedCount, 15),
    check: (s) => s.solvedCount >= 15,
  },
  {
    id: 'p_30',
    title: 'Endgame Surgeon',
    desc: 'Reach Stage 30 on the Checkmate Ladder.',
    category: 'puzzles',
    icon: 'shield',
    tier: 'gold',
    progress: (s) => clampProg(s.solvedCount, 30),
    check: (s) => s.solvedCount >= 30,
  },
  {
    id: 'p_perfect_10',
    title: 'Surgical Eye',
    desc: 'Solve 10 puzzles cleanly with all 5 lives intact.',
    category: 'puzzles',
    icon: 'zap',
    tier: 'gold',
    progress: (s) => clampProg(s.extra.perfectPuzzles, 10),
    check: (s) => s.extra.perfectPuzzles >= 10,
  },
  {
    id: 'p_perfect_25',
    title: 'Cold Precision',
    desc: 'Solve 25 puzzles without dropping a single life.',
    category: 'puzzles',
    icon: 'crown',
    tier: 'royal',
    progress: (s) => clampProg(s.extra.perfectPuzzles, 25),
    check: (s) => s.extra.perfectPuzzles >= 25,
  },
  {
    id: 'p_run_10',
    title: 'Unbroken Chain',
    desc: 'Solve 10 puzzles in a row with zero wrong moves.',
    category: 'puzzles',
    icon: 'flame',
    tier: 'gold',
    progress: (s) => clampProg(s.extra.bestPuzzleRun, 10),
    check: (s) => s.extra.bestPuzzleRun >= 10,
  },
  {
    id: 'p_run_20',
    title: 'Relentless Focus',
    desc: 'Chain 20 consecutive flawless puzzle solves.',
    category: 'puzzles',
    icon: 'trophy',
    tier: 'royal',
    progress: (s) => clampProg(s.extra.bestPuzzleRun, 20),
    check: (s) => s.extra.bestPuzzleRun >= 20,
  },
  {
    id: 'p_all',
    title: 'Ladder Complete',
    desc: 'Finish every stage in the Checkmate Ladder.',
    category: 'puzzles',
    icon: 'award',
    tier: 'royal',
    progress: (s) => clampProg(s.solvedCount, 50),
    check: (s) => s.solvedCount >= 50,
  },

  // COMPETITION & RATING
  {
    id: 'c_wins_5',
    title: 'Five on the Board',
    desc: 'Win 5 competitive games in Play mode.',
    category: 'rating',
    icon: 'swords',
    tier: 'bronze',
    progress: (s) => clampProg(s.extra.gamesWon, 5),
    check: (s) => s.extra.gamesWon >= 5,
  },
  {
    id: 'c_wins_20',
    title: 'Club Contender',
    desc: 'Earn 20 victories across live or bot matches.',
    category: 'rating',
    icon: 'trophy',
    tier: 'silver',
    progress: (s) => clampProg(s.extra.gamesWon, 20),
    check: (s) => s.extra.gamesWon >= 20,
  },
  {
    id: 'c_hard_bot',
    title: 'Giant Slayer',
    desc: 'Defeat the Club Captain (Hard) bot.',
    category: 'rating',
    icon: 'shield',
    tier: 'gold',
    progress: (s) => clampProg(s.extra.botWinsHard, 1),
    check: (s) => s.extra.botWinsHard >= 1,
  },
  {
    id: 'c_expert_bot',
    title: 'Machine Breaker',
    desc: 'Defeat the Grandmaster Bot (Expert).',
    category: 'rating',
    icon: 'crown',
    tier: 'royal',
    progress: (s) => clampProg(s.extra.botWinsExpert, 1),
    check: (s) => s.extra.botWinsExpert >= 1,
  },
  {
    id: 'c_tourney_host',
    title: 'Club Organizer',
    desc: 'Host a custom club tournament for friends.',
    category: 'rating',
    icon: 'users',
    tier: 'silver',
    progress: (s) => clampProg(s.extra.tournamentsCreated, 1),
    check: (s) => s.extra.tournamentsCreated >= 1,
  },
  {
    id: 'r_1350',
    title: 'Sharp Climber',
    desc: 'Push your club Elo rating to 1350 or higher.',
    category: 'rating',
    icon: 'target',
    tier: 'silver',
    progress: (s) => clampProg(Math.max(0, s.profile.elo - 1200), 150),
    check: (s) => s.profile.elo >= 1350,
  },
  {
    id: 'r_1500',
    title: 'Candidate Master',
    desc: 'Break through the 1500 Elo barrier.',
    category: 'rating',
    icon: 'award',
    tier: 'gold',
    progress: (s) => clampProg(Math.max(0, s.profile.elo - 1200), 300),
    check: (s) => s.profile.elo >= 1500,
  },
  {
    id: 'r_1700',
    title: 'Elite Tier',
    desc: 'Climb to a 1700+ club Elo rating.',
    category: 'rating',
    icon: 'crown',
    tier: 'royal',
    progress: (s) => clampProg(Math.max(0, s.profile.elo - 1200), 500),
    check: (s) => s.profile.elo >= 1700,
  },
  {
    id: 'r_1900',
    title: 'Apex Rating',
    desc: 'Reach 1900 Elo — reserved for true veterans.',
    category: 'rating',
    icon: 'star',
    tier: 'royal',
    progress: (s) => clampProg(Math.max(0, s.profile.elo - 1200), 700),
    check: (s) => s.profile.elo >= 1900,
  },

  // STORY MODE CAMPAIGN
  {
    id: 'k_war_12',
    title: 'Border Captain',
    desc: 'Capture 12 territories in a single realm campaign.',
    category: 'story',
    icon: 'map',
    tier: 'silver',
    progress: (s) => clampProg(s.realm.conqueredWars.length, 12),
    check: (s) => s.realm.conqueredWars.length >= 12,
  },
  {
    id: 'k_war_30',
    title: 'Halfway Sovereign',
    desc: 'Claim 30 of the 60 lands inside a realm.',
    category: 'story',
    icon: 'compass',
    tier: 'gold',
    progress: (s) => clampProg(s.realm.conqueredWars.length, 30),
    check: (s) => s.realm.conqueredWars.length >= 30,
  },
  {
    id: 'k_war_60',
    title: 'Realm Conqueror',
    desc: 'Conquer all 60 territories and finish Realm 1.',
    category: 'story',
    icon: 'crown',
    tier: 'royal',
    progress: (s) => clampProg(s.realm.realmLevel >= 2 ? 60 : s.realm.conqueredWars.length, 60),
    check: (s) => s.realm.conqueredWars.length >= 60 || s.realm.realmLevel >= 2,
  },
  {
    id: 'k_flawless_realm',
    title: 'Zero Defeats',
    desc: 'Capture 20+ lands without losing a single war.',
    category: 'story',
    icon: 'shield',
    tier: 'royal',
    progress: (s) => clampProg((s.realm.warsLost || 0) === 0 ? s.realm.conqueredWars.length : 0, 20),
    check: (s) => s.realm.conqueredWars.length >= 20 && (s.realm.warsLost || 0) === 0,
  },
  {
    id: 's_episodes_all',
    title: 'Keeper of the Castle',
    desc: 'Complete all 4 mystery episodes inside the Castle.',
    category: 'story',
    icon: 'book',
    tier: 'gold',
    progress: (s) => {
      const eps = s.realm.resolvedEpisodes || [];
      const count = ['detective', 'spy', 'tension', 'rescue'].filter((tag) =>
        eps.some((k) => k.endsWith(`_${tag}`)),
      ).length;
      return clampProg(count, 4);
    },
    check: (s) => {
      const eps = s.realm.resolvedEpisodes || [];
      return ['detective', 'spy', 'tension', 'rescue'].every((tag) =>
        eps.some((k) => k.endsWith(`_${tag}`)),
      );
    },
  },
  {
    id: 's_history_6',
    title: 'Chronicle Master',
    desc: 'Unlock and read the history of all 6 chess heroes.',
    category: 'story',
    icon: 'book',
    tier: 'gold',
    progress: (s) => clampProg(s.realm.historiesRead?.length || 0, 6),
    check: (s) => (s.realm.historiesRead?.length || 0) >= 6,
  },
  {
    id: 's_dragon_ride',
    title: 'Sky Sovereign',
    desc: 'Unlock the Dragon Cave in Realm 3 and take flight.',
    category: 'story',
    icon: 'flame',
    tier: 'royal',
    progress: (s) => clampProg(s.realm.flewDragon ? 3 : Math.min(2, s.realm.realmLevel - 1), 3),
    check: (s) => Boolean(s.realm.flewDragon),
  },
  {
    id: 's_realm_5',
    title: 'Five Realms United',
    desc: 'Reach Realm 5: Starlight Dominion.',
    category: 'story',
    icon: 'star',
    tier: 'royal',
    progress: (s) => clampProg(s.realm.realmLevel, 5),
    check: (s) => s.realm.realmLevel >= 5,
  },

  // HEROES
  {
    id: 'h_drills_15',
    title: 'Grand Strategist',
    desc: 'Complete 15 tactical drills inside the Castle.',
    category: 'heroes',
    icon: 'swords',
    tier: 'gold',
    progress: (s) => clampProg(s.realm.tacticDrillsSolved || 0, 15),
    check: (s) => (s.realm.tacticDrillsSolved || 0) >= 15,
  },
  {
    id: 'h_specialist',
    title: 'Champion Hero',
    desc: 'Train any hero piece to Level 4.',
    category: 'heroes',
    icon: 'award',
    tier: 'gold',
    progress: (s) => clampProg(maxHeroLv(s.realm), 4),
    check: (s) => maxHeroLv(s.realm) >= 4,
  },
  {
    id: 'h_team_20',
    title: 'Legendary Six',
    desc: 'Reach 20 combined levels across all 6 heroes.',
    category: 'heroes',
    icon: 'crown',
    tier: 'royal',
    progress: (s) => clampProg(totalHeroLevels(s.realm), 20),
    check: (s) => totalHeroLevels(s.realm) >= 20,
  },
  {
    id: 'h_royal_standard',
    title: 'Royal Standard',
    desc: 'Command armies under all 4 house banners.',
    category: 'heroes',
    icon: 'shield',
    tier: 'silver',
    progress: (s) => clampProg(s.realm.colorsUsed?.length || 0, 4),
    check: (s) => (s.realm.colorsUsed?.length || 0) >= 4,
  },

  // TOWN, PUZZLE ROOM & CAVES
  {
    id: 't_fix_6',
    title: 'Architect of Oakhaven',
    desc: 'Resolve all 6 village improvements in Oakhaven.',
    category: 'towns',
    icon: 'map',
    tier: 'gold',
    progress: (s) => clampProg(s.realm.fixedTownProblems?.length || 0, 6),
    check: (s) => (s.realm.fixedTownProblems?.length || 0) >= 6,
  },
  {
    id: 't_puzzle_all',
    title: 'Master of Riddles',
    desc: 'Solve all 6 mixed puzzles in the Floor 2 Puzzle Room.',
    category: 'towns',
    icon: 'lock',
    tier: 'gold',
    progress: (s) => clampProg(s.realm.nonChessSolved?.length || 0, 6),
    check: (s) => (s.realm.nonChessSolved?.length || 0) >= 6,
  },
  {
    id: 't_cave_6',
    title: 'Deep Delver',
    desc: 'Discover relics inside all 6 caves across the realms.',
    category: 'towns',
    icon: 'compass',
    tier: 'royal',
    progress: (s) => clampProg(s.realm.cavesExplored?.length || 0, 6),
    check: (s) => (s.realm.cavesExplored?.length || 0) >= 6,
  },
  {
    id: 't_rich_1000',
    title: 'Vault Baron',
    desc: 'Accumulate 1,000+ Gold in the castle treasury.',
    category: 'towns',
    icon: 'trophy',
    tier: 'royal',
    progress: (s) => clampProg(s.realm.gold || 0, 1000),
    check: (s) => (s.realm.gold || 0) >= 1000,
  },
];

export const ACHIEVEMENTS_54 = ACHIEVEMENTS;
export const TOTAL_ACHIEVEMENTS = ACHIEVEMENTS.length;
export { heroLv };
