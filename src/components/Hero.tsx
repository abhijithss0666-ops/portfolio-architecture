import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface HeroProps {
  isMobile: boolean;
  prefersReducedMotion: boolean;
  introComplete: boolean;
}

interface Particle {
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  isAccent: boolean;
  threshold: number;
}

function drawArchitectBust(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.clearRect(0, 0, w, h);

  // Pitch black background reference
  ctx.fillStyle = '#050505';
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const headY = h * 0.34;
  const headRx = w * 0.145;
  const headRy = h * 0.175;

  // Dramatic studio rim lighting behind silhouette
  const rim = ctx.createRadialGradient(cx, headY * 1.15, w * 0.05, cx, headY * 1.15, w * 0.44);
  rim.addColorStop(0, 'rgba(245, 245, 243, 0.22)');
  rim.addColorStop(0.5, 'rgba(245, 245, 243, 0.06)');
  rim.addColorStop(1, 'rgba(5, 5, 5, 0)');
  ctx.fillStyle = rim;
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural grid halo
  ctx.strokeStyle = 'rgba(245, 245, 243, 0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, headY * 1.08, w * 0.31, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(225, 29, 46, 0.55)';
  ctx.beginPath();
  ctx.arc(cx, headY * 1.08, w * 0.34, -Math.PI * 0.28, Math.PI * 0.18);
  ctx.stroke();

  // Shoulders & structured coat silhouette
  const shoulderGrad = ctx.createLinearGradient(cx - w * 0.34, h * 0.55, cx + w * 0.34, h * 0.92);
  shoulderGrad.addColorStop(0, '#E8E8E4');
  shoulderGrad.addColorStop(0.32, '#4A4A48');
  shoulderGrad.addColorStop(0.7, '#1B1B1C');
  shoulderGrad.addColorStop(1, '#D8D8D2');

  ctx.fillStyle = shoulderGrad;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.38, h * 0.96);
  ctx.quadraticCurveTo(cx - w * 0.35, h * 0.64, cx - w * 0.11, h * 0.57);
  ctx.lineTo(cx - w * 0.075, h * 0.5);
  ctx.lineTo(cx + w * 0.075, h * 0.5);
  ctx.lineTo(cx + w * 0.11, h * 0.57);
  ctx.quadraticCurveTo(cx + w * 0.35, h * 0.64, cx + w * 0.38, h * 0.96);
  ctx.closePath();
  ctx.fill();

  // Crisp lapel / architectural collar highlights
  ctx.strokeStyle = 'rgba(245, 245, 243, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.095, h * 0.58);
  ctx.lineTo(cx, h * 0.8);
  ctx.lineTo(cx + w * 0.095, h * 0.58);
  ctx.stroke();

  // Neck shadow & side light
  const neckGrad = ctx.createLinearGradient(cx - w * 0.07, h * 0.45, cx + w * 0.07, h * 0.56);
  neckGrad.addColorStop(0, '#D4D4CE');
  neckGrad.addColorStop(0.55, '#262626');
  neckGrad.addColorStop(1, '#787874');
  ctx.fillStyle = neckGrad;
  ctx.fillRect(cx - w * 0.068, h * 0.47, w * 0.136, h * 0.11);

  // Sculptural monochrome head with high-contrast chiaroscuro lighting
  const headGrad = ctx.createLinearGradient(cx - headRx, headY - headRy, cx + headRx, headY + headRy * 0.6);
  headGrad.addColorStop(0, '#F5F5F3');
  headGrad.addColorStop(0.38, '#C8C8C2');
  headGrad.addColorStop(0.68, '#2C2C2A');
  headGrad.addColorStop(0.92, '#141414');
  headGrad.addColorStop(1, '#B8B8B2');

  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.ellipse(cx, headY, headRx, headRy, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle architectural brow/visor band (AI architect reel aesthetic)
  ctx.fillStyle = '#090909';
  ctx.fillRect(cx - headRx * 0.84, headY - headRy * 0.22, headRx * 1.68, headRy * 0.28);

  // Crisp crimson optical scanner line inside visor
  ctx.fillStyle = '#E11D2E';
  ctx.fillRect(cx - headRx * 0.58, headY - headRy * 0.1, headRx * 1.16, Math.max(2, h * 0.008));

  // Fine technical crosshairs
  ctx.strokeStyle = 'rgba(245, 245, 243, 0.32)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.3, headY);
  ctx.lineTo(cx - w * 0.22, headY);
  ctx.moveTo(cx + w * 0.22, headY);
  ctx.lineTo(cx + w * 0.3, headY);
  ctx.stroke();
}

export function Hero({ isMobile, prefersReducedMotion, introComplete }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Wordmark & subtitle parallax upward and fade cleanly
  const titleY = useTransform(scrollYProgress, [0, 0.75], [0, -110]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const subtitleY = useTransform(scrollYProgress, [0, 0.65], [0, -68]);
  const subtitleOpacity = useTransform(scrollYProgress, [0, 0.48], [1, 0]);
  const mobilePortraitOpacity = useTransform(scrollYProgress, [0, 0.78], [0.95, 0.08]);
  const mobilePortraitScale = useTransform(scrollYProgress, [0, 0.8], [1, 1.14]);
  const mobilePortraitY = useTransform(scrollYProgress, [0, 0.85], [0, 44]);

  const useParticleCanvas = !isMobile && !prefersReducedMotion;

  useEffect(() => {
    if (!useParticleCanvas) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const offscreen = document.createElement('canvas');
    const offCtx = offscreen.getContext('2d');
    if (!offCtx) return;

    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let rafId = 0;

    const buildParticles = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, Math.round(rect.width));
      height = Math.max(360, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      offscreen.width = width;
      offscreen.height = height;
      drawArchitectBust(offCtx, width, height);

      const imgData = offCtx.getImageData(0, 0, width, height).data;
      const step = width >= 1200 ? 6 : 7;
      const next: Particle[] = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const i = (y * width + x) * 4;
          const r = imgData[i];
          const g = imgData[i + 1];
          const b = imgData[i + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const isAccent = r > 150 && g < 70 && b < 80;

          if (lum > 18 || isAccent) {
            const normX = (x - width / 2) / (width / 2);
            const normY = (y - height / 2) / (height / 2);
            const angle = Math.atan2(normY, normX) + (Math.sin(x * 0.13 + y * 0.09) * 0.65);
            const speed = 75 + ((x * 37 + y * 17) % 190);
            const hash = ((x * 13 + y * 29) % 100) / 100;

            next.push({
              baseX: x,
              baseY: y,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed - 45,
              size: isAccent ? step * 0.58 : Math.max(1.4, (lum / 255) * (step * 0.62)),
              alpha: isAccent ? 0.95 : Math.min(0.95, 0.25 + (lum / 255) * 0.72),
              isAccent,
              threshold: hash * 0.38,
            });
          }
        }
      }
      particles = next;
    };

    const renderFrame = (progress: number) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle fade-in scatter curve
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const local = Math.max(0, Math.min(1, (progress - p.threshold) / (1 - p.threshold)));
        const eased = local * local * (3 - 2 * local);

        const px = p.baseX + p.vx * eased * 1.45;
        const py = p.baseY + p.vy * eased * 1.45;
        const alpha = p.alpha * (1 - eased * 0.92);

        if (alpha <= 0.03) continue;

        ctx.fillStyle = p.isAccent
          ? `rgba(225, 29, 46, ${alpha.toFixed(3)})`
          : `rgba(245, 245, 243, ${alpha.toFixed(3)})`;
        ctx.fillRect(px, py, p.size, p.size);
      }
    };

    buildParticles();
    renderFrame(progressRef.current);

    const unsubscribe = scrollYProgress.on('change', (latest) => {
      progressRef.current = latest;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => renderFrame(latest));
    });

    const onResize = () => {
      buildParticles();
      renderFrame(progressRef.current);
    };
    window.addEventListener('resize', onResize);

    return () => {
      unsubscribe();
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafId);
    };
  }, [scrollYProgress, useParticleCanvas]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-[#050505] pt-16"
    >
      {/* Subtle editorial crimson aura */}
      <div
        aria-hidden="true"
        className="crimson-aura pointer-events-none absolute inset-0 opacity-85"
      />

      {/* Top meta strip */}
      <div className="safe-x relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between pt-5 md:px-8 lg:px-10">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A8A8A2] sm:text-[11px]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
          <span>{PORTFOLIO_DATA.owner.edition}</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A8A8A2] sm:text-[11px]">
          {PORTFOLIO_DATA.owner.location}
        </span>
      </div>

      {/* Center Portrait + Wordmark Stage */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-6 sm:px-8">
        {/* Desktop particle-dissolve canvas */}
        {useParticleCanvas ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="h-[min(76dvh,640px)] w-[min(92vw,720px)] max-w-3xl"
            />
          </div>
        ) : (
          /* Mobile / reduced-motion crisp monochrome SVG dissolve */
          <motion.div
            aria-hidden="true"
            style={
              prefersReducedMotion
                ? undefined
                : {
                    opacity: mobilePortraitOpacity,
                    scale: mobilePortraitScale,
                    y: mobilePortraitY,
                  }
            }
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <svg
              viewBox="0 0 360 460"
              className="h-[min(68dvh,470px)] w-[min(86vw,360px)]"
              fill="none"
            >
              <defs>
                <radialGradient id="heroRimMobile" cx="50%" cy="38%" r="50%">
                  <stop offset="0%" stopColor="#F5F5F3" stopOpacity="0.2" />
                  <stop offset="65%" stopColor="#E11D2E" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#050505" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="headToneMobile" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F5F5F3" stopOpacity="0.88" />
                  <stop offset="48%" stopColor="#484846" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#141414" stopOpacity="0.92" />
                </linearGradient>
                <linearGradient id="coatToneMobile" x1="0" y1="0" x2="1" y2="0.8">
                  <stop offset="0%" stopColor="#C8C8C2" stopOpacity="0.58" />
                  <stop offset="45%" stopColor="#1F1F20" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#D4D4CE" stopOpacity="0.45" />
                </linearGradient>
              </defs>
              <circle cx="180" cy="182" r="148" fill="url(#heroRimMobile)" />
              <circle
                cx="180"
                cy="182"
                r="116"
                stroke="#F5F5F3"
                strokeOpacity="0.16"
                strokeWidth="1"
              />
              <path
                d="M242 96 A128 128 0 0 1 286 232"
                stroke="#E11D2E"
                strokeOpacity="0.72"
                strokeWidth="1.5"
              />
              <path
                d="M44 446 Q58 296 140 264 L152 232 L208 232 L220 264 Q302 296 316 446 Z"
                fill="url(#coatToneMobile)"
              />
              <path
                d="M142 266 L180 356 L218 266"
                stroke="#F5F5F3"
                strokeOpacity="0.42"
                strokeWidth="1.5"
              />
              <ellipse cx="180" cy="158" rx="54" ry="68" fill="url(#headToneMobile)" />
              <rect x="134" y="142" width="92" height="20" fill="#070707" />
              <rect x="148" y="150" width="64" height="3" fill="#E11D2E" />
              <line x1="68" y1="158" x2="102" y2="158" stroke="#F5F5F3" strokeOpacity="0.28" />
              <line x1="258" y1="158" x2="292" y2="158" stroke="#F5F5F3" strokeOpacity="0.28" />
            </svg>
          </motion.div>
        )}

        {/* Wordmark Lockup */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: titleY, opacity: titleOpacity }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
          animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 flex w-full max-w-7xl flex-col items-center text-center"
        >
          <p className="mb-3 border border-[#E11D2E]/55 bg-[#050505]/95 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.26em] text-[#FF3B4C] backdrop-blur-md sm:text-xs">
            {PORTFOLIO_DATA.owner.shortName} · {PORTFOLIO_DATA.owner.role}
          </p>
          <h1 className="font-display display-hero font-extrabold uppercase text-[#F5F5F3] drop-shadow-[0_12px_40px_rgba(0,0,0,0.85)]">
            PORTFOLIO
          </h1>
          <div className="mt-4 h-[2px] w-24 bg-[#E11D2E] sm:w-32" />
        </motion.div>

        {/* Subtitle & CTAs */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: subtitleY, opacity: subtitleOpacity }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={introComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 mt-6 flex max-w-xl flex-col items-center gap-6 text-center"
        >
          <p className="text-sm font-normal leading-relaxed text-[#F5F5F3]/95 [text-shadow:0_2px_14px_rgba(5,5,5,0.95),0_0_6px_rgba(5,5,5,0.9)] sm:text-base">
            {PORTFOLIO_DATA.owner.tagline}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#roadmap"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#E11D2E] px-5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#F5F5F3] transition-colors hover:bg-[#F42A3B]"
            >
              <span>Explore Roadmap</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center border border-[#F5F5F3]/25 bg-[#050505]/70 px-5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#F5F5F3] backdrop-blur-sm transition-colors hover:border-[#F5F5F3]"
            >
              Contact
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom editorial cue */}
      <div className="safe-x relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-[#F5F5F3]/10 py-4 md:px-8 lg:px-10">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A8A8A2] sm:text-[11px]">
          Scroll To Dissolve
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E11D2E] sm:text-[11px]">
          ↓ 01 / Intro
        </span>
      </div>
    </section>
  );
}
