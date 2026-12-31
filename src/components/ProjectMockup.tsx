import { useId } from 'react';
import type { MockupVariant } from '../data/portfolio';

interface ProjectMockupProps {
  variant: MockupVariant;
  title: string;
}

export function ProjectMockup({ variant, title }: ProjectMockupProps) {
  const uid = useId().replace(/:/g, '');
  const gridId = `pipe-grid-${uid}`;
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#F5F5F3]/12 bg-[#070708]">
      {/* Top browser/console wireframe chrome */}
      <div className="flex h-7 items-center justify-between border-b border-[#F5F5F3]/10 bg-[#0B0B0D] px-3">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#F5F5F3]/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#F5F5F3]/15" />
        </div>
        <span className="truncate pl-3 font-mono text-[9px] uppercase tracking-[0.18em] text-[#6E6E6A]">
          SPEC // {title}
        </span>
      </div>

      {/* Variant wireframe canvas */}
      <div className="relative h-[calc(100%-1.75rem)] w-full p-3 sm:p-4">
        {variant === 'pipeline' && (
          <svg
            viewBox="0 0 480 250"
            className="h-full w-full"
            fill="none"
            aria-label={`${title} retrieval pipeline wireframe`}
          >
            {/* Subtle background grid */}
            <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" stroke="#F5F5F3" strokeOpacity="0.045" strokeWidth="1" />
            </pattern>
            <rect width="480" height="250" fill={`url(#${gridId})`} />

            {/* Connection rails */}
            <path d="M108 72 H164" stroke="#F5F5F3" strokeOpacity="0.35" strokeWidth="1.5" />
            <path d="M108 172 H164" stroke="#F5F5F3" strokeOpacity="0.35" strokeWidth="1.5" />
            <path d="M276 72 C300 72 300 122 326 122" stroke="#E11D2E" strokeWidth="1.6" />
            <path d="M276 172 C300 172 300 122 326 122" stroke="#F5F5F3" strokeOpacity="0.35" strokeWidth="1.5" />

            {/* Stage 1 nodes */}
            <rect x="18" y="42" width="90" height="60" fill="#0F0F12" stroke="#F5F5F3" strokeOpacity="0.22" />
            <rect x="28" y="54" width="38" height="4" fill="#E11D2E" />
            <rect x="28" y="68" width="66" height="4" fill="#F5F5F3" fillOpacity="0.45" />
            <rect x="28" y="79" width="52" height="4" fill="#F5F5F3" fillOpacity="0.2" />

            <rect x="18" y="142" width="90" height="60" fill="#0F0F12" stroke="#F5F5F3" strokeOpacity="0.22" />
            <rect x="28" y="154" width="44" height="4" fill="#F5F5F3" fillOpacity="0.65" />
            <rect x="28" y="168" width="60" height="4" fill="#F5F5F3" fillOpacity="0.35" />
            <rect x="28" y="179" width="48" height="4" fill="#F5F5F3" fillOpacity="0.2" />

            {/* Stage 2 nodes */}
            <rect x="164" y="42" width="112" height="60" fill="#12090B" stroke="#E11D2E" strokeOpacity="0.7" />
            <text x="176" y="66" fill="#F5F5F3" fontSize="10" fontFamily="monospace">BM25 + DENSE</text>
            <rect x="176" y="78" width="76" height="4" fill="#E11D2E" fillOpacity="0.85" />
            <rect x="176" y="88" width="52" height="3" fill="#F5F5F3" fillOpacity="0.35" />

            <rect x="164" y="142" width="112" height="60" fill="#0F0F12" stroke="#F5F5F3" strokeOpacity="0.22" />
            <text x="176" y="166" fill="#A8A8A2" fontSize="10" fontFamily="monospace">RE-RANKER</text>
            <rect x="176" y="178" width="84" height="4" fill="#F5F5F3" fillOpacity="0.38" />
            <rect x="176" y="188" width="60" height="3" fill="#F5F5F3" fillOpacity="0.18" />

            {/* Stage 3 synthesis node */}
            <rect x="326" y="76" width="136" height="92" fill="#0E0E11" stroke="#F5F5F3" strokeOpacity="0.38" />
            <rect x="340" y="92" width="52" height="5" fill="#E11D2E" />
            <rect x="340" y="108" width="106" height="4" fill="#F5F5F3" fillOpacity="0.65" />
            <rect x="340" y="120" width="96" height="4" fill="#F5F5F3" fillOpacity="0.35" />
            <rect x="340" y="132" width="78" height="4" fill="#F5F5F3" fillOpacity="0.25" />
            <rect x="340" y="148" width="32" height="8" stroke="#E11D2E" strokeOpacity="0.8" />
            <rect x="378" y="148" width="32" height="8" stroke="#F5F5F3" strokeOpacity="0.3" />
          </svg>
        )}

        {variant === 'telemetry' && (
          <svg
            viewBox="0 0 480 250"
            className="h-full w-full"
            fill="none"
            aria-label={`${title} evaluation telemetry wireframe`}
          >
            {/* Metric header boxes */}
            <rect x="8" y="10" width="144" height="58" fill="#0F0F12" stroke="#F5F5F3" strokeOpacity="0.16" />
            <rect x="20" y="22" width="48" height="4" fill="#A8A8A2" fillOpacity="0.55" />
            <text x="20" y="54" fill="#F5F5F3" fontSize="22" fontFamily="monospace" fontWeight="600">94.2%</text>

            <rect x="168" y="10" width="144" height="58" fill="#13090B" stroke="#E11D2E" strokeOpacity="0.58" />
            <rect x="180" y="22" width="52" height="4" fill="#E11D2E" />
            <text x="180" y="54" fill="#F5F5F3" fontSize="22" fontFamily="monospace" fontWeight="600">312ms</text>

            <rect x="328" y="10" width="144" height="58" fill="#0F0F12" stroke="#F5F5F3" strokeOpacity="0.16" />
            <rect x="340" y="22" width="42" height="4" fill="#A8A8A2" fillOpacity="0.55" />
            <text x="340" y="54" fill="#F5F5F3" fontSize="22" fontFamily="monospace" fontWeight="600">0.08%</text>

            {/* Chart frame */}
            <rect x="8" y="84" width="464" height="154" fill="#0B0B0D" stroke="#F5F5F3" strokeOpacity="0.14" />
            <line x1="28" y1="126" x2="452" y2="126" stroke="#F5F5F3" strokeOpacity="0.08" strokeDasharray="4 4" />
            <line x1="28" y1="164" x2="452" y2="164" stroke="#F5F5F3" strokeOpacity="0.08" strokeDasharray="4 4" />
            <line x1="28" y1="202" x2="452" y2="202" stroke="#F5F5F3" strokeOpacity="0.08" />

            {/* Comparison bars */}
            {[
              { x: 46, h: 48, red: false },
              { x: 86, h: 72, red: false },
              { x: 126, h: 64, red: false },
              { x: 166, h: 90, red: true },
              { x: 206, h: 82, red: false },
              { x: 246, h: 98, red: true },
              { x: 286, h: 78, red: false },
              { x: 326, h: 108, red: true },
              { x: 366, h: 86, red: false },
              { x: 406, h: 114, red: true },
            ].map((bar) => (
              <rect
                key={bar.x}
                x={bar.x}
                y={202 - bar.h}
                width="24"
                height={bar.h}
                fill={bar.red ? '#E11D2E' : '#F5F5F3'}
                fillOpacity={bar.red ? 0.88 : 0.24}
              />
            ))}
          </svg>
        )}

        {variant === 'workspace' && (
          <svg
            viewBox="0 0 480 250"
            className="h-full w-full"
            fill="none"
            aria-label={`${title} technical workspace wireframe`}
          >
            {/* Sidebar */}
            <rect x="8" y="10" width="112" height="228" fill="#0B0B0D" stroke="#F5F5F3" strokeOpacity="0.14" />
            <rect x="20" y="26" width="54" height="5" fill="#E11D2E" />
            {[50, 74, 98, 122, 146].map((y, idx) => (
              <g key={y}>
                <rect
                  x="20"
                  y={y}
                  width={idx === 1 ? 82 : 68}
                  height="6"
                  fill={idx === 1 ? '#F5F5F3' : '#F5F5F3'}
                  fillOpacity={idx === 1 ? 0.72 : 0.2}
                />
                {idx === 1 && <rect x="12" y={y - 2} width="3" height="10" fill="#E11D2E" />}
              </g>
            ))}

            {/* Document pane */}
            <rect x="134" y="10" width="222" height="228" fill="#0F0F12" stroke="#F5F5F3" strokeOpacity="0.2" />
            <text x="150" y="38" fill="#E11D2E" fontSize="9" fontFamily="monospace">ADR-004 // ACCEPTED</text>
            <rect x="150" y="50" width="150" height="10" fill="#F5F5F3" fillOpacity="0.88" />
            <rect x="150" y="76" width="186" height="4" fill="#F5F5F3" fillOpacity="0.35" />
            <rect x="150" y="88" width="174" height="4" fill="#F5F5F3" fillOpacity="0.25" />
            <rect x="150" y="100" width="142" height="4" fill="#F5F5F3" fillOpacity="0.2" />

            <rect x="150" y="124" width="186" height="48" fill="#070709" stroke="#F5F5F3" strokeOpacity="0.14" />
            <rect x="162" y="138" width="66" height="4" fill="#E11D2E" fillOpacity="0.85" />
            <rect x="162" y="150" width="148" height="4" fill="#F5F5F3" fillOpacity="0.3" />

            <rect x="150" y="188" width="168" height="4" fill="#F5F5F3" fillOpacity="0.3" />
            <rect x="150" y="200" width="132" height="4" fill="#F5F5F3" fillOpacity="0.2" />

            {/* Right critique panel */}
            <rect x="370" y="10" width="102" height="228" fill="#0B0B0D" stroke="#F5F5F3" strokeOpacity="0.14" />
            <text x="382" y="32" fill="#A8A8A2" fontSize="8" fontFamily="monospace">RISKS</text>
            <rect x="382" y="46" width="78" height="36" fill="#14090B" stroke="#E11D2E" strokeOpacity="0.55" />
            <rect x="390" y="56" width="46" height="4" fill="#E11D2E" />
            <rect x="390" y="66" width="60" height="3" fill="#F5F5F3" fillOpacity="0.4" />
            <rect x="382" y="96" width="78" height="36" fill="#0F0F12" stroke="#F5F5F3" strokeOpacity="0.16" />
            <rect x="390" y="106" width="40" height="4" fill="#F5F5F3" fillOpacity="0.5" />
            <rect x="390" y="116" width="54" height="3" fill="#F5F5F3" fillOpacity="0.25" />
          </svg>
        )}

        {variant === 'archive' && (
          <svg
            viewBox="0 0 480 250"
            className="h-full w-full"
            fill="none"
            aria-label={`${title} dot-matrix lab wireframe`}
          >
            {/* Wave dot-matrix grid */}
            {Array.from({ length: 18 }).map((_, col) =>
              Array.from({ length: 9 }).map((__, row) => {
                const wave =
                  Math.sin(col * 0.45 + row * 0.35) * 0.5 +
                  Math.cos(col * 0.25 - row * 0.55) * 0.5;
                const isCrimson = wave > 0.62;
                const radius = Math.max(1.5, 2.2 + wave * 2.8);
                const opacity = Math.max(0.12, 0.25 + wave * 0.65);

                return (
                  <circle
                    key={`${col}-${row}`}
                    cx={26 + col * 25}
                    cy={24 + row * 25}
                    r={radius}
                    fill={isCrimson ? '#E11D2E' : '#F5F5F3'}
                    fillOpacity={opacity}
                  />
                );
              })
            )}
          </svg>
        )}
      </div>
    </div>
  );
}
