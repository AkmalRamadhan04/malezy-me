import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MethodsSection } from './components/MethodsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResearchSection } from './components/ResearchSection';
import { portfolio, type Locale } from './data/portfolio';

type Theme = 'dark' | 'light';

function readInitialTheme(): Theme {
  if (typeof window === 'undefined') return portfolio.site.defaultTheme;
  try {
    const saved = window.localStorage.getItem('malezy-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage restriction
  }
  return portfolio.site.defaultTheme;
}

function readInitialLocale(): Locale {
  if (typeof window === 'undefined') return portfolio.site.defaultLocale;
  try {
    const saved = window.localStorage.getItem('malezy-locale');
    if (saved === 'en' || saved === 'id') return saved;
  } catch {
    // Ignore storage restriction
  }
  return portfolio.site.defaultLocale;
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.dataset.theme = theme;
    try {
      window.localStorage.setItem('malezy-theme', theme);
    } catch {
      // Ignore storage restriction
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem('malezy-locale', locale);
    } catch {
      // Ignore storage restriction
    }
  }, [locale]);

  useEffect(() => {
    const sectionIds = ['top', 'projects', 'research', 'methods', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id === 'top' ? '' : visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Keyboard accessibility skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-emerald)] focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#06110d]"
      >
        Skip to content
      </a>

      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        locale={locale}
        onToggleLocale={setLocale}
        activeSection={activeSection}
      />

      <main id="main-content">
        <Hero locale={locale} />
        <ProjectsSection locale={locale} />
        <ResearchSection locale={locale} />
        <MethodsSection locale={locale} />
      </main>

      <Footer locale={locale} />
    </div>
  );
}
