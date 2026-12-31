import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('about');
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navigation.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`safe-top fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled || menuOpen
            ? 'border-b border-[#F5F5F3]/10 bg-[#050505]/90 backdrop-blur-md'
            : 'border-b border-transparent bg-[#050505]/55 backdrop-blur-[2px]'
        }`}
      >
        <div className="safe-x mx-auto flex h-16 max-w-7xl items-center justify-between md:px-8 lg:px-10">
          {/* Brand mark */}
          <a
            href="#top"
            className="group inline-flex min-h-[44px] items-center gap-2.5 pr-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#F5F5F3]"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 bg-[#E11D2E] transition-transform duration-300 group-hover:scale-125"
            />
            <span>{PORTFOLIO_DATA.owner.shortName}</span>
          </a>

          {/* Desktop & Tablet inline navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex lg:gap-2">
            {PORTFOLIO_DATA.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative inline-flex min-h-[44px] items-center px-3 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    isActive ? 'text-[#F5F5F3]' : 'text-[#A8A8A2] hover:text-[#F5F5F3]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-3 bottom-2 h-[1.5px] bg-[#E11D2E]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F5F3]/15 text-[#F5F5F3] transition-colors hover:border-[#E11D2E] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Thin crimson scroll-progress rail */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="h-[2px] w-full origin-left bg-[#E11D2E]"
        />
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-30 bg-[#050505]/95 backdrop-blur-md md:hidden"
          >
            <motion.nav
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="safe-bottom safe-x flex min-h-dvh flex-col justify-between pt-24 pb-8"
            >
              <ul className="divide-y divide-[#F5F5F3]/10 border-y border-[#F5F5F3]/10">
                {PORTFOLIO_DATA.navigation.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={{ x: -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.04 * idx, duration: 0.26 }}
                  >
                    <a
                      href={item.href}
                      onClick={handleNavClick}
                      className="flex min-h-[68px] items-center justify-between py-3 active:bg-[#E11D2E]/10"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-[#E11D2E]">{item.index}</span>
                        <span className="font-display text-4xl font-bold uppercase tracking-tight text-[#F5F5F3]">
                          {item.label}
                        </span>
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A8A8A2]">
                        Go →
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 space-y-2 border-t border-[#F5F5F3]/10 pt-5 font-mono text-xs">
                <p className="uppercase tracking-[0.2em] text-[#E11D2E]">
                  {PORTFOLIO_DATA.owner.role}
                </p>
                <a
                  href={`mailto:${PORTFOLIO_DATA.owner.email}`}
                  className="inline-flex min-h-[44px] items-center text-[#F5F5F3] underline decoration-[#E11D2E]/70 underline-offset-4"
                >
                  {PORTFOLIO_DATA.owner.email}
                </a>
                <p className="text-[#6E6E6A]">
                  {PORTFOLIO_DATA.owner.location} · {PORTFOLIO_DATA.owner.timezone}
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
