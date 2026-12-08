import { ArrowDownRight, ArrowUpRight, BookOpen, MapPin } from 'lucide-react';
import { portfolio, type Locale } from '../data/portfolio';
import { SpatialFieldCard } from './SpatialFieldCard';

interface HeroProps {
  locale: Locale;
}

export function Hero({ locale }: HeroProps) {
  const { profile } = portfolio;

  return (
    <section
      id="top"
      className="spatial-grid-bg relative overflow-hidden border-b"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      {/* Subtle atmospheric glow (zero clutter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(640px circle at 14% 18%, var(--hero-glow-emerald), transparent 62%), radial-gradient(520px circle at 88% 22%, var(--hero-glow-amber), transparent 60%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Intro Column */}
          <div className="min-w-0 lg:col-span-7">
            {/* Coordinates & Positioning Pill */}
            <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl border px-3.5 py-1.5 text-xs sm:rounded-full"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--accent-emerald)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-emerald)]" />
                {profile.regionTag}
              </span>
              <span className="hidden text-[var(--border-strong)] sm:inline" aria-hidden="true">|</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {profile.coordinates}
              </span>
            </div>

            {/* Name */}
            <h1 className="mt-6 font-serif text-4xl font-medium tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              {profile.name}
            </h1>

            {/* Subtitle / Role */}
            <p className="mt-3 text-lg font-medium tracking-tight text-[var(--accent-emerald)] sm:text-xl">
              {profile.role[locale]}
            </p>

            {/* Positioning Tagline */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.0625rem]">
              {profile.tagline[locale]}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all hover:opacity-95"
                style={{
                  backgroundColor: 'var(--accent-emerald)',
                  color: 'var(--accent-emerald-contrast)',
                }}
              >
                <span>{profile.primaryCta.exploreProjects[locale]}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#research"
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors hover:border-[var(--border-strong)]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              >
                <BookOpen className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
                <span>{profile.primaryCta.researchPapers[locale]}</span>
              </a>

              <a
                href={profile.primaryCta.launchToefl.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors hover:border-[var(--accent-amber)]"
                style={{
                  borderColor: 'var(--accent-amber-border)',
                  backgroundColor: 'var(--accent-amber-soft)',
                  color: 'var(--accent-amber)',
                }}
              >
                <span>{profile.primaryCta.launchToefl.label[locale]}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Grounded Factual Metrics Strip */}
            <dl
              className="mt-10 grid grid-cols-2 gap-4 border-t pt-7 sm:grid-cols-4"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {profile.metrics.map((metric) => (
                <div key={metric.value} className="space-y-1">
                  <dt className="font-mono text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                    {metric.value}
                  </dt>
                  <dd className="text-xs leading-snug text-[var(--text-muted)]">
                    {metric.label[locale]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Interactive Geospatial Research Preview Column */}
          <div className="min-w-0 lg:col-span-5">
            <SpatialFieldCard locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}
