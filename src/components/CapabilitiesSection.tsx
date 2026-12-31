import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function CapabilitiesSection() {
  const { capabilities } = PORTFOLIO_DATA;
  const [openId, setOpenId] = useState<string | null>(capabilities.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="capabilities"
      className="relative scroll-mt-16 border-t border-[#F5F5F3]/10 bg-[#090909] py-20 sm:py-28 lg:py-32"
    >
      <div className="safe-x mx-auto max-w-7xl md:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F5F5F3]/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E11D2E]">
              {capabilities.eyebrow}
            </p>
            <h2 className="mt-3 font-display display-section font-bold uppercase text-[#F5F5F3]">
              {capabilities.heading}
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#A8A8A2] sm:text-sm">
            {capabilities.note}
          </p>
        </div>

        {/* Numbered accordion rows */}
        <div className="divide-y divide-[#F5F5F3]/12 border-b border-[#F5F5F3]/12">
          {capabilities.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `capability-panel-${item.id}`;
            const triggerId = `capability-trigger-${item.id}`;

            return (
              <div key={item.id} className="group">
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex min-h-[76px] w-full items-start justify-between gap-4 py-6 text-left transition-colors hover:bg-[#F5F5F3]/[0.02] focus-visible:bg-[#F5F5F3]/[0.03] sm:items-center sm:py-7"
                >
                  <span className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-8">
                    <span className="shrink-0 font-mono text-xs font-semibold tracking-[0.18em] text-[#E11D2E]">
                      {item.index}
                    </span>
                    <span className="block flex-1">
                      <span
                        className={`block font-display text-3xl font-bold uppercase tracking-tight transition-colors sm:text-4xl lg:text-[2.85rem] ${
                          isOpen ? 'text-[#F5F5F3]' : 'text-[#F5F5F3]/90 group-hover:text-[#F5F5F3]'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="mt-1.5 block max-w-2xl text-xs leading-relaxed text-[#A8A8A2] sm:text-sm">
                        {item.summary}
                      </span>
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-4 pt-1 sm:pt-0">
                    <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[#6E6E6A] lg:inline">
                      {item.focusLabel}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-11 w-11 items-center justify-center border transition-all duration-300 ${
                        isOpen
                          ? 'rotate-45 border-[#E11D2E] bg-[#E11D2E] text-[#F5F5F3]'
                          : 'border-[#F5F5F3]/20 text-[#F5F5F3] group-hover:border-[#E11D2E]'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-6 pb-8 pl-0 pt-1 sm:pl-14 lg:grid-cols-12 lg:gap-10">
                        <div className="lg:col-span-6">
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E11D2E]">
                            Approach
                          </p>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#F5F5F3]/85">
                            {item.details}
                          </p>
                          <div className="mt-5 flex flex-wrap gap-2">
                            {item.stack.map((tech) => (
                              <span
                                key={tech}
                                className="border border-[#F5F5F3]/15 bg-[#050505] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A8A8A2]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="border-t border-[#F5F5F3]/10 pt-4 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A8A8A2]">
                            Key Outputs
                          </p>
                          <ul className="mt-3 space-y-2.5">
                            {item.deliverables.map((del) => (
                              <li
                                key={del}
                                className="flex items-start gap-3 text-sm text-[#F5F5F3]/90"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E11D2E]"
                                />
                                <span>{del}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
