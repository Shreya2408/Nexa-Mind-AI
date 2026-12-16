import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { CORE_SERVICES } from '../data/nexamindData';
import { useInView } from '../hooks/useInView';
import { CORE_SERVICE_ICONS } from '../utils/coreServiceIcons';

interface CoreServicesSectionProps {
  activeServiceId: string | null;
  onSelectService: (id: string | null) => void;
  onQuickAddService: (id: string) => void;
}

export function CoreServicesSection({
  activeServiceId,
  onSelectService,
  onQuickAddService,
}: CoreServicesSectionProps) {
  const { ref: sectionRef, inView } = useInView(0.08);
  const activeService =
    CORE_SERVICES.find((service) => service.id === activeServiceId) ?? null;

  const handleCardClick = (id: string) => {
    onSelectService(activeServiceId === id ? null : id);
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] py-20 transition-colors duration-300 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B08D57]/40 bg-[var(--bg-surface)] px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#B08D57] uppercase">
            Our Core Services
          </span>
          <h2
            className={`font-editorial mt-4 text-4xl font-medium leading-[1.06] text-[var(--text-primary)] sm:text-[48px] ${
              inView ? 'animate-pj-title' : 'opacity-0'
            }`}
          >
            Powerful Digital Solutions for Your Business.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Explore our services and discover how Nexa Mind AI can transform
            your business.
          </p>
        </div>

        {/* 7 Interactive Compact Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CORE_SERVICES.map((service, index) => {
            const Icon = CORE_SERVICE_ICONS[service.icon];
            const isExpanded = activeServiceId === service.id;

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => handleCardClick(service.id)}
                aria-expanded={isExpanded}
                aria-controls="core-service-detail-panel"
                style={{ animationDelay: `${index * 55}ms` }}
                className={`group relative flex flex-col justify-between border p-6 text-left transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] ${
                  isExpanded
                    ? 'border-[#B08D57] bg-[var(--bg-surface)] shadow-[0_0_28px_rgba(176,141,87,0.18)] -translate-y-0.5'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:-translate-y-0.5 hover:border-[#B08D57]/80 hover:shadow-[0_0_24px_rgba(90,140,110,0.14)]'
                } ${inView ? 'animate-pj-fact' : 'opacity-0'}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isExpanded
                          ? 'border-[#B08D57] bg-[#1E3F32] text-[#F7F5F0]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[#1E3F32] group-hover:border-[#B08D57] group-hover:bg-[#1E3F32] group-hover:text-[#F7F5F0] dark:text-[#8DB89B] dark:group-hover:text-[#F7F5F0]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ${
                        isExpanded
                          ? 'border-[#B08D57] bg-[#B08D57]/15 text-[#B08D57] rotate-180'
                          : 'border-[var(--border-hairline)] text-[var(--text-secondary)] group-hover:border-[#B08D57]/60 group-hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="font-editorial mt-5 text-[26px] font-medium leading-tight text-[var(--text-primary)]">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-[var(--border-hairline)] pt-3.5 text-[11px] font-semibold tracking-[0.08em] text-[#B08D57] uppercase">
                  <span>{isExpanded ? 'Hide Details' : 'Inspect Service'}</span>
                  <ArrowRight
                    className={`h-3 w-3 transition-transform duration-300 ${
                      isExpanded ? 'rotate-90' : 'group-hover:translate-x-1'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Single Expandable Detail Panel Underneath the Grid */}
        {activeService && (
          <div
            id="core-service-detail-panel"
            role="region"
            aria-label={`${activeService.title} details`}
            className="animate-pj-fact mt-8 grid gap-8 border border-[#B08D57]/60 bg-[var(--bg-surface)] p-6 shadow-[0_18px_48px_rgba(18,26,23,0.08)] transition-all duration-300 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10"
          >
            {/* Left Column: Service-Related Visual Illustration */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden border border-[#B08D57]/35 bg-[#121A17] p-6 text-[#F7F5F0] sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#5A8C6E]/20 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#B08D57]/20 blur-2xl"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#B08D57]/40 bg-[#17221E] px-3 py-1 font-mono text-[11px] text-[#8DB89B]">
                      <Sparkles className="h-3 w-3 text-[#B08D57]" aria-hidden="true" />
                      <span>{activeService.visualMetric}</span>
                    </span>

                    {(() => {
                      const ActiveIcon = CORE_SERVICE_ICONS[activeService.icon];
                      return (
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B08D57]/40 bg-[#1E3F32] text-[#F7F5F0]">
                          <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                        </span>
                      );
                    })()}
                  </div>

                  <div className="mt-6 space-y-3">
                    {activeService.visualNodes.map((node, idx) => (
                      <div
                        key={node}
                        className="flex items-center gap-3 border border-[#E5E0D5]/15 bg-[#17221E]/90 px-4 py-3 text-xs"
                      >
                        <span className="font-mono text-[11px] font-semibold text-[#B08D57]">
                          0{idx + 1}
                        </span>
                        <span className="text-[#F7F5F0]">{node}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E5E0D5]/15 pt-4 text-[11px] text-[#A9B1AB]">
                    <span>Nexa Mind AI Architecture</span>
                    <span className="font-mono text-[#8DB89B]">ACTIVE</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Title, Tagline, Description, 6 Offers & Actions */}
            <div className="lg:col-span-7">
              <span className="micro-label text-[#B08D57]">
                {activeService.title}
              </span>
              <h3 className="font-editorial mt-2 text-3xl font-medium leading-tight text-[var(--text-primary)] sm:text-[38px]">
                {activeService.tagline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {activeService.description}
              </p>

              <div className="mt-6">
                <h4 className="micro-label text-[var(--text-primary)]">
                  What We Offer
                </h4>
                <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                  {activeService.offers.map((offer) => (
                    <li
                      key={offer}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#5A8C6E] dark:text-[#8DB89B]"
                        aria-hidden="true"
                      />
                      <span>{offer}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[var(--border-hairline)] pt-6">
                <button
                  type="button"
                  onClick={() => onQuickAddService(activeService.scopeServiceId)}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#B08D57]/60 bg-[#1E3F32] px-6 py-3 text-xs font-medium tracking-[0.08em] text-[#F7F5F0] uppercase transition-colors duration-300 hover:bg-[var(--accent-emerald-hover)] cursor-pointer"
                >
                  <span>{activeService.buttonLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <a
                  href="#showcase-3d"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B08D57] underline-offset-4 hover:underline"
                >
                  <span>View Demo &amp; Architecture</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
