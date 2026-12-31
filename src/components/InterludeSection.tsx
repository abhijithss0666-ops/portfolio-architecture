import { type PointerEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface InterludeSectionProps {
  isMobile: boolean;
  prefersReducedMotion: boolean;
}

interface Ripple {
  x: number;
  y: number;
  born: number;
}

export function InterludeSection({ isMobile, prefersReducedMotion }: InterludeSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const ripplesRef = useRef<Ripple[]>([]);
  const scrollPhaseRef = useRef(0);

  const [showLogs, setShowLogs] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      scrollPhaseRef.current = v * Math.PI * 3.5;
    });
    return () => unsub();
  }, [scrollYProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let inView = false;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(260, Math.round(rect.width));
      height = Math.max(220, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      const spacing = isMobile ? 22 : 24;
      const cols = Math.floor(width / spacing);
      const rows = Math.floor(height / spacing);
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const x = offsetX + c * spacing;
          const y = offsetY + r * spacing;
          const wave = Math.sin(c * 0.42 + r * 0.35);
          const crimson = wave > 0.72;
          ctx.fillStyle = crimson ? 'rgba(225, 29, 46, 0.72)' : 'rgba(245, 245, 243, 0.28)';
          ctx.beginPath();
          ctx.arc(x, y, crimson ? 3.2 : 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const render = (now: number) => {
      if (!inView && !prefersReducedMotion) return;

      time = now * 0.0014;
      ctx.clearRect(0, 0, width, height);

      const spacing = isMobile ? 22 : 24;
      const cols = Math.floor(width / spacing);
      const rows = Math.floor(height / spacing);
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      const pointer = pointerRef.current;
      const ripples = ripplesRef.current;

      // Drop old ripples
      while (ripples.length > 0 && now - ripples[0].born > 1400) {
        ripples.shift();
      }

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const x = offsetX + c * spacing;
          const y = offsetY + r * spacing;

          const baseWave =
            Math.sin(c * 0.38 - time * 1.4 + scrollPhaseRef.current) * 0.5 +
            Math.cos(r * 0.48 + time * 0.9) * 0.5;

          let boost = 0;

          if (pointer.active && !isMobile) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 150) {
              boost = Math.max(boost, (1 - dist / 150) * 1.15);
            }
          }

          // Mobile auto-pulse gentle traveling ring
          if (isMobile) {
            const cx = width * 0.5 + Math.cos(time * 0.6) * width * 0.18;
            const cy = height * 0.5 + Math.sin(time * 0.5) * height * 0.12;
            const dAuto = Math.hypot(x - cx, y - cy);
            const ring = Math.abs(dAuto - ((time * 90) % 180));
            if (ring < 28) {
              boost = Math.max(boost, (1 - ring / 28) * 0.65);
            }
          }

          // Touch / click ripples
          for (let k = 0; k < ripples.length; k += 1) {
            const rip = ripples[k];
            const age = (now - rip.born) / 1400;
            const radius = age * Math.max(width, height) * 0.72;
            const dist = Math.hypot(x - rip.x, y - rip.y);
            const diff = Math.abs(dist - radius);
            if (diff < 34) {
              boost = Math.max(boost, (1 - diff / 34) * (1 - age) * 1.3);
            }
          }

          const energy = Math.max(0, Math.min(1, (baseWave + 1) * 0.32 + boost * 0.72));
          const dotRadius = 1.5 + energy * 4.1;
          const isCrimson = boost > 0.38 || energy > 0.72;

          ctx.fillStyle = isCrimson
            ? `rgba(225, 29, 46, ${(0.3 + energy * 0.68).toFixed(3)})`
            : `rgba(245, 245, 243, ${(0.12 + energy * 0.52).toFixed(3)})`;

          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    resize();
    if (prefersReducedMotion) {
      drawStatic();
      const onResize = () => {
        resize();
        drawStatic();
      };
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(render);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const onResize = () => {
      resize();
      if (!inView) drawStatic();
    };
    window.addEventListener('resize', onResize);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafId);
    };
  }, [isMobile, prefersReducedMotion]);

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    ripplesRef.current.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      born: performance.now(),
    });
  };

  const { interlude } = PORTFOLIO_DATA;

  return (
    <section
      id="lab"
      ref={sectionRef}
      className="relative scroll-mt-16 border-t border-[#F5F5F3]/10 bg-[#090909] py-20 sm:py-28 lg:py-32"
    >
      <div className="safe-x mx-auto max-w-7xl md:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E11D2E]">
              {interlude.eyebrow}
            </p>
            <h2 className="mt-3 font-display display-section font-bold uppercase text-[#F5F5F3]">
              {interlude.heading}
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#A8A8A2] sm:text-sm">
            {interlude.subline}
          </p>
        </div>

        {/* Interactive dot-matrix block */}
        <div className="relative mt-10 overflow-hidden border border-[#F5F5F3]/15 bg-[#050505]">
          <canvas
            ref={canvasRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onPointerDown={handlePointerDown}
            aria-label="Interactive signal dot-matrix field. Click or tap to send a ripple."
            className="block h-[260px] w-full cursor-crosshair touch-manipulation sm:h-[340px] lg:h-[400px]"
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#F5F5F3]/10 bg-[#050505]/75 px-4 py-2.5 backdrop-blur-sm">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A8A8A2]">
              {isMobile ? 'Tap field for ripple' : 'Hover for signal glow · Click for ripple'}
            </span>
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E11D2E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
              Live 2D Matrix
            </span>
          </div>
        </div>

        {/* Toggleable Build Log / Notes Strip */}
        <div className="mt-6 border border-[#F5F5F3]/12 bg-[#050505]">
          <button
            type="button"
            onClick={() => setShowLogs((prev) => !prev)}
            aria-expanded={showLogs}
            aria-controls="build-log-panel"
            className="flex min-h-[52px] w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-[#F5F5F3]/[0.03] sm:px-5"
          >
            <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5F5F3]">
              <Terminal className="h-4 w-4 text-[#E11D2E]" />
              <span>Build Log / Engineering Notes ({interlude.buildLogs.length})</span>
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E11D2E]">
              {showLogs ? 'Hide −' : 'Expand +'}
            </span>
          </button>

          <AnimatePresence initial={false}>
            {showLogs && (
              <motion.div
                id="build-log-panel"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden border-t border-[#F5F5F3]/10"
              >
                <ul className="divide-y divide-[#F5F5F3]/10">
                  {interlude.buildLogs.map((entry) => (
                    <li
                      key={entry.id}
                      className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:gap-5 sm:px-5"
                    >
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="font-mono text-[11px] text-[#6E6E6A]">{entry.date}</span>
                        <span className="border border-[#E11D2E]/45 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#E11D2E]">
                          {entry.tag}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[#F5F5F3]/85 sm:text-sm">
                        {entry.message}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
