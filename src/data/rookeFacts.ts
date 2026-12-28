export type RookeKind = 'Joke' | 'Boost' | 'Tip' | 'Fact';
export type RookeFilter = 'All' | RookeKind;

export interface RookeLine {
  kind: RookeKind;
  text: string;
}

export type RookeTopicId =
  | 'pieces'
  | 'tactics'
  | 'openings'
  | 'endgames'
  | 'tips'
  | 'rules'
  | 'mindset'
  | 'jokes'
  | 'facts';

export interface RookeGuideEntry {
  title: string;
  tag?: string;
  body: string;
}

export interface RookeTopic {
  id: RookeTopicId;
  label: string;
  shortLabel: string;
  accent: string;
  tint: string;
  border: string;
  intro: string;
  entries: RookeGuideEntry[];
}

export const ROOKE_LINES: RookeLine[] = [
  // JOKES
  {
    kind: 'Joke',
    text: 'Why do chess players make terrible chefs? They are always afraid of a fork.',
  },
  {
    kind: 'Joke',
    text: 'I asked my knight to walk straight to the store. He said, “Sorry, I only make L-turns.”',
  },
  {
    kind: 'Joke',
    text: 'Two chess players sat in silence for 40 minutes. One coughed. The other said, “Touch move.”',
  },
  {
    kind: 'Joke',
    text: 'Why did the pawn cross the board? To promote and finally stop moving one square at a time.',
  },
  {
    kind: 'Joke',
    text: 'My favorite opening is the Coffee Gambit — I sacrifice my first move just to wake up.',
  },
  {
    kind: 'Joke',
    text: 'How do you keep a chess player busy for an hour? Give them a bishop and ask for the opposite color.',
  },
  {
    kind: 'Joke',
    text: 'I launched a great attack yesterday — right up until I realized my king was the one getting chased.',
  },
  {
    kind: 'Joke',
    text: 'Why did the rook go to therapy? It felt stuck inside a closed file.',
  },
  {
    kind: 'Joke',
    text: 'My queen and I never argue. She can move anywhere she wants, and I only take one step.',
  },
  {
    kind: 'Joke',
    text: 'Checkmate is just chess politely saying, “Time to wrap this up before dinner.”',
  },

  // CONFIDENCE BOOSTS
  {
    kind: 'Boost',
    text: 'Every grandmaster once blundered a queen early. Keep playing — every game trains your eyes.',
  },
  {
    kind: 'Boost',
    text: 'You do not need to see ten moves ahead. Just play one solid, honest move at a time.',
  },
  {
    kind: 'Boost',
    text: 'Lost a tough match? You just discovered the exact pattern that will make your next game stronger.',
  },
  {
    kind: 'Boost',
    text: 'Calm players beat flashy players. Breathe, scan the board, and trust your calculation.',
  },
  {
    kind: 'Boost',
    text: 'Your brain learns patterns faster than you think. Today’s hard tactic becomes tomorrow’s easy win.',
  },
  {
    kind: 'Boost',
    text: 'One focused game a day beats ten rushed games once a month. Showing up is your biggest edge.',
  },
  {
    kind: 'Boost',
    text: 'No hints, 5 lives — and you are still climbing. That is how real chess players are built.',
  },
  {
    kind: 'Boost',
    text: 'You played that closer than you think. Check one turning point and come back sharper.',
  },

  // QUICK TIPS
  {
    kind: 'Tip',
    text: 'Right after your opponent moves, ask one question: “What is hanging or threatened?”',
  },
  {
    kind: 'Tip',
    text: 'Always scan checks, captures, and threats before settling on a quiet move.',
  },
  {
    kind: 'Tip',
    text: 'Castle early when the center opens up. Safe king first, big attack second.',
  },
  {
    kind: 'Tip',
    text: 'In the endgame, bring your king straight to the middle — it becomes a strong fighting piece.',
  },
  {
    kind: 'Tip',
    text: 'Put rooks on open files with no pawns in the way. Active rooks win games on their own.',
  },
  {
    kind: 'Tip',
    text: 'When you spot a great move, pause three seconds and check if there is an even better one.',
  },
  {
    kind: 'Tip',
    text: 'Bring knights and bishops toward the center early instead of pushing random edge pawns.',
  },
  {
    kind: 'Tip',
    text: 'Before moving your queen, check whether smaller pieces can chase her around.',
  },

  // FACTS & HISTORY
  {
    kind: 'Fact',
    text: 'After just 3 moves each, there are over 121 million possible chess positions.',
  },
  {
    kind: 'Fact',
    text: '“Checkmate” comes from Persian “Shah Mat,” meaning “the king is helpless.”',
  },
  {
    kind: 'Fact',
    text: 'The longest recorded tournament game lasted 269 moves — and still ended in a draw.',
  },
  {
    kind: 'Fact',
    text: 'In 1970, astronauts in orbit played a real chess game against mission control on Earth.',
  },
  {
    kind: 'Fact',
    text: 'The classic Staunton pieces used in tournaments today were first introduced in 1849.',
  },
  {
    kind: 'Fact',
    text: 'The folding chessboard was invented in 1125 so players could store it like a book.',
  },
  {
    kind: 'Fact',
    text: 'Mechanical chess clocks started at London 1883 to keep players from stalling all afternoon.',
  },
  {
    kind: 'Fact',
    text: '“Gambit” comes from an old Italian wrestling phrase meaning “to trip the heel.”',
  },
];

export const ROOKE_TOPICS: RookeTopic[] = [
  {
    id: 'pieces',
    label: 'Piece Moves',
    shortLabel: 'Piece Moves',
    accent: 'text-[#1d476e]',
    tint: 'bg-[#eef4f9]',
    border: 'border-[#bdd2e4]',
    intro: 'How every piece moves, captures, and works best on the board.',
    entries: [
      {
        title: 'Pawn',
        tag: '1 pt',
        body: 'Moves straight forward 1 square (or 2 on its very first move). Captures 1 square diagonally forward. Reaching the far rank promotes it to a queen, rook, bishop, or knight.',
      },
      {
        title: 'Knight',
        tag: '3 pts',
        body: 'Moves in an L-shape: 2 squares in one direction, then 1 square sideways. The only piece that can jump over other pieces. Strongest in the middle of the board.',
      },
      {
        title: 'Bishop',
        tag: '3 pts',
        body: 'Slides any distance diagonally and stays on its starting square color for the whole game. Strongest on long, open diagonals with few pawns blocking it.',
      },
      {
        title: 'Rook',
        tag: '5 pts',
        body: 'Slides any distance straight along a row or column. Place rooks on open files where no pawns stand in the way, or double them on the 7th rank.',
      },
      {
        title: 'Queen',
        tag: '9 pts',
        body: 'Combines the rook and bishop, sliding any distance straight or diagonally. Keep her protected early so smaller pieces cannot win tempo by chasing her.',
      },
      {
        title: 'King',
        tag: 'Game',
        body: 'Steps 1 square in any direction and cannot move into check. Castle early to keep the king safe, then march it toward the center during the endgame.',
      },
      {
        title: 'Special Move: Castling',
        tag: 'Rule',
        body: 'Moves the king 2 squares toward a rook and hops the rook right beside it. Legal only if neither piece has moved, squares between are empty, and the king is not in or passing through check.',
      },
      {
        title: 'Special Move: En Passant',
        tag: 'Rule',
        body: 'If an enemy pawn dashes 2 squares forward and lands right beside your pawn, you may capture it diagonally as if it moved only 1 square — only on the very next turn.',
      },
    ],
  },
  {
    id: 'tactics',
    label: 'Tactics',
    shortLabel: 'Tactics',
    accent: 'text-[#8c2f39]',
    tint: 'bg-[#faf0f0]',
    border: 'border-[#e2c2c5]',
    intro: 'Short tactical shots that win material or force checkmate.',
    entries: [
      {
        title: 'Fork (Double Attack)',
        tag: 'Win material',
        body: 'One piece attacks two or more targets at once. Knights and queens are the best forkers — especially when attacking the king and rook or queen together.',
      },
      {
        title: 'Pin',
        tag: 'Trap',
        body: 'A piece cannot safely move because a more valuable piece sits right behind it along the same line. Attack pinned pieces again with a pawn or minor piece to win them.',
      },
      {
        title: 'Skewer',
        tag: 'Reverse pin',
        body: 'A strong piece is attacked in front and forced to step away, exposing a valuable piece behind it. Bishops, rooks, and queens create devastating skewers.',
      },
      {
        title: 'Discovered Attack',
        tag: 'Surprise',
        body: 'Moving one piece opens a line for another piece sitting behind it. When the revealed piece gives check, it is called a discovered check and wins big.',
      },
      {
        title: 'Back-Rank Mate',
        tag: 'Mate',
        body: 'When a castled king is trapped behind its own wall of three pawns, a rook or queen sliding to the back row delivers checkmate in one move.',
      },
      {
        title: 'Smothered Mate',
        tag: 'Mate',
        body: 'A knight delivers checkmate while the enemy king is boxed in on every side by its own pieces and cannot escape or capture the knight.',
      },
      {
        title: 'Deflection',
        tag: 'Setup',
        body: 'Forcing a defender away from a crucial square or piece so you can deliver checkmate or win the undefended target.',
      },
      {
        title: 'Double Check',
        tag: 'Forcing',
        body: 'Two pieces give check on the same move. The enemy king must move — blocking or capturing only stops one of the two checks.',
      },
    ],
  },
  {
    id: 'openings',
    label: 'Openings',
    shortLabel: 'Openings',
    accent: 'text-[#1b4d3e]',
    tint: 'bg-[#eff6f2]',
    border: 'border-[#bcd6ca]',
    intro: 'Simple opening ideas you can play right away without memorizing long lines.',
    entries: [
      {
        title: 'The 3 Golden Rules',
        tag: 'Always',
        body: '1. Fight for the center with a pawn (1.e4 or 1.d4). 2. Bring knights and bishops out early. 3. Castle quickly so your king stays safe.',
      },
      {
        title: 'Italian Game',
        tag: '1.e4 e5',
        body: 'White plays Nf3 and Bc4, pointing the bishop directly at f7 — Black’s weakest early square. Easy to learn and full of active piece play.',
      },
      {
        title: 'London System',
        tag: '1.d4',
        body: 'White develops Bf4, e3, Nf3, and Bd3 into a solid pyramid. Safe against almost anything Black plays, making it ideal for calm positional games.',
      },
      {
        title: 'Scotch Game',
        tag: '1.e4 e5',
        body: 'White strikes the center early with 3.d4 to open lines quickly. Great if you like active knights, bishops, and fast tactical battles.',
      },
      {
        title: 'Sicilian Defense',
        tag: '1.e4 c5',
        body: 'Black fights for the d4 square from the side instead of mirroring e5. Creates unbalanced, sharp games where both sides have winning chances.',
      },
      {
        title: 'Caro-Kann Defense',
        tag: '1.e4 c6',
        body: 'Prepares ...d5 while keeping the light-squared bishop free to develop. Solid, reliable, and hard for White to attack early.',
      },
      {
        title: 'Common Mistakes to Skip',
        tag: 'Watch out',
        body: 'Do not push lots of edge pawns early, do not bring the queen out on move 2 for cheap threats, and do not move the same piece twice without a clear reason.',
      },
    ],
  },
  {
    id: 'endgames',
    label: 'Endgames',
    shortLabel: 'Endgames',
    accent: 'text-[#8a5b14]',
    tint: 'bg-[#fcf6ea]',
    border: 'border-[#e8d5b0]',
    intro: 'How to convert winning positions cleanly once queens and pieces come off.',
    entries: [
      {
        title: 'Activate Your King',
        tag: 'Priority',
        body: 'Once queens are traded, your king stops hiding and marches straight toward the center. An active king attacks pawns and supports your own.',
      },
      {
        title: 'Push Passed Pawns',
        tag: 'Win',
        body: 'A pawn with no enemy pawn blocking or attacking its path is a passed pawn. Push it forward carefully — it forces your opponent to tie pieces down.',
      },
      {
        title: 'Rook Behind Passed Pawn',
        tag: 'Rook',
        body: 'Put your rook behind a passed pawn — both yours and your opponent’s. From behind, the rook keeps gaining space as the pawn moves.',
      },
      {
        title: 'Opposition',
        tag: 'King play',
        body: 'When two kings face each other with one square between them, the player who is NOT forced to move first holds the opposition and wins key space.',
      },
      {
        title: 'Trade When Ahead',
        tag: 'Simplify',
        body: 'When you are up a rook or queen, trade equal pieces (not pawns if you can avoid it). Fewer pieces on the board means less counterplay for your opponent.',
      },
      {
        title: 'King + Queen Mate',
        tag: 'Finish',
        body: 'Keep your queen a knight’s jump away from the enemy king to shrink its box slowly. Bring your own king in close — then deliver checkmate safely.',
      },
      {
        title: 'Never Forget Stalemate',
        tag: 'Alert',
        body: 'Before cutting off the enemy king’s last square when up big material, make sure the move is a real check — otherwise it is an instant draw.',
      },
    ],
  },
  {
    id: 'tips',
    label: 'Tips',
    shortLabel: 'Tips',
    accent: 'text-[#1d476e]',
    tint: 'bg-[#eef4f9]',
    border: 'border-[#bdd2e4]',
    intro: 'Practical habits that raise your level right away without extra study.',
    entries: [
      {
        title: '3-Second Blunder Check',
        tag: 'Every move',
        body: 'Before locking in a move, check: What did my opponent threaten? Is the square I move to defended? Will I leave another piece hanging?',
      },
      {
        title: 'Checks, Captures, Threats',
        tag: 'Scan',
        body: 'Always inspect forcing moves first for both sides. A single overlooked check or capture decides far more games than deep quiet strategy.',
      },
      {
        title: 'Spot the Worst Piece',
        tag: 'Strategy',
        body: 'When no tactic exists, find your least active piece and move it to a better square — an open file, strong diagonal, or outpost.',
      },
      {
        title: 'Beating Bots Cleanly',
        tag: 'Vs Bots',
        body: 'Bots rarely fall for hope-chess traps. Play solid developing moves, keep your king castled, trade queens if ahead, and slow down on tactical turns.',
      },
      {
        title: 'Clock Discipline',
        tag: 'Time',
        body: 'Play natural opening moves smoothly, save your main thinking time for sharp middlegame moments, and never burn two minutes on a tiny edge.',
      },
      {
        title: 'Short Daily Habit',
        tag: 'Routine',
        body: 'Solve the Daily Puzzle carefully with zero guessing, clear one Ladder stage, and play one focused match. Steady daily reps beat cramming.',
      },
    ],
  },
  {
    id: 'rules',
    label: 'Rules & Scoring',
    shortLabel: 'Rules',
    accent: 'text-[#5c6f7e]',
    tint: 'bg-[#f1f3f5]',
    border: 'border-[#cbd3da]',
    intro: 'Clear explanations of draws, checkmate, piece points, and Elo rating.',
    entries: [
      {
        title: 'Standard Piece Values',
        tag: 'Points',
        body: 'Pawn = 1, Knight = 3, Bishop = 3, Rook = 5, Queen = 9. Values are a quick guide — piece activity and king safety can outweigh raw points.',
      },
      {
        title: 'Check vs Checkmate',
        tag: 'Ending',
        body: 'Check means the king is attacked and must escape, block, or capture the attacker. Checkmate means none of those three options exist — the game ends immediately.',
      },
      {
        title: 'Stalemate',
        tag: 'Draw',
        body: 'If the player to move is NOT in check and has zero legal moves, the game ends in a draw — even if one player has a huge material lead.',
      },
      {
        title: 'Threefold Repetition',
        tag: 'Draw',
        body: 'If the exact same board position occurs three times with the same player to move, the game can be claimed as a draw.',
      },
      {
        title: '50-Move Rule',
        tag: 'Draw',
        body: 'If 50 full moves pass with zero captures and zero pawn moves, either player can claim a draw.',
      },
      {
        title: 'How Elo Rating Works',
        tag: 'Rating',
        body: 'Beating a higher-rated player wins more Elo points than beating a lower-rated player. Draws share points based on the rating gap.',
      },
    ],
  },
  {
    id: 'mindset',
    label: 'Mindset',
    shortLabel: 'Mindset',
    accent: 'text-[#1b4d3e]',
    tint: 'bg-[#eff6f2]',
    border: 'border-[#bcd6ca]',
    intro: 'Stay calm, confident, and focused whether you win or lose.',
    entries: [
      {
        title: 'Shake Off One Bad Move',
        tag: 'Focus',
        body: 'Blunders happen to everyone. Do not rush your next three moves in frustration — pause, reset, and make your opponent prove they can finish.',
      },
      {
        title: 'Take One Lesson Per Loss',
        tag: 'Growth',
        body: 'Pick just one turning point after a tough game — a missed threat or rushed move. Fixing one habit at a time makes improvement effortless.',
      },
      {
        title: 'Breathe Before Sharp Moves',
        tag: 'Calm',
        body: 'When your pulse jumps during an attack, take one slow breath and double-check your calculation. Calm eyes spot defenses rushed eyes miss.',
      },
      {
        title: 'Progress Over Perfection',
        tag: 'Boost',
        body: 'Every puzzle solved without hints sharpens your pattern memory. Consistency keeps you improving even on days you only play one game.',
      },
    ],
  },
  {
    id: 'jokes',
    label: 'Jokes',
    shortLabel: 'Jokes',
    accent: 'text-[#8a5b14]',
    tint: 'bg-[#fcf6ea]',
    border: 'border-[#e8d5b0]',
    intro: 'Clean chess laughs to keep matches fun between rounds.',
    entries: ROOKE_LINES.filter((l) => l.kind === 'Joke').map((l, i) => ({
      title: `Joke ${i + 1}`,
      body: l.text,
    })),
  },
  {
    id: 'facts',
    label: 'Facts',
    shortLabel: 'Facts',
    accent: 'text-[#73262e]',
    tint: 'bg-[#faf0f0]',
    border: 'border-[#e2c2c5]',
    intro: 'Real chess history and surprising numbers from across the centuries.',
    entries: ROOKE_LINES.filter((l) => l.kind === 'Fact').map((l, i) => ({
      title: `Fact ${i + 1}`,
      body: l.text,
    })),
  },
];

export function pickRookeLine(filter: RookeFilter = 'All', excludeText?: string): RookeLine {
  const pool = filter === 'All' ? ROOKE_LINES : ROOKE_LINES.filter((l) => l.kind === filter);
  const filtered = pool.length > 1 && excludeText ? pool.filter((l) => l.text !== excludeText) : pool;
  return filtered[Math.floor(Math.random() * filtered.length)] || ROOKE_LINES[0];
}
