import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Database,
  GitBranch,
  Globe,
  Lock,
} from 'lucide-react';
import { portfolio, type Locale, type ProjectItem } from '../data/portfolio';

interface ProjectsSectionProps {
  locale: Locale;
}

function StatusBadge({ project, locale }: { project: ProjectItem; locale: Locale }) {
  if (project.status === 'live') {
    return (
      <span
        className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium"
        style={{
          borderColor: 'var(--accent-emerald-border)',
          backgroundColor: 'var(--accent-emerald-soft)',
          color: 'var(--accent-emerald)',
        }}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-emerald)]" />
        {project.statusLabel[locale]}
      </span>
    );
  }

  if (project.status === 'open-source') {
    return (
      <span
        className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium"
        style={{
          borderColor: 'var(--accent-emerald-border)',
          backgroundColor: 'var(--accent-emerald-soft)',
          color: 'var(--accent-emerald)',
        }}
      >
        <GitBranch className="h-3 w-3" aria-hidden="true" />
        {project.statusLabel[locale]}
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium"
      style={{
        borderColor: 'var(--accent-amber-border)',
        backgroundColor: 'var(--accent-amber-soft)',
        color: 'var(--accent-amber)',
      }}
    >
      <Lock className="h-3 w-3" aria-hidden="true" />
      {project.statusLabel[locale]}
    </span>
  );
}

export function ProjectsSection({ locale }: ProjectsSectionProps) {
  const [expandedPipelineId, setExpandedPipelineId] = useState<string | null>(null);
  const { sections, actions } = portfolio.ui;

  return (
    <section id="projects" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-emerald)]">
            {sections.projectsEyebrow[locale]}
          </p>
          <h2 className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {sections.projectsTitle[locale]}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {sections.projectsSubtitle[locale]}
          </p>
        </div>

        {/* 2x2 Bento Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {portfolio.projects.map((project) => {
            const isExpanded = expandedPipelineId === project.id;
            const isPrivate = project.url === null;

            return (
              <article
                key={project.id}
                className="surface-card surface-card-interactive flex min-w-0 flex-col justify-between rounded-2xl p-6"
              >
                <div className="min-w-0">
                  {/* Card Top Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      {project.category[locale]}
                    </span>
                    <StatusBadge project={project} locale={locale} />
                  </div>

                  {/* Title & Host/Path */}
                  <div className="mt-4">
                    <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                      {project.url ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-emerald)]"
                        >
                          <span>{project.name}</span>
                          <ArrowUpRight className="h-4 w-4 opacity-75" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2">
                          <span>{project.name}</span>
                          <Database className="h-4 w-4 text-[var(--accent-amber)]" aria-hidden="true" />
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 flex min-w-0 items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                      {project.url ? (
                        <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Lock className="h-3.5 w-3.5 shrink-0 text-[var(--accent-amber)]" aria-hidden="true" />
                      )}
                      <span className="min-w-0 truncate">{project.displayUrl}</span>
                    </p>
                  </div>

                  {/* Summary */}
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary[locale]}
                  </p>

                  {/* Key Highlights */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-md px-2.5 py-1 font-mono text-[11px] font-medium"
                        style={{
                          backgroundColor: 'var(--bg-surface-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  {/* Expandable Pipeline Notes for Private Research Pipeline */}
                  {project.architectureNotes && isExpanded && (
                    <div
                      className="mt-4 rounded-xl border p-4 text-xs leading-relaxed text-[var(--text-secondary)]"
                      style={{
                        borderColor: 'var(--accent-amber-border)',
                        backgroundColor: 'var(--bg-canvas)',
                      }}
                    >
                      <ul className="space-y-2">
                        {project.architectureNotes.map((note, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-amber)]" />
                            <span>{note[locale]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Card Footer: Tech Tags + Action */}
                <div
                  className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-4"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {!isPrivate && project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[var(--accent-emerald)] transition-opacity hover:opacity-80"
                    >
                      <span>{project.ctaLabel[locale]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedPipelineId(isExpanded ? null : project.id)
                      }
                      aria-expanded={isExpanded}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold text-[var(--accent-amber)] transition-opacity hover:opacity-80"
                    >
                      <span>
                        {isExpanded
                          ? actions.hidePipeline[locale]
                          : actions.inspectPipeline[locale]}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
