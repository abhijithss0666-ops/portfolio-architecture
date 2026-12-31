import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { PORTFOLIO_DATA, type StackItem } from '../data/portfolio';

function TrackBadge({ track }: { track: StackItem['track'] }) {
  const tone =
    track === 'Core'
      ? 'text-[#F5F5F3]/70 border-[#F5F5F3]/20'
      : track === 'Active'
        ? 'text-[#E11D2E] border-[#E11D2E]/45'
        : 'text-[#A8A8A2] border-[#F5F5F3]/15';

  return (
    <span
      className={`border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] ${tone}`}
    >
      {track}
    </span>
  );
}

function MarqueeRow({ items, direction }: { items: StackItem[]; direction: 'left' | 'right' }) {
  const duplicated = [...items, ...items];
  const trackClass = direction === 'left' ? 'marquee-track-left' : 'marquee-track-right';

  return (
    <div className="w-full overflow-hidden border-y border-[#F5F5F3]/10 bg-[#050505] py-4 sm:py-5">
      <div className={trackClass}>
        {duplicated.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            aria-hidden={idx >= items.length}
            className="flex shrink-0 items-center gap-4 px-5 sm:gap-5 sm:px-7"
          >
            <span className="font-display text-3xl font-bold uppercase tracking-tight text-[#F5F5F3] sm:text-4xl lg:text-5xl">
              {item.label}
            </span>
            <TrackBadge track={item.track} />
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#E11D2E]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function StackMarquee() {
  const [holding, setHolding] = useState(false);
  const [paused, setPaused] = useState(false);

  const isPaused = holding || paused;

  return (
    <section
      aria-label="Core stack and active learning tracks"
      className="relative bg-[#050505] py-12 sm:py-16"
    >
      <div className="safe-x mx-auto mb-5 flex max-w-7xl items-center justify-between md:px-8 lg:px-10">
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-8 bg-[#E11D2E]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A8A8A2] sm:text-[11px]">
            Core Stack &amp; Active Tracks
          </span>
        </div>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          className="inline-flex min-h-[44px] items-center gap-2 border border-[#F5F5F3]/15 px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5F5F3] transition-colors hover:border-[#E11D2E] sm:text-[11px]"
        >
          {paused ? <Play className="h-3.5 w-3.5 text-[#E11D2E]" /> : <Pause className="h-3.5 w-3.5" />}
          <span>{paused ? 'Resume' : 'Pause'}</span>
        </button>
      </div>

      {/* Hold/touch anywhere on strip to pause on mobile; hover pauses on desktop */}
      <div
        className={`marquee-shell space-y-0 select-none ${isPaused ? 'marquee-paused' : ''}`}
        onPointerDown={() => setHolding(true)}
        onPointerUp={() => setHolding(false)}
        onPointerCancel={() => setHolding(false)}
        onPointerLeave={() => setHolding(false)}
      >
        <MarqueeRow items={PORTFOLIO_DATA.stackRows.primary} direction="left" />
        <MarqueeRow items={PORTFOLIO_DATA.stackRows.secondary} direction="right" />
      </div>

      <p className="safe-x mx-auto mt-3 max-w-7xl font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6A] md:px-8 lg:px-10">
        Hover on desktop or touch &amp; hold on mobile to pause
      </p>
    </section>
  );
}
