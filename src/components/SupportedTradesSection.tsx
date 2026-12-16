import {
  ArrowRight,
  Droplets,
  Hammer,
  Home,
  Shirt,
  Trees,
  Wind,
  Wrench,
} from 'lucide-react';
import {
  SUPPORTED_TRADES,
  type SupportedTradeIcon,
} from '../data/nexamindData';
import { useInView } from '../hooks/useInView';

interface SupportedTradesSectionProps {
  onQuickAddService: (id: string) => void;
}

const TRADE_ICONS: Record<SupportedTradeIcon, typeof Wrench> = {
  plumbing: Wrench,
  carpentry: Hammer,
  faucet: Droplets,
  roofing: Home,
  landscaping: Trees,
  hvac: Wind,
  laundry: Shirt,
};

export function SupportedTradesSection({
  onQuickAddService,
}: SupportedTradesSectionProps) {
  const { ref: sectionRef, inView } = useInView(0.08);

  return (
    <section
      id="supported-services"
      ref={sectionRef}
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 py-20 transition-colors duration-300 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="micro-label text-[#B08D57]">
              Supported Service Businesses
            </p>
            <h2
              className={`font-editorial mt-3 text-4xl font-medium leading-[1.06] text-[var(--text-primary)] sm:text-[46px] ${
                inView ? 'animate-pj-title' : 'opacity-0'
              }`}
            >
              Built for local trades &amp; everyday service operators.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            From emergency home repairs to recurring neighborhood care, our
            websites, booking flows, and WhatsApp/CRM automations are tailored
            for seven core service industries.
          </p>
        </div>

        {/* 7 Service Category Cards + Balanced Scope CTA Card */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SUPPORTED_TRADES.map((trade, index) => {
            const Icon = TRADE_ICONS[trade.icon];

            return (
              <article
                key={trade.id}
                style={{ animationDelay: `${index * 60}ms` }}
                className={`group flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)] ${
                  inView ? 'animate-pj-fact' : 'opacity-0'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[#1E3F32] transition-colors duration-300 group-hover:border-[#B08D57] group-hover:bg-[#1E3F32] group-hover:text-[#F7F5F0] dark:text-[#8DB89B] dark:group-hover:text-[#F7F5F0]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#B08D57]">
                      {trade.number}
                    </span>
                  </div>

                  <h3 className="font-editorial mt-5 text-[28px] font-medium leading-tight text-[var(--text-primary)]">
                    {trade.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {trade.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
                  <span className="micro-label text-[10px] text-[var(--text-secondary)]">
                    {trade.highlight}
                  </span>
                  <button
                    type="button"
                    onClick={() => onQuickAddService('local-service-sites')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#B08D57] transition-colors duration-200 hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <span>Scope</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}

          {/* 8th Balanced CTA Card */}
          <div
            className={`flex flex-col justify-between border border-[#B08D57]/40 bg-[#121A17] p-6 text-[#F7F5F0] transition-all duration-300 hover:border-[#B08D57] ${
              inView ? 'animate-pj-fact' : 'opacity-0'
            }`}
          >
            <div>
              <span className="micro-label text-[#B08D57]">
                Ready to Launch
              </span>
              <h3 className="font-editorial mt-4 text-[28px] font-medium leading-tight text-[#F7F5F0]">
                Custom site + booking in days.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A9B1AB]">
                Pick your trade, bundle WhatsApp follow-ups or CRM sync, and
                launch a fast, mobile-first web presence.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onQuickAddService('local-service-sites')}
              className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#B08D57]/60 bg-[#1E3F32] px-5 py-2.5 text-xs font-medium text-[#F7F5F0] transition-colors duration-300 hover:bg-[#295242] cursor-pointer"
            >
              <span>Build for Your Business</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
