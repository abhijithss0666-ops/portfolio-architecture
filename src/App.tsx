import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useViewportFlags } from './hooks/useMediaQuery';
import { GrainOverlay } from './components/GrainOverlay';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IntroSection } from './components/IntroSection';
import { StackMarquee } from './components/StackMarquee';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { InterludeSection } from './components/InterludeSection';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  const { isMobile, prefersReducedMotion } = useViewportFlags();
  const [introComplete, setIntroComplete] = useState(prefersReducedMotion);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh w-full bg-[#050505] text-[#F5F5F3]">
        <GrainOverlay />

        {!introComplete && (
          <Preloader
            onComplete={handleIntroComplete}
            reducedMotion={prefersReducedMotion}
          />
        )}

        <Navbar />

        <main className="relative w-full">
          <Hero
            isMobile={isMobile}
            prefersReducedMotion={prefersReducedMotion}
            introComplete={introComplete}
          />
          <IntroSection />
          <StackMarquee />
          <CapabilitiesSection />
          <ProjectsSection />
          <InterludeSection
            isMobile={isMobile}
            prefersReducedMotion={prefersReducedMotion}
          />
        </main>

        <ContactFooter />
      </div>
    </MotionConfig>
  );
}
