import { ArrowRight, Mail } from 'lucide-react';
import { BRAND, PROCESS_STEPS } from '../data/nexamindData';
import { useInView } from '../hooks/useInView';

interface ProcessSectionProps {
  scopeCount: number;
  onOpenDrawer: () => void;
}

export function ProcessSection({ scopeCount, onOpenDrawer }: ProcessSectionProps) {
  const { ref: sectionRef, inView } = useInView(0.12);

  return (
    <>
      <section
        id="process"
        ref={sectionRef}
        className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] py-20 transition-colors duration-300 lg:py-28"
      >
        <div className="mx-auto grid max-w-[1360px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
            <p className="micro-label text-[#B08D57]">04 / Delivery Process</p>
            <h2
              className={`font-editorial mt-3 text-4xl font-medium leading-[1.05] text-[var(--text-primary)] sm:text-[46px] ${
                inView ? 'animate-pj-title' : 'opacity-0'
              }`}
            >
              Tell us what you want to build — we build it for you.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              Whether you need a 5-page local clinic site with WhatsApp booking,
              a custom small-business ERP workflow, or an interactive 3D web
              experience, every build follows four documented checkpoints.
            </p>

            <div className="mt-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-colors duration-300">
              <span className="micro-label text-[var(--text-secondary)]">
                Direct Studio Desk
              </span>
              <a
                href={`mailto:${BRAND.email}`}
                className="mt-2 flex items-center gap-2.5 text-sm font-semibold text-[#B08D57] hover:underline"
              >
                <Mail className="h-4 w-4 text-[#B08D57]" aria-hidden="true" />
                <span>{BRAND.email}</span>
              </a>
              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                Send an existing website URL, rough workflow sketch, or scope
                list for a fixed-timeline build proposal.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {PROCESS_STEPS.map((item, idx) => (
              <div
                key={item.step}
                style={inView ? { animationDelay: `${0.12 + idx * 0.1}s` } : undefined}
                className={`flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 transition-colors duration-300 hover:border-[var(--border-strong)] ${
                  inView ? 'animate-pj-fact' : 'opacity-0'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                    <span className="font-mono text-xs font-semibold text-[#B08D57]">
                      STAGE {item.step}
                    </span>
                    <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-5 text-[26px] font-medium leading-tight text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scope Builder Anchor Section */}
      <section
        id="scope-builder"
        className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-16 transition-colors duration-300 lg:py-20"
      >
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="micro-label text-[#B08D57]">05 / Scope Builder</p>
            <h2 className="font-editorial mt-2 text-3xl font-medium text-[var(--text-primary)] sm:text-[42px]">
              Ready to lock your website, 3D portal, or automation scope?
            </h2>
            <p className="mt-2.5 text-sm text-[var(--text-secondary)]">
              Review your {scopeCount} selected{' '}
              {scopeCount === 1 ? 'service' : 'services'}, run a live domain
              availability check, and submit your build requirements directly to{' '}
              <span className="font-medium text-[var(--text-primary)]">
                {BRAND.email}
              </span>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenDrawer}
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#B08D57]/40 bg-[#1E3F32] px-7 py-3.5 text-sm font-medium text-[#F7F5F0] transition-colors duration-300 hover:bg-[var(--accent-emerald-hover)] cursor-pointer"
            >
              <span>
                Open Scope Builder {scopeCount > 0 ? `(${scopeCount})` : ''}
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
