import { useState } from 'react';
import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import { NexamindLogo } from './NexamindLogo';

export type ThemeMode = 'light' | 'dark';

interface NavbarProps {
  introReady: boolean;
  theme: ThemeMode;
  onToggleTheme: () => void;
  scopeCount: number;
  onOpenDrawer: () => void;
}

const NAV_LINKS = [
  { label: 'Industries', href: '#supported-services' },
  { label: 'Services', href: '#services' },
  { label: '3D Showcase', href: '#showcase-3d' },
  { label: 'Automation', href: '#automation' },
  { label: 'Process', href: '#process' },
  { label: 'Scope Builder', href: '#scope-builder' },
];

export function Navbar({
  introReady,
  theme,
  onToggleTheme,
  scopeCount,
  onOpenDrawer,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = theme === 'dark';

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/95 backdrop-blur-md transition-colors duration-300 ${
        introReady ? 'animate-pj-down' : 'opacity-0'
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-2 px-4 py-3 sm:px-8 sm:py-3.5">
        <a
          href="#top"
          className="group flex min-w-0 shrink-0 items-center gap-2.5 text-[var(--text-primary)] focus:outline-none sm:gap-3"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[#1E3F32] transition-colors duration-300 group-hover:border-[#B08D57] dark:text-[#8DB89B] sm:h-10 sm:w-10">
            <NexamindLogo className="h-6 w-6 text-[#5A8C6E] dark:text-[#8DB89B] sm:h-7 sm:w-7" />
          </span>
          <div className="flex flex-col">
            <span className="font-editorial whitespace-nowrap text-xl font-semibold leading-none tracking-[-0.02em] sm:text-2xl">
              Nexa Mind AI
            </span>
            <span className="whitespace-nowrap text-[9px] tracking-[0.14em] text-[var(--text-secondary)] uppercase sm:text-[10px]">
              Web &amp; Automation
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Light / Dark Mode Switcher */}
          <button
            type="button"
            onClick={onToggleTheme}
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-[11px] font-medium text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--border-strong)] cursor-pointer"
          >
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors duration-300 ${
                !isDark
                  ? 'bg-[#1E3F32] text-[#F7F5F0]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors duration-300 ${
                isDark
                  ? 'bg-[#B08D57] text-[#121A17]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="hidden pr-1 tracking-[0.08em] uppercase sm:inline">
              {isDark ? 'Dark' : 'Light'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenDrawer}
            className="group inline-flex items-center gap-2 rounded-full border border-[#B08D57]/40 bg-[#1E3F32] px-4 py-2.5 text-[13px] font-medium text-[#F7F5F0] transition-colors duration-300 hover:bg-[var(--accent-emerald-hover)] sm:px-5 cursor-pointer"
          >
            <span className="hidden sm:inline">Start a Project</span>
            <span className="sm:hidden">Scope</span>
            {scopeCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-[#B08D57]/60 bg-[#121A17] px-1.5 text-[11px] font-semibold text-[#F7F5F0]">
                {scopeCount}
              </span>
            )}
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--border-strong)] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[var(--border-hairline)] py-3 text-sm font-medium text-[var(--text-primary)] last:border-b-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
