import { useState } from 'react';
import { Compass, Layers } from 'lucide-react';
import { portfolio, type Locale } from '../data/portfolio';

interface SpatialFieldCardProps {
  locale: Locale;
}

export function SpatialFieldCard({ locale }: SpatialFieldCardProps) {
  const [selectedId, setSelectedId] = useState<'jakarta' | 'batam'>('jakarta');
  const activeRegion =
    portfolio.studyRegions.find((r) => r.id === selectedId) ?? portfolio.studyRegions[0];

  return (
    <aside
      aria-label="Interactive spatial research overview"
      className="surface-card relative overflow-hidden rounded-2xl p-5 sm:p-6"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border-hairline)' }}>
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-[var(--accent-emerald)]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            {portfolio.ui.atlas.badge[locale]}
          </span>
        </div>

        {/* Study Region Selector */}
        <div
          role="tablist"
          aria-label="Study regions"
          className="inline-flex rounded-lg border p-0.5 font-mono text-[11px]"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-surface-subtle)',
          }}
        >
          {portfolio.studyRegions.map((region) => {
            const isSelected = region.id === activeRegion.id;
            return (
              <button
                key={region.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(region.id)}
                className="cursor-pointer rounded-md px-2.5 py-1 font-medium transition-colors"
                style={{
                  backgroundColor: isSelected ? 'var(--bg-surface)' : 'transparent',
                  color: isSelected ? 'var(--accent-emerald)' : 'var(--text-muted)',
                  boxShadow: isSelected ? '0 1px 2px rgba(0,0,0,0.16)' : 'none',
                }}
              >
                {region.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bespoke Vector Geospatial Schematic */}
      <div
        className="relative mt-4 overflow-hidden rounded-xl border"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-canvas)',
        }}
      >
        <div className="flex items-center justify-between border-b px-3.5 py-2 font-mono text-[10px] text-[var(--text-muted)]" style={{ borderColor: 'var(--border-hairline)' }}>
          <span>{activeRegion.coordinates}</span>
          <span className="text-[var(--accent-amber)]">{activeRegion.modelStack}</span>
        </div>

        <div className="relative h-48 w-full p-2 sm:h-52">
          {activeRegion.id === 'jakarta' ? (
            <svg
              viewBox="0 0 420 190"
              className="h-full w-full"
              role="img"
              aria-label="Conceptual spatial heterogeneity surface for DKI Jakarta ZNT zones"
            >
              <defs>
                <radialGradient id="jkt-core" cx="52%" cy="46%" r="48%">
                  <stop offset="0%" stopColor="var(--accent-emerald)" stopOpacity="0.28" />
                  <stop offset="55%" stopColor="var(--accent-amber)" stopOpacity="0.11" />
                  <stop offset="100%" stopColor="var(--accent-emerald)" stopOpacity="0" />
                </radialGradient>
                <pattern id="jkt-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path
                    d="M 28 0 L 0 0 0 28"
                    fill="none"
                    stroke="var(--border-hairline)"
                    strokeWidth="0.8"
                  />
                </pattern>
              </defs>

              <rect width="420" height="190" fill="url(#jkt-grid)" />
              <ellipse cx="218" cy="88" rx="145" ry="74" fill="url(#jkt-core)" />

              {/* MGWR Multiscale Contour Isolines */}
              <path
                d="M72,118 C108,52 192,28 286,44 C340,54 372,88 358,128 C342,168 242,174 156,162 C104,154 56,144 72,118 Z"
                fill="none"
                stroke="var(--accent-emerald)"
                strokeOpacity="0.32"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <path
                d="M116,108 C144,62 208,46 276,60 C316,69 334,95 316,122 C294,150 222,152 164,142 C128,136 104,126 116,108 Z"
                fill="none"
                stroke="var(--accent-emerald)"
                strokeOpacity="0.58"
                strokeWidth="1.3"
              />
              <path
                d="M164,98 C184,72 228,66 266,78 C288,86 292,106 274,120 C252,134 204,132 178,122 C160,115 154,109 164,98 Z"
                fill="var(--accent-emerald)"
                fillOpacity="0.09"
                stroke="var(--accent-amber)"
                strokeOpacity="0.72"
                strokeWidth="1.4"
              />

              {/* Transit Corridor Spine (North-South TOD Axis) */}
              <path
                d="M214,22 L218,76 L224,112 L236,168"
                fill="none"
                stroke="var(--accent-amber)"
                strokeWidth="1.6"
                strokeOpacity="0.82"
              />
              <path
                d="M96,94 L168,94 L219,92 L298,86 L362,92"
                fill="none"
                stroke="var(--accent-emerald)"
                strokeWidth="1.1"
                strokeOpacity="0.55"
                strokeDasharray="3 3"
              />

              {/* Sampled ZNT Centroid Nodes */}
              {[
                { cx: 218, cy: 92, r: 4.5, fill: 'var(--accent-amber)' },
                { cx: 186, cy: 102, r: 3.2, fill: 'var(--accent-emerald)' },
                { cx: 254, cy: 84, r: 3.2, fill: 'var(--accent-emerald)' },
                { cx: 224, cy: 124, r: 3.4, fill: 'var(--accent-amber)' },
                { cx: 146, cy: 122, r: 2.6, fill: 'var(--accent-emerald)' },
                { cx: 292, cy: 108, r: 2.6, fill: 'var(--accent-emerald)' },
                { cx: 214, cy: 56, r: 2.8, fill: 'var(--accent-emerald)' },
                { cx: 318, cy: 76, r: 2.3, fill: 'var(--text-muted)' },
                { cx: 118, cy: 82, r: 2.3, fill: 'var(--text-muted)' },
              ].map((pt, i) => (
                <g key={i}>
                  <circle cx={pt.cx} cy={pt.cy} r={pt.r + 4} fill={pt.fill} fillOpacity="0.14" />
                  <circle cx={pt.cx} cy={pt.cy} r={pt.r} fill={pt.fill} />
                </g>
              ))}

              {/* Minimal Legend Markers */}
              <text x="16" y="176" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
                ZNT SURFACE · MGWR BANDWIDTHS
              </text>
              <text x="314" y="176" fill="var(--accent-emerald)" fontSize="9.5" fontFamily="var(--font-mono)">
                n = 6,810 zones
              </text>
            </svg>
          ) : (
            <svg
              viewBox="0 0 420 190"
              className="h-full w-full"
              role="img"
              aria-label="Conceptual institutional boundary discontinuity profile for Batam Free Trade Zone"
            >
              <defs>
                <linearGradient id="bt-cliff" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="var(--accent-emerald)" stopOpacity="0.22" />
                  <stop offset="48%" stopColor="var(--accent-emerald)" stopOpacity="0.06" />
                  <stop offset="52%" stopColor="var(--accent-amber)" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="var(--accent-amber)" stopOpacity="0.24" />
                </linearGradient>
                <pattern id="bt-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path
                    d="M 28 0 L 0 0 0 28"
                    fill="none"
                    stroke="var(--border-hairline)"
                    strokeWidth="0.8"
                  />
                </pattern>
              </defs>

              <rect width="420" height="190" fill="url(#bt-grid)" />
              <rect x="26" y="24" width="368" height="128" rx="8" fill="url(#bt-cliff)" />

              {/* Discontinuity Axis */}
              <line
                x1="210"
                y1="20"
                x2="210"
                y2="158"
                stroke="var(--accent-amber)"
                strokeWidth="1.6"
                strokeDasharray="5 4"
              />

              {/* Valuation Curve Left of Boundary */}
              <path
                d="M38,118 C88,108 134,88 176,68 C192,60 202,54 208,50"
                fill="none"
                stroke="var(--accent-emerald)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Value Cliff Jump & Right Curve */}
              <path
                d="M212,112 C242,116 286,120 332,126 C356,129 374,132 384,134"
                fill="none"
                stroke="var(--accent-amber)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />

              {/* Cliff Indicator Marker */}
              <line
                x1="210"
                y1="50"
                x2="210"
                y2="112"
                stroke="var(--accent-amber)"
                strokeWidth="2"
              />
              <circle cx="208" cy="50" r="4" fill="var(--accent-emerald)" />
              <circle cx="212" cy="112" r="4" fill="var(--accent-amber)" />

              {/* Confidence Envelopes */}
              <path
                d="M38,108 C94,96 142,76 208,40 L208,60 C142,96 94,118 38,128 Z"
                fill="var(--accent-emerald)"
                fillOpacity="0.12"
              />
              <path
                d="M212,102 C264,108 326,114 384,124 L384,144 C326,136 264,128 212,122 Z"
                fill="var(--accent-amber)"
                fillOpacity="0.12"
              />

              <text x="38" y="42" fill="var(--accent-emerald)" fontSize="9.5" fontFamily="var(--font-mono)">
                FTZ REGIME A
              </text>
              <text x="292" y="42" fill="var(--accent-amber)" fontSize="9.5" fontFamily="var(--font-mono)">
                REGIME B
              </text>
              <text x="218" y="84" fill="var(--accent-amber)" fontSize="9.5" fontFamily="var(--font-mono)">
                Δ VALUE CLIFF
              </text>
              <text x="16" y="176" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
                BOUNDARY DISCONTINUITY DESIGN
              </text>
              <text x="302" y="176" fill="var(--accent-amber)" fontSize="9.5" fontFamily="var(--font-mono)">
                Batam FTZ Track
              </text>
            </svg>
          )}
        </div>
      </div>

      {/* Methodological Readout */}
      <div className="mt-4 space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {activeRegion.focus[locale]}
          </p>
        </div>

        <div className="space-y-2.5 pt-1">
          {activeRegion.layers.map((layer) => {
            const barColor =
              layer.accent === 'emerald'
                ? 'var(--accent-emerald)'
                : layer.accent === 'amber'
                  ? 'var(--accent-amber)'
                  : 'var(--text-muted)';
            return (
              <div key={layer.name} className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                    <Layers className="h-3 w-3 text-[var(--text-muted)]" aria-hidden="true" />
                    {layer.name}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">{layer.metric}</span>
                </div>
                <div
                  className="h-1.5 w-full overflow-hidden rounded-full"
                  style={{ backgroundColor: 'var(--bg-surface-subtle)' }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${layer.barPercent}%`,
                      backgroundColor: barColor,
                      opacity: 0.85,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <p className="pt-1 font-mono text-[10px] text-[var(--text-muted)]">
          {portfolio.ui.atlas.schematicDisclaimer[locale]}
        </p>
      </div>
    </aside>
  );
}
