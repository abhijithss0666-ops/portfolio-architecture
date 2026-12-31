import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function ContactFooter() {
  const { owner, contact } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(owner.email);
      setCopied(true);
    } catch {
      // Fallback for older/non-HTTPS contexts
      const textarea = document.createElement('textarea');
      textarea.value = owner.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <footer
      id="contact"
      className="safe-bottom relative scroll-mt-16 border-t border-[#F5F5F3]/12 bg-[#050505] pt-20 sm:pt-28"
    >
      <div className="safe-x mx-auto max-w-7xl md:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left headline & email copy control */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E11D2E]">
              {contact.eyebrow}
            </p>
            <h2 className="mt-3 font-display display-section font-bold uppercase text-[#F5F5F3]">
              {contact.heading}
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#A8A8A2] sm:text-base">
              {contact.description}
            </p>

            {/* Large touch-friendly copy-to-clipboard button */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[56px] w-full items-center justify-between gap-4 border border-[#F5F5F3]/25 bg-[#090909] px-5 text-left transition-colors hover:border-[#E11D2E] sm:w-auto sm:min-w-[330px]"
              >
                <span className="truncate font-mono text-xs text-[#F5F5F3] sm:text-sm">
                  {owner.email}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E11D2E]">
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy
                    </>
                  )}
                </span>
              </button>

              <a
                href={`mailto:${owner.email}`}
                className="inline-flex min-h-[56px] items-center justify-center gap-2 bg-[#E11D2E] px-6 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#F5F5F3] transition-colors hover:bg-[#F42A3B]"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </a>
            </div>
          </div>

          {/* Right availability / location card */}
          <div className="flex flex-col justify-between border border-[#F5F5F3]/14 bg-[#090909] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E11D2E]">
                  <span className="h-2 w-2 rounded-full bg-[#E11D2E]" />
                  {contact.statusLabel}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6A]">
                  {owner.timezone}
                </span>
              </div>

              <p className="mt-5 font-display text-3xl font-bold uppercase tracking-tight text-[#F5F5F3]">
                {owner.availability}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#A8A8A2]">
                {owner.availabilityDetail}
              </p>

              <div className="mt-6 flex items-center gap-2 border-t border-[#F5F5F3]/10 pt-5 font-mono text-xs text-[#F5F5F3]/90">
                <MapPin className="h-4 w-4 shrink-0 text-[#E11D2E]" />
                <span>{owner.location}</span>
              </div>
              <p className="mt-1.5 font-mono text-[11px] text-[#6E6E6A]">
                {contact.responseWindow}
              </p>
            </div>

            <div className="mt-8 border-t border-[#F5F5F3]/10 pt-4">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E6E6A]">
                Profiles (update links in portfolio.ts)
              </p>
              <div className="flex flex-wrap gap-2">
                {contact.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#F5F5F3]/15 px-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F3]/85 transition-colors hover:border-[#E11D2E] hover:text-[#F5F5F3]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#E11D2E]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Minimal copyright bottom bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#F5F5F3]/10 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E6E6A] sm:flex-row sm:items-center sm:text-[11px]">
          <p>
            © {owner.year} {owner.name} — {owner.role}
          </p>
          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center text-[#A8A8A2] transition-colors hover:text-[#E11D2E]"
          >
            Back To Top ↑
          </a>
        </div>
      </div>

      {/* Copy-to-clipboard toast notification */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 border border-[#E11D2E] bg-[#090909]/95 px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F5F3] shadow-2xl backdrop-blur-md"
          >
            <Check className="h-4 w-4 text-[#E11D2E]" />
            <span>Email copied to clipboard</span>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
