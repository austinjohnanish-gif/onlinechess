export interface DailyPuzzleItem {
  id: string;
  title: string;
  theme: string;
  difficulty: 'Club' | 'Sharp' | 'Master';
  fen: string;
  bestFrom: string;
  bestTo: string;
  explain: string;
}

// 21 unique, strictly verified single-mate-in-one puzzles (distinct from the main Ladder).
// Every FEN and move is verified with chess.js.
export const DAILY_PUZZLE_BANK: DailyPuzzleItem[] = [
  {
    id: 'daily_01',
    title: 'Knight’s Guard',
    theme: 'Arabian Motif',
    difficulty: 'Sharp',
    fen: '5r1k/R6p/5N2/8/8/8/6PP/6K1 w - - 0 1',
    bestFrom: 'a7',
    bestTo: 'h7',
    explain: 'Rxh7# — Rook and knight seal the h8 corner together.',
  },
  {
    id: 'daily_02',
    title: 'Back-Rank Mirror',
    theme: 'Back-Rank Mate',
    difficulty: 'Club',
    fen: '6k1/5ppp/8/8/1r6/8/5PPP/6K1 b - - 0 1',
    bestFrom: 'b4',
    bestTo: 'b1',
    explain: 'Rb1# — Swift strike along the undefended 1st rank.',
  },
  {
    id: 'daily_03',
    title: 'Corner Pocket',
    theme: 'Queen & Pawn',
    difficulty: 'Club',
    fen: '6k1/5p1p/5pQP/8/8/8/6P1/6K1 w - - 0 1',
    bestFrom: 'g6',
    bestTo: 'g7',
    explain: 'Qg7# — Deep h6 pawn anchors the queen strike.',
  },
  {
    id: 'daily_04',
    title: 'Kingside Collapse',
    theme: 'Queen & Knight',
    difficulty: 'Sharp',
    fen: 'r2q1rk1/ppp2p1p/2n3p1/6N1/8/7Q/PPP2PPP/R4RK1 w - - 0 1',
    bestFrom: 'h3',
    bestTo: 'h7',
    explain: 'Qxh7# — The knight shields the queen at point-blank range.',
  },
  {
    id: 'daily_05',
    title: 'Silent Support',
    theme: 'Rook Endgame',
    difficulty: 'Club',
    fen: '4k3/8/4K3/8/8/8/8/6R1 w - - 0 1',
    bestFrom: 'g1',
    bestTo: 'g8',
    explain: 'Rg8# — Direct king opposition cuts off every escape square.',
  },
  {
    id: 'daily_06',
    title: 'Reverse Trap',
    theme: 'Queen & Pawn',
    difficulty: 'Sharp',
    fen: '6k1/6p1/8/8/8/5p1q/6P1/6K1 b - - 0 1',
    bestFrom: 'h3',
    bestTo: 'g2',
    explain: 'Qxg2# — Supported close-range checkmate from Black.',
  },
  {
    id: 'daily_07',
    title: 'Cornered Rook',
    theme: 'Back-Rank Mate',
    difficulty: 'Club',
    fen: '1r4k1/5ppp/8/8/8/8/1R3PPP/6K1 w - - 0 1',
    bestFrom: 'b2',
    bestTo: 'b8',
    explain: 'Rxb8# — Capturing the lone defender ends the game immediately.',
  },
  {
    id: 'daily_08',
    title: 'Black Corridor',
    theme: 'Back-Rank Mate',
    difficulty: 'Club',
    fen: '6k1/5ppp/8/8/8/8/r4PPP/R5K1 b - - 0 1',
    bestFrom: 'a2',
    bestTo: 'a1',
    explain: 'Rxa1# — A sharp back-rank capture traps the White king.',
  },
  {
    id: 'daily_09',
    title: 'Queen Sweep',
    theme: 'Back-Rank Mate',
    difficulty: 'Club',
    fen: '4r1k1/5ppp/8/8/4Q3/8/5PPP/6K1 w - - 0 1',
    bestFrom: 'e4',
    bestTo: 'e8',
    explain: 'Qxe8# — Seizes the back rank and leaves the king boxed in.',
  },
  {
    id: 'daily_10',
    title: 'Edge Opposition',
    theme: 'Rook Endgame',
    difficulty: 'Club',
    fen: '5k2/8/5K2/8/8/8/8/2R5 w - - 0 1',
    bestFrom: 'c1',
    bestTo: 'c8',
    explain: 'Rc8# — Textbook opposition finish along the 8th rank.',
  },
  {
    id: 'daily_11',
    title: 'King Boxed',
    theme: 'Queen Endgame',
    difficulty: 'Club',
    fen: 'k7/8/2K5/8/8/8/8/1Q6 w - - 0 1',
    bestFrom: 'b1',
    bestTo: 'b7',
    explain: 'Qb7# — Clean queen finish supported by the king on c6.',
  },
  {
    id: 'daily_12',
    title: 'Rook Pin',
    theme: 'Back-Rank Mate',
    difficulty: 'Club',
    fen: '3r2k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
    bestFrom: 'd1',
    bestTo: 'd8',
    explain: 'Rxd8# — Removing the back-rank rook delivers instant checkmate.',
  },
  {
    id: 'daily_13',
    title: 'Black Back Rank',
    theme: 'Back-Rank Mate',
    difficulty: 'Club',
    fen: '6k1/5ppp/8/8/8/8/3q1PPP/3R2K1 b - - 0 1',
    bestFrom: 'd2',
    bestTo: 'd1',
    explain: 'Qxd1# — Snatches the undefended defender on the 1st rank.',
  },
  {
    id: 'daily_14',
    title: 'Side Rank',
    theme: 'Rook Endgame',
    difficulty: 'Club',
    fen: '1k6/8/1K6/8/8/8/8/6R1 w - - 0 1',
    bestFrom: 'g1',
    bestTo: 'g8',
    explain: 'Rg8# — Opposite-wing rook strike seals the trapped king.',
  },
  {
    id: 'daily_15',
    title: 'Black Lolli',
    theme: 'Queen & Pawn',
    difficulty: 'Sharp',
    fen: '6k1/6pp/8/8/8/5pPq/5P1P/5RK1 b - - 0 1',
    bestFrom: 'h3',
    bestTo: 'g2',
    explain: 'Qg2# — The advanced f3 pawn locks the kingside down.',
  },
  {
    id: 'daily_16',
    title: 'Rook Shield',
    theme: 'Back-Rank Mate',
    difficulty: 'Club',
    fen: '2r3k1/5ppp/8/8/8/8/2R2PPP/6K1 w - - 0 1',
    bestFrom: 'c2',
    bestTo: 'c8',
    explain: 'Rxc8# — Strikes down the c-file against an unguarded back rank.',
  },
  {
    id: 'daily_17',
    title: 'Black Rook Pin',
    theme: 'Back-Rank Mate',
    difficulty: 'Club',
    fen: '6k1/5ppp/8/8/8/8/4rPPP/4R1K1 b - - 0 1',
    bestFrom: 'e2',
    bestTo: 'e1',
    explain: 'Rxe1# — Decisive back-rank trade ends the match.',
  },
  {
    id: 'daily_18',
    title: 'Knight & Rook',
    theme: 'Anastasia’s Motif',
    difficulty: 'Master',
    fen: '6r1/4N1pk/8/3R4/8/8/6PP/6K1 w - - 0 1',
    bestFrom: 'd5',
    bestTo: 'h5',
    explain: 'Rh5# — Classic knight-and-rook trap along the h-file.',
  },
  {
    id: 'daily_19',
    title: 'Corner Knight',
    theme: 'Arabian Motif',
    difficulty: 'Sharp',
    fen: '7k/4R3/5N2/8/8/8/6PP/6K1 w - - 0 1',
    bestFrom: 'e7',
    bestTo: 'h7',
    explain: 'Rh7# — Rook slides in protected by the knight on f6.',
  },
  {
    id: 'daily_20',
    title: 'Back-Rank Capture',
    theme: 'Back-Rank Mate',
    difficulty: 'Club',
    fen: 'r4k2/4pppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
    bestFrom: 'a1',
    bestTo: 'a8',
    explain: 'Rxa8# — Captures the corner rook for an unstoppable checkmate.',
  },
  {
    id: 'daily_21',
    title: 'Bishop & Queen',
    theme: 'Queen & Bishop',
    difficulty: 'Sharp',
    fen: '6k1/5ppp/8/8/2B5/8/5PPP/3Q2K1 w - - 0 1',
    bestFrom: 'd1',
    bestTo: 'd8',
    explain: 'Qd8# — Queen hits the back rank while the bishop watches f7.',
  },
];

export function getTodayDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayDateKey(date: Date = new Date()): string {
  const prev = new Date(date.getTime());
  prev.setDate(prev.getDate() - 1);
  return getTodayDateKey(prev);
}

export function getDailyPuzzle(date: Date = new Date()): {
  dateKey: string;
  dayLabel: string;
  puzzle: DailyPuzzleItem;
} {
  const dateKey = getTodayDateKey(date);
  const [y, m, d] = dateKey.split('-').map(Number);
  const serial = Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
  const idx = ((serial % DAILY_PUZZLE_BANK.length) + DAILY_PUZZLE_BANK.length) % DAILY_PUZZLE_BANK.length;
  const dayLabel = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  return {
    dateKey,
    dayLabel,
    puzzle: DAILY_PUZZLE_BANK[idx],
  };
}
