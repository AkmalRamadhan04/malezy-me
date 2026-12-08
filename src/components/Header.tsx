import { useState } from 'react';
import { Github, Menu, Moon, Sun, X } from 'lucide-react';
import { portfolio, type Locale } from '../data/portfolio';

interface HeaderProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  locale: Locale;
  onToggleLocale: (next: Locale) => void;
  activeSection: string;
}

export function Header({
  theme,
  onToggleTheme,
  locale,
  onToggleLocale,
  activeSection,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'projects', label: portfolio.ui.nav.projects[locale] },
    { id: 'research', label: portfolio.ui.nav.research[locale] },
    { id: 'methods', label: portfolio.ui.nav.methods[locale] },
    { id: 'contact', label: portfolio.ui.nav.contact[locale] },
  ];

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: theme === 'dark' ? 'rgba(9, 13, 17, 0.84)' : 'rgba(247, 246, 242, 0.86)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Monogram */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight"
          aria-label="Akmal Ramadhan — malezy.me home"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg border transition-colors"
            style={{
              borderColor: 'var(--accent-emerald-border)',
              backgroundColor: 'var(--accent-emerald-soft)',
              color: 'var(--accent-emerald)',
            }}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="7.5" />
              <circle cx="12" cy="12" r="2.2" fill="currentColor" />
              <path d="M12 2v3.2M12 18.8V22M2 12h3.2M18.8 12H22" strokeLinecap="round" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-mono text-[13px] font-semibold tracking-tight text-[var(--text-primary)]">
              {portfolio.site.domain}
            </span>
            <span className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              {portfolio.profile.name}
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors"
                style={{
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  backgroundColor: isActive ? 'var(--bg-surface-subtle)' : 'transparent',
                }}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-3 -bottom-[17px] h-[2px] rounded-full"
                    style={{ backgroundColor: 'var(--accent-emerald)' }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Utility Controls */}
        <div className="flex items-center gap-2">
          {/* Subtle EN | ID Bilingual Switch */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-lg border p-0.5 font-mono text-[11px]"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            {(['en', 'id'] as const).map((code) => {
              const selected = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onToggleLocale(code)}
                  aria-pressed={selected}
                  className="cursor-pointer rounded-md px-2 py-1 font-medium uppercase tracking-wider transition-colors"
                  style={{
                    backgroundColor: selected ? 'var(--accent-emerald-soft)' : 'transparent',
                    color: selected ? 'var(--accent-emerald)' : 'var(--text-muted)',
                  }}
                >
                  {code}
                </button>
              );
            })}
          </div>

          {/* Dark / Light Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? portfolio.ui.actions.switchToLight[locale]
                : portfolio.ui.actions.switchToDark[locale]
            }
            title={
              theme === 'dark'
                ? portfolio.ui.actions.switchToLight[locale]
                : portfolio.ui.actions.switchToDark[locale]
            }
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:border-[var(--border-strong)]"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
            }}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-700" />}
          </button>

          {/* GitHub Quick Link */}
          <a
            href={portfolio.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={portfolio.ui.actions.openGithub[locale]}
            className="hidden h-8 w-8 items-center justify-center rounded-lg border transition-colors hover:border-[var(--border-strong)] sm:inline-flex"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
            }}
          >
            <Github className="h-4 w-4" />
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border md:hidden"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-primary)',
            }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className="border-t px-4 py-3 md:hidden"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                style={{
                  color: activeSection === item.id ? 'var(--accent-emerald)' : 'var(--text-secondary)',
                  backgroundColor: activeSection === item.id ? 'var(--accent-emerald-soft)' : 'transparent',
                }}
              >
                {item.label}
              </a>
            ))}
            <a
              href={portfolio.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex items-center gap-2 rounded-lg border-t px-3 pt-3 pb-1 text-sm text-[var(--text-secondary)]"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <Github className="h-4 w-4" />
              <span>{portfolio.contact.githubHandle}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
