import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_DATA,
  type ProjectFilter,
  type ProjectItem,
  type ProjectStatus,
} from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';
import { ProjectModal } from './ProjectModal';

function getStatusClasses(status: ProjectStatus): string {
  switch (status) {
    case 'In Build':
      return 'border-[#E11D2E]/70 bg-[#E11D2E]/15 text-[#F5F5F3]';
    case 'Architecture Draft':
      return 'border-[#F5F5F3]/30 bg-[#F5F5F3]/[0.06] text-[#F5F5F3]';
    case 'Planned Q2':
      return 'border-[#F5F5F3]/20 bg-transparent text-[#A8A8A2]';
    case 'Concept':
      return 'border-[#E11D2E]/40 bg-transparent text-[#E11D2E]';
  }
}

export function ProjectsSection() {
  const { projects } = PORTFOLIO_DATA;
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleItems =
    activeFilter === 'All'
      ? projects.items
      : projects.items.filter((item) => item.category === activeFilter);

  return (
    <section
      id="roadmap"
      className="relative scroll-mt-16 border-t border-[#F5F5F3]/10 bg-[#050505] py-20 sm:py-28 lg:py-32"
    >
      <div className="safe-x mx-auto max-w-7xl md:px-8 lg:px-10">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E11D2E]">
              {projects.eyebrow}
            </p>
            <h2 className="mt-3 font-display display-section font-bold uppercase text-[#F5F5F3]">
              {projects.heading}
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#A8A8A2] sm:text-sm">
            {projects.note}
          </p>
        </div>

        {/* Horizontally scrollable pill filter bar on mobile */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="no-scrollbar -mx-4 mt-10 flex items-center gap-2 overflow-x-auto border-y border-[#F5F5F3]/10 px-4 py-3 sm:mx-0 sm:px-0"
        >
          {projects.filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`inline-flex min-h-[44px] shrink-0 items-center border px-4 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? 'border-[#E11D2E] bg-[#E11D2E] text-[#F5F5F3]'
                    : 'border-[#F5F5F3]/15 bg-[#090909] text-[#A8A8A2] hover:border-[#F5F5F3]/40 hover:text-[#F5F5F3]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Alternating 2-column editorial rows on desktop, single-column stacked cards on mobile */}
        <div className="mt-12 space-y-14 sm:mt-16 sm:space-y-20 lg:space-y-24">
          {visibleItems.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group grid grid-cols-1 items-center gap-7 border-b border-[#F5F5F3]/10 pb-12 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
              >
                {/* 16:10 Mockup Frame */}
                <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect architecture brief for ${project.title}`}
                    className="block w-full text-left transition-transform duration-300 active:scale-[0.99] lg:group-hover:scale-[1.01]"
                  >
                    <ProjectMockup variant={project.mockup} title={project.title} />
                  </button>
                </div>

                {/* Project Copy & Architecture Details */}
                <div
                  className={`flex flex-col lg:col-span-5 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#E11D2E]">
                      {project.index}
                    </span>
                    <span
                      className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] ${getStatusClasses(
                        project.status
                      )}`}
                    >
                      {project.status}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6A]">
                      {project.timeline}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display display-sub font-bold uppercase text-[#F5F5F3]">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A8A8A2]">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#F5F5F3]/80">
                    {project.summary}
                  </p>

                  <div className="mt-4 border-l-2 border-[#E11D2E] pl-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A8A8A2]">
                      Architecture Note
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A8A8A2]">
                      {project.architectureNote}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="border border-[#F5F5F3]/12 bg-[#090909] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A8A8A2]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[44px] items-center gap-2 border border-[#F5F5F3]/25 px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F5F3] transition-colors hover:border-[#E11D2E] hover:bg-[#E11D2E]"
                    >
                      <span>View Architecture Brief</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
