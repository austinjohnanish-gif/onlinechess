import { useEffect, useState } from 'react';
import {
  BookOpen,
  Compass,
  Crown,
  Flame,
  Lightbulb,
  Pause,
  Play,
  RefreshCw,
  Scale,
  Smile,
  Sparkles,
  Swords,
  X,
} from 'lucide-react';
import {
  ROOKE_TOPICS,
  pickRookeLine,
  type RookeFilter,
  type RookeKind,
  type RookeLine,
  type RookeTopicId,
} from '../data/rookeFacts';
import { RookeMark } from './ClubSidePanel';

const AUTO_ROTATE_SECONDS = 20;

const FILTERS: { id: RookeFilter; label: string }[] = [
  { id: 'All', label: 'All' },
  { id: 'Joke', label: 'Jokes' },
  { id: 'Boost', label: 'Boosts' },
  { id: 'Tip', label: 'Tips' },
  { id: 'Fact', label: 'Facts' },
];

const KIND_ACCENT: Record<RookeKind, { text: string; bar: string; surface: string; border: string }> = {
  Joke: {
    text: 'text-[#8a5b14]',
    bar: 'bg-[#b5791e]',
    surface: 'bg-[#fcf6ea]',
    border: 'border-[#e8d5b0]',
  },
  Boost: {
    text: 'text-[#164033]',
    bar: 'bg-[#1b4d3e]',
    surface: 'bg-[#eff6f2]',
    border: 'border-[#bcd6ca]',
  },
  Tip: {
    text: 'text-[#1d476e]',
    bar: 'bg-[#235789]',
    surface: 'bg-[#eef4f9]',
    border: 'border-[#bdd2e4]',
  },
  Fact: {
    text: 'text-[#73262e]',
    bar: 'bg-[#8c2f39]',
    surface: 'bg-[#faf0f0]',
    border: 'border-[#e2c2c5]',
  },
};

function TopicIcon({ id, className }: { id: RookeTopicId; className: string }) {
  switch (id) {
    case 'pieces':
      return <Compass className={className} />;
    case 'tactics':
      return <Swords className={className} />;
    case 'openings':
      return <BookOpen className={className} />;
    case 'endgames':
      return <Crown className={className} />;
    case 'tips':
      return <Lightbulb className={className} />;
    case 'rules':
      return <Scale className={className} />;
    case 'mindset':
      return <Flame className={className} />;
    case 'jokes':
      return <Smile className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

const SHORTCUT_TOPICS: RookeTopicId[] = ['pieces', 'tactics', 'openings', 'endgames', 'tips'];

export function RookePanel() {
  const [filter, setFilter] = useState<RookeFilter>('All');
  const [line, setLine] = useState<RookeLine>(() => pickRookeLine('All'));
  const [autoPlay, setAutoPlay] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(AUTO_ROTATE_SECONDS);
  const [guideOpen, setGuideOpen] = useState(false);
  const [activeTopicId, setActiveTopicId] = useState<RookeTopicId>('pieces');

  const openGuideAt = (topicId: RookeTopicId = activeTopicId) => {
    setActiveTopicId(topicId);
    setGuideOpen(true);
  };

  const rotateLine = (nextFilter: RookeFilter = filter) => {
    setLine((prev) => pickRookeLine(nextFilter, prev.text));
    setSecondsLeft(AUTO_ROTATE_SECONDS);
  };

  const handleSelectFilter = (next: RookeFilter) => {
    setFilter(next);
    setLine((prev) => pickRookeLine(next, prev.text));
    setSecondsLeft(AUTO_ROTATE_SECONDS);
  };

  useEffect(() => {
    if (!autoPlay || guideOpen) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setLine((curr) => pickRookeLine(filter, curr.text));
          return AUTO_ROTATE_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [autoPlay, guideOpen, filter]);

  const accent = KIND_ACCENT[line.kind];
  const progress = autoPlay && !guideOpen ? secondsLeft / AUTO_ROTATE_SECONDS : 1;
  const activeTopic = ROOKE_TOPICS.find((t) => t.id === activeTopicId) || ROOKE_TOPICS[0];

  return (
    <>
      {/* Dedicated Prominent Rook-E Companion Block */}
      <section className="h-full bg-[#fdfbf7] border border-[#c8bea9] rounded-xl overflow-hidden flex flex-col justify-between shadow-xs">
        {/* Forest Green Header */}
        <div className="bg-[#1b4d3e] text-white px-5 py-3.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => openGuideAt('pieces')}
            className="flex items-center gap-3 text-left cursor-pointer group min-w-0"
          >
            <div className="rounded-2xl ring-2 ring-[#f0dfac]/40 group-hover:ring-[#f0dfac] transition shrink-0">
              <RookeMark size="lg" />
            </div>
            <div className="min-w-0">
              <h2 className="font-royal text-xl font-bold leading-tight text-white">Rook-E</h2>
              <p className="text-xs text-[#d6e6de] truncate">
                Jokes, boosts, tips &amp; chess guide
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => openGuideAt(activeTopicId)}
            className="px-3.5 py-2 rounded-lg bg-[#f5ecd9] hover:bg-white text-[#153d31] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Open Guide</span>
          </button>
        </div>

        {/* Auto-Rotating Highlight Stage */}
        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Category Filter */}
            <div
              role="group"
              aria-label="Choose what Rook-E shares"
              className="inline-flex items-center gap-0.5 p-1 bg-[#efe8da] rounded-lg border border-[#dfd6c5]"
            >
              {FILTERS.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectFilter(item.id)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#1a1e1b] shadow-xs'
                        : 'text-[#5b5850] hover:text-[#1a1e1b]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Auto-Rotate Controls */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                className="px-2.5 py-1 rounded-md bg-white hover:bg-[#efe8da] border border-[#d6cbb7] text-[11px] font-medium text-[#3d403b] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                title={autoPlay ? 'Pause automatic rotation' : 'Resume automatic rotation'}
              >
                {autoPlay ? (
                  <>
                    <Pause className="w-3 h-3 text-[#1b4d3e]" />
                    <span className="font-mono tabular-nums">{secondsLeft}s</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 text-[#b5791e]" />
                    <span>Paused</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => rotateLine(filter)}
                className="px-2.5 py-1 rounded-md bg-white hover:bg-[#efe8da] border border-[#d6cbb7] text-[11px] font-medium text-[#3d403b] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                title="Show next message"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Next</span>
              </button>
            </div>
          </div>

          {/* Clickable Quote Area */}
          <button
            type="button"
            onClick={() => openGuideAt(line.kind === 'Joke' ? 'jokes' : line.kind === 'Fact' ? 'facts' : line.kind === 'Boost' ? 'mindset' : 'tips')}
            className={`w-full text-left rounded-xl border ${accent.surface} ${accent.border} p-5 hover:brightness-[0.985] transition cursor-pointer flex-1 flex flex-col justify-between gap-3`}
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <span className={accent.text}>{line.kind}</span>
                <span className="text-[#9e9688]" aria-hidden="true">·</span>
                <span className="text-[#636058] font-normal">
                  {filter === 'All' ? 'Rotating all topics' : `${filter}s only`}
                </span>
              </div>
              <p className="text-base sm:text-[18px] font-medium text-[#1a1e1b] leading-relaxed">
                “{line.text}”
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#636058]">
                <span className="font-medium text-[#1b4d3e]">
                  Tap to browse all {ROOKE_TOPICS.length} topics
                </span>
                <span className="font-mono tabular-nums text-[11px]">
                  {autoPlay ? `Next in ${secondsLeft}s` : 'Auto off'}
                </span>
              </div>
              <div className="h-1 w-full bg-[#e3dac8] rounded-full overflow-hidden">
                <div
                  className={`h-full origin-left transition-transform duration-700 ease-linear ${accent.bar}`}
                  style={{ transform: `scaleX(${progress})` }}
                />
              </div>
            </div>
          </button>

          {/* Direct Topic Buttons (Zero Search Bar) */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-[#636058] font-medium mr-1 shrink-0">Topics:</span>
            {SHORTCUT_TOPICS.map((id) => {
              const t = ROOKE_TOPICS.find((x) => x.id === id)!;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => openGuideAt(id)}
                  className="px-2.5 py-1 rounded-md bg-white hover:bg-[#e8f2ed] hover:border-[#1b4d3e] border border-[#d6cbb7] text-[#2d302d] font-medium transition cursor-pointer whitespace-nowrap"
                >
                  {t.shortLabel}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => openGuideAt('rules')}
              className="px-2.5 py-1 rounded-md bg-[#efe8da] hover:bg-[#e4dac5] border border-[#d6cbb7] text-[#1a1e1b] font-semibold transition cursor-pointer whitespace-nowrap"
            >
              More
            </button>
          </div>
        </div>
      </section>

      {/* Rook-E Clean Topic Guide Modal (No Search Bar — Easy One-Tap Topics) */}
      {guideOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#1a1e1b]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setGuideOpen(false)}
        >
          <div
            className="w-full max-w-4xl h-[82vh] max-h-[680px] bg-[#fdfbf7] border border-[#d6cbb7] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#1b4d3e] text-white px-5 py-3.5 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <RookeMark size="sm" />
                <div className="min-w-0">
                  <h3 className="font-royal text-lg font-bold leading-tight">Rook-E Chess Guide</h3>
                  <p className="text-xs text-[#d6e6de] truncate">
                    Pick a topic to read clear, simple chess guides
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                aria-label="Close Rook-E Guide"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body: Sidebar Topics + Clean Reading Area */}
            <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
              {/* Topics Navigation */}
              <nav
                aria-label="Chess guide topics"
                className="md:w-52 shrink-0 bg-[#f4efe4] border-b md:border-b-0 md:border-r border-[#e2d9c8] p-2.5 flex md:flex-col gap-1 overflow-x-auto md:overflow-y-auto"
              >
                {ROOKE_TOPICS.map((topic) => {
                  const active = topic.id === activeTopic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setActiveTopicId(topic.id)}
                      className={`px-3 py-2 rounded-lg text-left text-sm font-medium flex items-center gap-2.5 transition cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#1b4d3e] text-white font-semibold'
                          : 'text-[#3d403b] hover:bg-[#e8e0cf] hover:text-[#1a1e1b]'
                      }`}
                    >
                      <TopicIcon
                        id={topic.id}
                        className={`w-4 h-4 shrink-0 ${active ? 'text-[#f0dfac]' : topic.accent}`}
                      />
                      <span>{topic.label}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Topic Reading Area */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
                <div className="pb-3 border-b border-[#e5ddcf]">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-royal text-2xl font-bold text-[#1a1e1b]">
                      {activeTopic.label}
                    </h4>
                    <span className="text-xs font-mono tabular-nums text-[#636058] shrink-0">
                      {activeTopic.entries.length} items
                    </span>
                  </div>
                  <p className="text-sm text-[#5b5850] mt-1 leading-relaxed">
                    {activeTopic.intro}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeTopic.entries.map((entry) => (
                    <article
                      key={entry.title}
                      className={`rounded-xl border ${activeTopic.border} ${activeTopic.tint} p-4 space-y-1.5`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h5 className="text-sm font-bold text-[#1a1e1b] leading-snug">
                          {entry.title}
                        </h5>
                        {entry.tag && (
                          <span className={`text-[11px] font-semibold shrink-0 ${activeTopic.accent}`}>
                            {entry.tag}
                          </span>
                        )}
                      </div>
                      <p className="text-[13px] text-[#333633] leading-relaxed">
                        {entry.body}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
