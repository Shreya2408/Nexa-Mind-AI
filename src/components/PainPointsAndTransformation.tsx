import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  MailX,
  Repeat,
  XCircle,
} from 'lucide-react';
import { useInView } from '../hooks/useInView';

const PAIN_POINTS = [
  {
    title: 'Missed Customer Enquiries',
    icon: MailX,
    detail: 'Leads slip away when messages arrive after hours or across multiple channels.',
  },
  {
    title: 'Slow Customer Responses',
    icon: Clock,
    detail: 'Manual replies delay first contact while prospects move on to competitors.',
  },
  {
    title: 'Manual Follow-ups',
    icon: ClipboardList,
    detail: 'Quoting, reminders, and check-ins rely on memory instead of reliable systems.',
  },
  {
    title: 'Repetitive Administrative Work',
    icon: Repeat,
    detail: 'Copy-pasting data between forms, sheets, and invoices drains hours every week.',
  },
];

const WITHOUT_ITEMS = [
  'Handle enquiries manually.',
  'Track leads in spreadsheets.',
  'Follow up with customers by hand.',
  'Spend hours on repetitive tasks.',
];

const WITH_ITEMS = [
  'Intelligent automated workflows.',
  'Organised customer management.',
  'Automated customer follow-ups.',
  'More time to focus on business growth.',
];

export function PainPointsAndTransformation() {
  const { ref: painRef, inView: painInView } = useInView(0.1);
  const { ref: transformRef, inView: transformInView } = useInView(0.1);

  return (
    <>
      {/* Pain-Point Section */}
      <section
        id="pain-points"
        ref={painRef}
        className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 py-18 transition-colors duration-300 lg:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="micro-label text-[#B08D57]">
              Operational Bottlenecks
            </p>
            <h2
              className={`font-editorial mt-3 text-3xl font-medium leading-[1.08] text-[var(--text-primary)] sm:text-[44px] ${
                painInView ? 'animate-pj-title' : 'opacity-0'
              }`}
            >
              How Much Is Running Your Business Manually Costing You?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Every missed enquiry, delayed response and repetitive task could
              be holding your business back.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PAIN_POINTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  style={{ animationDelay: `${idx * 65}ms` }}
                  className={`border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)] ${
                    painInView ? 'animate-pj-fact' : 'opacity-0'
                  }`}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[#B08D57]">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="font-editorial mt-4 text-2xl font-medium leading-snug text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transformation Section */}
      <section
        id="transformation"
        ref={transformRef}
        className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] py-20 transition-colors duration-300 lg:py-26"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="micro-label text-[#B08D57]">
                The Shift
              </p>
              <h2
                className={`font-editorial mt-3 text-4xl font-medium leading-[1.06] text-[var(--text-primary)] sm:text-[48px] ${
                  transformInView ? 'animate-pj-title' : 'opacity-0'
                }`}
              >
                From Manual to Fully Automated.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Turn your everyday business operations into intelligent systems
                that work smarter for you.
              </p>
              <div className="mt-7">
                <a
                  href="#services"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#B08D57]/60 bg-[#1E3F32] px-6 py-3 text-xs font-medium tracking-[0.08em] text-[#F7F5F0] uppercase transition-colors duration-300 hover:bg-[var(--accent-emerald-hover)]"
                >
                  <span>Explore Our Solutions</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {/* Without Nexa Mind AI */}
              <div
                className={`border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-7 ${
                  transformInView ? 'animate-pj-fact' : 'opacity-0'
                }`}
              >
                <span className="micro-label text-[var(--text-secondary)]">
                  Without Nexa Mind AI
                </span>
                <ul className="mt-5 space-y-3.5">
                  {WITHOUT_ITEMS.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 text-sm text-[var(--text-secondary)]"
                    >
                      <XCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-secondary)]/70"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* With Nexa Mind AI */}
              <div
                style={{ animationDelay: '90ms' }}
                className={`border border-[#B08D57]/50 bg-[#121A17] p-6 text-[#F7F5F0] sm:p-7 ${
                  transformInView ? 'animate-pj-fact' : 'opacity-0'
                }`}
              >
                <span className="micro-label text-[#B08D57]">
                  With Nexa Mind AI
                </span>
                <ul className="mt-5 space-y-3.5">
                  {WITH_ITEMS.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 text-sm text-[#F7F5F0]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8DB89B]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
