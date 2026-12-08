import { Cpu, FlaskConical, Map } from 'lucide-react';
import { portfolio, type Locale, type MethodGroup } from '../data/portfolio';

interface MethodsSectionProps {
  locale: Locale;
}

function GroupIcon({ id }: { id: MethodGroup['id'] }) {
  if (id === 'geospatial') {
    return <Map className="h-4 w-4 text-[var(--accent-emerald)]" aria-hidden="true" />;
  }
  if (id === 'systems') {
    return <Cpu className="h-4 w-4 text-[var(--accent-amber)]" aria-hidden="true" />;
  }
  return <FlaskConical className="h-4 w-4 text-[var(--accent-emerald)]" aria-hidden="true" />;
}

export function MethodsSection({ locale }: MethodsSectionProps) {
  const { sections } = portfolio.ui;

  return (
    <section
      id="methods"
      className="scroll-mt-20 border-t py-16 sm:py-20 lg:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-emerald)]">
            {sections.methodsEyebrow[locale]}
          </p>
          <h2 className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {sections.methodsTitle[locale]}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {sections.methodsSubtitle[locale]}
          </p>
        </div>

        {/* Three-Pillar Stack Matrix */}
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {portfolio.methodGroups.map((group) => (
            <article
              key={group.id}
              className="surface-card flex min-w-0 flex-col justify-between rounded-2xl p-6"
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium tracking-wider text-[var(--text-muted)]">
                    {group.code}
                  </span>
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-lg border"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-surface-subtle)',
                    }}
                  >
                    <GroupIcon id={group.id} />
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  {group.title[locale]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {group.subtitle[locale]}
                </p>

                {/* Compact Visual Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-surface-subtle)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="mt-6 border-t pt-3.5 font-mono text-[11px] leading-relaxed text-[var(--text-muted)]"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                {group.workflowNote[locale]}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
