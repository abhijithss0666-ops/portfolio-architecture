import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Circle, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus to close trigger for keyboard accessibility
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#050505]/85 p-0 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ y: 36, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="safe-bottom relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto border border-[#F5F5F3]/18 bg-[#090909]"
          >
            {/* Header bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#F5F5F3]/12 bg-[#090909]/95 px-5 py-4 backdrop-blur-md sm:px-7">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#E11D2E]">{project.index}</span>
                <span className="border border-[#E11D2E]/50 bg-[#E11D2E]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5F5F3]">
                  {project.status}
                </span>
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6A] sm:inline">
                  Target: {project.timeline}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F5F3]/20 text-[#F5F5F3] transition-colors hover:border-[#E11D2E] hover:bg-[#E11D2E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-7 p-5 sm:p-7">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A8A8A2]">
                  {project.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-4xl font-bold uppercase tracking-tight text-[#F5F5F3] sm:text-5xl"
                >
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-[#A8A8A2] sm:text-base">{project.subtitle}</p>
              </div>

              <ProjectMockup variant={project.mockup} title={project.title} />

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="border-t border-[#F5F5F3]/12 pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E11D2E]">
                    Problem
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F5F5F3]/85">
                    {project.problemStatement}
                  </p>
                </div>
                <div className="border-t border-[#F5F5F3]/12 pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E11D2E]">
                    Architecture Note
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F5F5F3]/85">
                    {project.architectureNote}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#F5F5F3]/12 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A8A8A2]">
                  System Highlights
                </p>
                <ul className="mt-3 space-y-2">
                  {project.systemHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm text-[#F5F5F3]/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E11D2E]"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#F5F5F3]/12 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A8A8A2]">
                  Roadmap Milestones
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {project.milestones.map((m) => (
                    <div
                      key={m.phase}
                      className={`border p-3 ${
                        m.done
                          ? 'border-[#E11D2E]/50 bg-[#E11D2E]/[0.07]'
                          : 'border-[#F5F5F3]/12 bg-[#050505]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                        <span className={m.done ? 'text-[#E11D2E]' : 'text-[#6E6E6A]'}>
                          {m.phase}
                        </span>
                        {m.done ? (
                          <Check className="h-3.5 w-3.5 text-[#E11D2E]" />
                        ) : (
                          <Circle className="h-3 w-3 text-[#6E6E6A]" />
                        )}
                      </div>
                      <p className="mt-2 text-xs text-[#F5F5F3]/90">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F5F3]/12 pt-5">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-[#F5F5F3]/15 bg-[#050505] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A8A8A2]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#6E6E6A]">
                  {project.repoNote}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
