import { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { portfolio, type Locale } from '../data/portfolio';

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const [emailCopied, setEmailCopied] = useState(false);
  const { contact, site, ui } = portfolio;

  const optionalLinks = [
    { label: 'ORCID', url: contact.orcidUrl },
    { label: 'Google Scholar', url: contact.googleScholarUrl },
    { label: 'LinkedIn', url: contact.linkedinUrl },
  ].filter((item): item is { label: string; url: string } => Boolean(item.url));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.academicEmail);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = contact.academicEmail;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t pt-16 pb-12"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Contact Panel */}
        <div className="surface-card rounded-2xl p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-7">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-emerald)]">
                04 · {ui.nav.contact[locale]}
              </p>
              <h2 className="mt-2.5 font-serif text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {contact.heading[locale]}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {contact.description[locale]}
              </p>
              <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-emerald)]" aria-hidden="true" />
                <span>{contact.location[locale]}</span>
              </p>
            </div>

            {/* Direct Contact Links */}
            <div className="min-w-0 space-y-3 lg:col-span-5">
              {/* Academic Email */}
              <div
                className="flex items-center justify-between gap-3 rounded-xl border px-4 py-3"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface-subtle)',
                }}
              >
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {contact.academicEmailPlaceholderNote[locale]}
                  </p>
                  <a
                    href={`mailto:${contact.academicEmail}`}
                    className="mt-0.5 flex items-center gap-2 truncate text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-emerald)]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent-emerald)]" aria-hidden="true" />
                    <span className="truncate font-mono">{contact.academicEmail}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors hover:border-[var(--border-strong)]"
                  style={{
                    borderColor: emailCopied
                      ? 'var(--accent-emerald-border)'
                      : 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-surface)',
                    color: emailCopied ? 'var(--accent-emerald)' : 'var(--text-secondary)',
                  }}
                >
                  {emailCopied ? (
                    <Check className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3 w-3" aria-hidden="true" />
                  )}
                  <span>
                    {emailCopied ? ui.actions.copiedEmail[locale] : ui.actions.copyEmail[locale]}
                  </span>
                </button>
              </div>

              {/* GitHub */}
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-colors hover:border-[var(--border-strong)]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface-subtle)',
                }}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <Github className="h-4 w-4 shrink-0 text-[var(--text-primary)]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {ui.actions.openGithub[locale]}
                    </p>
                    <p className="truncate font-mono text-sm font-medium text-[var(--text-primary)]">
                      {contact.githubHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              </a>

              {/* Optional Academic Profiles (auto-rendered when filled in portfolio.ts) */}
              {optionalLinks.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {optionalLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Privacy-First Note & Colophon */}
        <div
          className="mt-8 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-start gap-2 text-xs text-[var(--text-muted)]">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]"
              aria-hidden="true"
            />
            <p>{site.privacyNote[locale]}</p>
          </div>

          <div className="flex shrink-0 items-center gap-4 font-mono text-xs text-[var(--text-muted)]">
            <span>
              © {site.copyrightYear} {portfolio.profile.name} · {site.domain}
            </span>
            <a
              href="#top"
              className="inline-flex items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-emerald)]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.actions.backToTop[locale]}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
