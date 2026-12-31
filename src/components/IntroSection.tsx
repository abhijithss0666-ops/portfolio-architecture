import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function IntroSection() {
  const { intro } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="relative scroll-mt-16 border-t border-[#F5F5F3]/10 bg-[#090909] py-20 sm:py-28 lg:py-36"
    >
      <div className="safe-x mx-auto max-w-7xl md:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial display title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E11D2E]">
              {intro.eyebrow}
            </p>
            <h2 className="mt-3 font-display display-section font-bold uppercase text-[#F5F5F3]">
              {intro.heading}
            </h2>
            <div className="mt-5 h-[2px] w-16 bg-[#E11D2E]" />
          </motion.div>

          {/* Right philosophy statement */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-end lg:col-span-7"
          >
            <p className="display-lead font-normal text-[#F5F5F3]">{intro.statement}</p>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#A8A8A2] sm:text-base">
              {intro.secondary}
            </p>
          </motion.div>
        </div>

        {/* Metadata pillars strip */}
        <div className="mt-14 grid grid-cols-2 border-t border-[#F5F5F3]/12 sm:mt-20 lg:grid-cols-4">
          {intro.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="border-b border-[#F5F5F3]/10 py-6 pr-4 odd:border-r odd:border-[#F5F5F3]/10 sm:py-7 lg:border-b-0 lg:border-r lg:border-[#F5F5F3]/10 lg:px-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#E11D2E]">
                {pillar.index}
              </span>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8A8A2]">
                {pillar.label}
              </p>
              <p className="mt-1.5 font-display text-2xl font-semibold uppercase leading-tight tracking-tight text-[#F5F5F3] sm:text-[1.7rem]">
                {pillar.value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
