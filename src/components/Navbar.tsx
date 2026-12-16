import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { CORE_SERVICES } from '../data/nexamindData';
import { CORE_SERVICE_ICONS } from '../utils/coreServiceIcons';
import { NexamindLogo } from './NexamindLogo';

export type ThemeMode = 'light' | 'dark';

interface NavbarProps {
  introReady: boolean;
  theme: ThemeMode;
  onToggleTheme: () => void;
  scopeCount: number;
  onOpenDrawer: () => void;
  activeServiceId: string | null;
  onSelectServiceFromNav: (id: string) => void;
}

const NAV_LINKS = [
  { label: 'Challenges', href: '#pain-points' },
  { label: 'Transformation', href: '#transformation' },
  { label: '3D Showcase', href: '#showcase-3d' },
  { label: 'Scope Builder', href: '#scope-builder' },
];

export function Navbar({
  introReady,
  theme,
  onToggleTheme,
  scopeCount,
  onOpenDrawer,
  activeServiceId,
  onSelectServiceFromNav,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleCategoryClick = (id: string) => {
    setServicesOpen(false);
    setMobileServicesOpen(false);
    setMobileOpen(false);
    onSelectServiceFromNav(id);
  };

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
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[#1E3F32] transition-colors duration-300 group-hover:border-[#B08D57] dark:text-[#8DB89B] sm:h-12 sm:w-12">
            <NexamindLogo className="h-7 w-7 text-[#5A8C6E] dark:text-[#8DB89B] sm:h-8 sm:w-8" />
          </span>
          <div className="flex flex-col">
            <span className="font-editorial whitespace-nowrap text-2xl font-semibold leading-none tracking-[-0.02em] sm:text-[28px]">
              Nexa Mind AI
            </span>
            <span className="whitespace-nowrap text-[10px] tracking-[0.12em] text-[var(--text-secondary)] uppercase sm:text-[11px]">
              We build smarter businesses
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {/* Interactive Services Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors duration-200 cursor-pointer focus:outline-none ${
                servicesOpen
                  ? 'text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  servicesOpen ? 'rotate-180 text-[#B08D57]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                aria-label="Service categories"
                className="animate-pj-down absolute left-0 top-full mt-3.5 w-[340px] border border-[#B08D57]/45 bg-[var(--bg-surface)] p-2 shadow-[0_20px_50px_rgba(18,26,23,0.18)]"
              >
                <div className="border-b border-[var(--border-hairline)] px-3 py-2">
                  <span className="micro-label text-[10px] text-[#B08D57]">
                    Our Core Services
                  </span>
                </div>
                <div className="mt-1 space-y-0.5">
                  {CORE_SERVICES.map((service) => {
                    const Icon = CORE_SERVICE_ICONS[service.icon];
                    const isSelected = activeServiceId === service.id;

                    return (
                      <button
                        key={service.id}
                        type="button"
                        role="menuitem"
                        onClick={() => handleCategoryClick(service.id)}
                        className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'border-l-2 border-[#B08D57] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                            : 'border-l-2 border-transparent text-[var(--text-secondary)] hover:border-[#B08D57]/60 hover:bg-[var(--bg-subtle)]/70 hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isSelected
                              ? 'border-[#B08D57] bg-[#1E3F32] text-[#F7F5F0]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[#5A8C6E] dark:text-[#8DB89B]'
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold text-[var(--text-primary)]">
                            {service.title}
                          </div>
                          <div className="truncate text-[11px] text-[var(--text-secondary)]">
                            {service.shortDescription}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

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
            {/* Mobile Services Accordion */}
            <div className="border-b border-[var(--border-hairline)]">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="flex w-full items-center justify-between py-3 text-sm font-medium text-[var(--text-primary)] cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    mobileServicesOpen ? 'rotate-180 text-[#B08D57]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileServicesOpen && (
                <div className="mb-3 space-y-1 border-l-2 border-[#B08D57]/50 pl-3">
                  {CORE_SERVICES.map((service) => {
                    const Icon = CORE_SERVICE_ICONS[service.icon];
                    const isSelected = activeServiceId === service.id;

                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => handleCategoryClick(service.id)}
                        className={`flex w-full items-center gap-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                          isSelected
                            ? 'font-semibold text-[#B08D57]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{service.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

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
