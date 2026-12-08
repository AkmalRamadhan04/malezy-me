import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  FileText,
  MapPin,
} from 'lucide-react';
import {
  formatPaperBibtex,
  portfolio,
  type Locale,
  type PaperStatus,
  type ResearchPaper,
} from '../data/portfolio';

interface ResearchSectionProps {
  locale: Locale;
}

type FilterOption = 'all' | PaperStatus;

function PaperStatusPill({ status, locale }: { status: PaperStatus; locale: Locale }) {
  const label = portfolio.ui.filters[status][locale];
  const styles =
    status === 'under-review'
      ? {
          borderColor: 'var(--accent-amber-border)',
          backgroundColor: 'var(--accent-amber-soft)',
          color: 'var(--accent-amber)',
        }
      : status === 'in-preparation'
        ? {
            borderColor: 'var(--accent-emerald-border)',
            backgroundColor: 'var(--accent-emerald-soft)',
            color: 'var(--accent-emerald)',
          }
        : {
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--bg-surface-subtle)',
            color: 'var(--text-secondary)',
          };

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium"
      style={styles}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{
          backgroundColor:
            status === 'under-review'
              ? 'var(--accent-amber)'
              : status === 'in-preparation'
                ? 'var(--accent-emerald)'
                : 'var(--text-muted)',
        }}
      />
      {label}
    </span>
  );
}

export function ResearchSection({ locale }: ResearchSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [expandedPaperId, setExpandedPaperId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filterCounts = useMemo(() => {
    const counts: Record<FilterOption, number> = {
      all: portfolio.papers.length,
      'under-review': 0,
      'in-preparation': 0,
      roadmap: 0,
    };
    for (const paper of portfolio.papers) {
      counts[paper.status] += 1;
    }
    return counts;
  }, []);

  const visiblePapers = useMemo(() => {
    if (activeFilter === 'all') return portfolio.papers;
    return portfolio.papers.filter((paper) => paper.status === activeFilter);
  }, [activeFilter]);

  const handleCopyBibtex = async (paper: ResearchPaper) => {
    const bib = formatPaperBibtex(paper);
    try {
      await navigator.clipboard.writeText(bib);
      setCopiedId(paper.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === paper.id ? null : current));
      }, 2200);
    } catch {
      // Fallback for non-secure clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = bib;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(paper.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === paper.id ? null : current));
      }, 2200);
    }
  };

  const filterOptions: FilterOption[] = ['all', 'under-review', 'in-preparation', 'roadmap'];
  const { sections, filters, actions } = portfolio.ui;

  return (
    <section
      id="research"
      className="scroll-mt-20 border-t py-16 sm:py-20 lg:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Status Filter */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-amber)]">
              {sections.researchEyebrow[locale]}
            </p>
            <h2 className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {sections.researchTitle[locale]}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              {sections.researchSubtitle[locale]}
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter research papers by status"
            className="flex flex-wrap gap-2 lg:shrink-0"
          >
            {filterOptions.map((option) => {
              const selected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(option)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors"
                  style={{
                    borderColor: selected ? 'var(--accent-emerald-border)' : 'var(--border-hairline)',
                    backgroundColor: selected ? 'var(--accent-emerald-soft)' : 'var(--bg-surface)',
                    color: selected ? 'var(--accent-emerald)' : 'var(--text-secondary)',
                  }}
                >
                  <span>{filters[option][locale]}</span>
                  <span
                    className="rounded-md px-1.5 py-0.5 font-mono text-[10px]"
                    style={{
                      backgroundColor: selected ? 'var(--bg-canvas)' : 'var(--bg-surface-subtle)',
                      color: selected ? 'var(--accent-emerald)' : 'var(--text-muted)',
                    }}
                  >
                    {filterCounts[option]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Research Cards Stack */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {visiblePapers.map((paper) => {
            const isExpanded = expandedPaperId === paper.id;
            const isCopied = copiedId === paper.id;

            return (
              <article
                key={paper.id}
                className="surface-card surface-card-interactive flex min-w-0 flex-col justify-between rounded-2xl p-6"
              >
                <div className="min-w-0">
                  {/* Index + Status + Track */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                        {paper.number}
                      </span>
                      <PaperStatusPill status={paper.status} locale={locale} />
                    </div>
                    {paper.track && (
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {paper.track[locale]}
                      </span>
                    )}
                  </div>

                  {/* Paper Title */}
                  <h3 className="mt-4 font-serif text-[1.35rem] leading-snug font-medium tracking-tight text-[var(--text-primary)]">
                    {paper.title[locale]}
                  </h3>

                  {/* Geographic Scope Metadata */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-[var(--accent-emerald)]" aria-hidden="true" />
                      {paper.studyArea[locale]}
                    </span>
                    <span>· {paper.year}</span>
                  </div>

                  {/* Concise Abstract Summary */}
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {paper.summary[locale]}
                  </p>

                  {/* Method Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {paper.methods.map((method) => (
                      <span
                        key={method}
                        className="rounded-md border px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--bg-surface-subtle)',
                        }}
                      >
                        {method}
                      </span>
                    ))}
                  </div>

                  {/* Expandable Methodology Brief */}
                  {isExpanded && (
                    <div
                      className="mt-4 rounded-xl border p-4 text-xs leading-relaxed text-[var(--text-secondary)]"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-canvas)',
                      }}
                    >
                      <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-emerald)]">
                        <FileText className="h-3 w-3" aria-hidden="true" />
                        {actions.readBrief[locale]}
                      </p>
                      <p>{paper.methodologyBrief[locale]}</p>
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div
                  className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedPaperId(isExpanded ? null : paper.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    <span>
                      {isExpanded ? actions.hideBrief[locale] : actions.readBrief[locale]}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>

                  <div className="flex items-center gap-2">
                    {paper.paperUrl && (
                      <a
                        href={paper.paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium text-[var(--accent-emerald)] transition-colors hover:border-[var(--accent-emerald)]"
                        style={{ borderColor: 'var(--accent-emerald-border)' }}
                      >
                        <span>Preprint</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => handleCopyBibtex(paper)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors hover:border-[var(--border-strong)]"
                      style={{
                        borderColor: isCopied
                          ? 'var(--accent-emerald-border)'
                          : 'var(--border-hairline)',
                        backgroundColor: isCopied
                          ? 'var(--accent-emerald-soft)'
                          : 'var(--bg-surface-subtle)',
                        color: isCopied ? 'var(--accent-emerald)' : 'var(--text-secondary)',
                      }}
                    >
                      {isCopied ? (
                        <Check className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3 w-3" aria-hidden="true" />
                      )}
                      <span>
                        {isCopied ? actions.copiedBibtex[locale] : actions.copyBibtex[locale]}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
