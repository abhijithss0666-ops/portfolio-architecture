import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface PreloaderProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

type IntroStage = 'pulse' | 'identity' | 'lockup';

export function Preloader({ onComplete, reducedMotion }: PreloaderProps) {
  const [stage, setStage] = useState<IntroStage>('pulse');
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const t1 = window.setTimeout(() => setStage('identity'), 560);
    const t2 = window.setTimeout(() => setStage('lockup'), 1260);
    const t3 = window.setTimeout(() => {
      setVisible(false);
    }, 2050);
    const t4 = window.setTimeout(() => {
      document.body.style.overflow = previousOverflow;
      onComplete();
    }, 2500);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        window.clearTimeout(t3);
        window.clearTimeout(t4);
        setVisible(false);
        document.body.style.overflow = previousOverflow;
        onComplete();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete, reducedMotion]);

  const handleSkip = () => {
    setVisible(false);
    document.body.style.overflow = '';
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio intro animation. Tap or press Escape to skip."
          onClick={handleSkip}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex min-h-dvh cursor-pointer flex-col items-center justify-center bg-[#050505] px-6 text-[#F5F5F3] select-none"
        >
          <div className="pointer-events-none absolute inset-0 crimson-aura opacity-70" />

          <div className="relative flex min-h-[160px] w-full max-w-4xl items-center justify-center">
            <AnimatePresence mode="wait">
              {stage === 'pulse' && (
                <motion.div
                  key="pulse"
                  initial={{ scale: 0.65, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 1.5, opacity: 0, transition: { duration: 0.22 } }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center gap-3"
                >
                  <motion.div
                    animate={{ scaleY: [0.25, 1, 0.92] }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="h-14 w-2 origin-bottom bg-[#F5F5F3]"
                  />
                  <motion.div
                    animate={{ scale: [0.6, 1.3, 1], opacity: [0.5, 1, 1] }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="h-2.5 w-2.5 bg-[#E11D2E] shadow-[0_0_24px_rgba(225,29,46,0.75)]"
                  />
                </motion.div>
              )}

              {stage === 'identity' && (
                <motion.div
                  key="identity"
                  initial={{ y: 20, opacity: 0, letterSpacing: '0.28em' }}
                  animate={{ y: 0, opacity: 1, letterSpacing: '0.04em' }}
                  exit={{ y: -22, opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center text-center"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#E11D2E]">
                    {PORTFOLIO_DATA.owner.edition}
                  </span>
                  <span className="mt-2 font-display text-[clamp(2.4rem,9vw,5.4rem)] font-bold uppercase leading-none text-[#F5F5F3]">
                    {PORTFOLIO_DATA.owner.shortName}
                  </span>
                  <span className="mt-2 font-mono text-xs uppercase tracking-[0.22em] text-[#A8A8A2]">
                    {PORTFOLIO_DATA.owner.role}
                  </span>
                </motion.div>
              )}

              {stage === 'lockup' && (
                <motion.div
                  key="lockup"
                  initial={{ scale: 1.08, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0, transition: { duration: 0.24 } }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center"
                >
                  <span className="font-display display-hero font-extrabold uppercase text-[#F5F5F3]">
                    PORTFOLIO
                  </span>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-3 h-[2px] w-full max-w-xs origin-left bg-[#E11D2E]"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleSkip();
            }}
            className="safe-bottom absolute bottom-4 right-4 inline-flex min-h-[44px] min-w-[44px] items-center px-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A8A8A2] transition-colors hover:text-[#F5F5F3] focus-visible:text-[#F5F5F3]"
          >
            Skip →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
