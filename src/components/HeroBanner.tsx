import { Suspense, lazy, useState, type FormEvent } from 'react';
import { ArrowRight, Calendar, CheckCircle2, Send } from 'lucide-react';
import { BRAND } from '../data/nexamindData';
import { submitToSheet } from '../utils/submitToSheet';
import type { ThemeMode } from './Navbar';

const HeroLogo3D = lazy(() =>
  import('./HeroLogo3D').then((m) => ({ default: m.HeroLogo3D }))
);

interface HeroBannerProps {
  introReady: boolean;
  theme: ThemeMode;
  onQuickAddService: (id: string) => void;
}

const CAPABILITY_PILLS = [
  { label: 'ERP & CRM', serviceId: 'erp-crm-automation' },
  { label: 'WHATSAPP AUTOMATION', serviceId: 'whatsapp-automation' },
  { label: 'WEB ARCHITECTURE', serviceId: 'corporate-b2b-websites' },
];

const TIME_SLOTS = ['10:00 AM', '01:30 PM', '04:00 PM', '06:30 PM'];

const TIMEZONES = [
  'IST (UTC+05:30)',
  'UTC (UTC+00:00)',
  'EST (UTC-05:00)',
  'CST (UTC-06:00)',
  'PST (UTC-08:00)',
  'GMT / BST (UK)',
  'CET (Europe)',
  'GST (Dubai UTC+04:00)',
  'SGT (Singapore UTC+08:00)',
  'AEST (Australia UTC+10:00)',
];

const COUNTRIES = [
  'United States',
  'United Kingdom',
  'United Arab Emirates',
  'India',
  'Canada',
  'Australia',
  'Singapore',
  'Germany',
  'Other',
];

export function HeroBanner({
  introReady,
  theme,
  onQuickAddService,
}: HeroBannerProps) {
  // Appointment calendar form state
  const [apptDate, setApptDate] = useState('');
  const [apptTimezone, setApptTimezone] = useState(TIMEZONES[0]);
  const [apptTime, setApptTime] = useState(TIME_SLOTS[0]);
  const [apptCountry, setApptCountry] = useState('');
  const [apptContact, setApptContact] = useState('');
  const [apptBooked, setApptBooked] = useState(false);
  const [apptSubmitting, setApptSubmitting] = useState(false);
  const [apptError, setApptError] = useState<string | null>(null);

  // Tell us what you want to build form state
  const [buildContact, setBuildContact] = useState('');
  const [buildIdea, setBuildIdea] = useState('');
  const [buildSent, setBuildSent] = useState(false);
  const [buildSubmitting, setBuildSubmitting] = useState(false);
  const [buildError, setBuildError] = useState<string | null>(null);

  const handleBookAppointment = async (e: FormEvent) => {
    e.preventDefault();
    if (apptSubmitting || !apptDate || !apptCountry.trim() || !apptContact.trim()) {
      return;
    }
    setApptSubmitting(true);
    setApptError(null);
    try {
      await submitToSheet({
        formType: 'appointment',
        apptDate,
        apptCountry,
        apptTimezone,
        apptTime,
        apptContact,
      });
      setApptBooked(true);
    } catch {
      setApptError('Could not save slot right now. Please try again.');
    } finally {
      setApptSubmitting(false);
    }
  };

  const handleSendBuild = async (e: FormEvent) => {
    e.preventDefault();
    if (buildSubmitting || !buildIdea.trim() || !buildContact.trim()) return;
    setBuildSubmitting(true);
    setBuildError(null);
    try {
      await submitToSheet({
        formType: 'build_request',
        buildContact,
        buildIdea,
      });
      setBuildSent(true);
    } catch {
      setBuildError('Could not send request right now. Please try again.');
    } finally {
      setBuildSubmitting(false);
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] transition-colors duration-300"
    >
      {/* Architectural inset vertical hairline rules */}
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="relative border-x border-[#B08D57]/30">
          <div className="grid min-h-[calc(100vh-76px)] items-center gap-10 px-6 py-10 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-12">
            {/* Left Editorial Column */}
            <div
              className={`relative z-10 lg:col-span-6 transition-all duration-700 ${
                introReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <h1 className="animate-pj-title font-editorial text-[48px] font-normal uppercase leading-[0.94] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[66px] xl:text-[80px]">
                ARCHITECTED
                <br />
                FOR GROWTH
              </h1>

              <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
                Custom Web Design, 3D Websites &amp; Business Workflow
                Automation for Small-Scale, Mid-Scale, and Enterprise-level
                teams.{' '}
                <span className="text-[var(--text-primary)]">{BRAND.tagline}</span>
              </p>

              <div className="mt-8">
                <a
                  href="#services"
                  className="group inline-flex items-center gap-3 rounded-full border border-[#B08D57]/70 bg-[#1E3F32] px-6 py-3 text-xs font-medium tracking-[0.1em] text-[#F7F5F0] uppercase transition-colors duration-300 hover:bg-[var(--accent-emerald-hover)]"
                >
                  <span>Explore Services</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-2.5">
                {CAPABILITY_PILLS.map((pill) => (
                  <button
                    key={pill.label}
                    type="button"
                    onClick={() => onQuickAddService(pill.serviceId)}
                    className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[10px] font-medium tracking-[0.12em] text-[var(--text-secondary)] uppercase transition-colors duration-200 hover:border-[#B08D57] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Spinning Cursor-Reactive 3D Logo + Small Space + 2 Aligned Forms */}
            <div className="flex flex-col items-stretch lg:col-span-6">
              {/* Spinning 3D Nexa Mind AI Logo */}
              <div className="relative flex h-[230px] w-full items-center justify-center sm:h-[260px]">
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center font-mono text-[11px] tracking-[0.14em] text-[#B08D57] uppercase">
                      Loading 3D Logo…
                    </div>
                  }
                >
                  <HeroLogo3D theme={theme} />
                </Suspense>
              </div>

              {/* Small space (mt-4) separating rotating 3D logo and the two aligned forms */}
              <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                {/* Form 1: Book an Appointment with Calendar */}
                <form
                  onSubmit={handleBookAppointment}
                  className="flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 transition-colors duration-300 hover:border-[var(--border-strong)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="micro-label text-[#B08D57]">
                        Book Appointment
                      </span>
                      <Calendar
                        className="h-3.5 w-3.5 text-[#B08D57]"
                        aria-hidden="true"
                      />
                    </div>

                    {apptBooked ? (
                      <div className="mt-3 space-y-2 border-t border-[var(--border-hairline)] pt-3 text-xs">
                        <div className="flex items-center gap-1.5 font-semibold text-[#B08D57]">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Slot Reserved</span>
                        </div>
                        <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                          {apptDate} · {apptTime} ({apptTimezone}) ·{' '}
                          <strong className="text-[var(--text-primary)]">
                            {apptCountry}
                          </strong>{' '}
                          — {apptContact}.
                        </p>
                        <button
                          type="button"
                          onClick={() => setApptBooked(false)}
                          className="text-[11px] font-medium text-[#B08D57] underline underline-offset-4 cursor-pointer"
                        >
                          Change slot
                        </button>
                      </div>
                    ) : (
                      <div className="mt-3 space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="date"
                            required
                            value={apptDate}
                            onChange={(e) => setApptDate(e.target.value)}
                            aria-label="Appointment date"
                            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2.5 py-1.5 text-[11px] text-[var(--text-primary)] focus:border-[#B08D57] focus:outline-none"
                          />
                          <select
                            value={apptCountry}
                            required
                            onChange={(e) => setApptCountry(e.target.value)}
                            aria-label="Client country"
                            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2 py-1.5 text-[11px] text-[var(--text-primary)] focus:border-[#B08D57] focus:outline-none"
                          >
                            <option value="" disabled>
                              Country *
                            </option>
                            {COUNTRIES.map((country) => (
                              <option key={country} value={country}>
                                {country}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <select
                            value={apptTimezone}
                            onChange={(e) => setApptTimezone(e.target.value)}
                            aria-label="Client timezone"
                            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2 py-1.5 text-[11px] text-[var(--text-primary)] focus:border-[#B08D57] focus:outline-none"
                          >
                            {TIMEZONES.map((tz) => (
                              <option key={tz} value={tz}>
                                {tz}
                              </option>
                            ))}
                          </select>
                          <select
                            value={apptTime}
                            onChange={(e) => setApptTime(e.target.value)}
                            aria-label="Appointment time"
                            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2 py-1.5 text-[11px] text-[var(--text-primary)] focus:border-[#B08D57] focus:outline-none"
                          >
                            {TIME_SLOTS.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>

                        <input
                          type="text"
                          required
                          value={apptContact}
                          onChange={(e) => setApptContact(e.target.value)}
                          placeholder="Email or WhatsApp number"
                          aria-label="Email or WhatsApp number for appointment"
                          className="w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2.5 py-1.5 text-[11px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[#B08D57] focus:outline-none"
                        />
                        {apptError && (
                          <p className="text-[11px] text-red-600 dark:text-red-400">
                            {apptError}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {!apptBooked && (
                    <button
                      type="submit"
                      disabled={apptSubmitting}
                      className="group mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#1E3F32] px-4 py-2 text-[11px] font-medium tracking-[0.08em] text-[#F7F5F0] uppercase transition-colors duration-200 hover:bg-[var(--accent-emerald-hover)] disabled:opacity-60 cursor-pointer"
                    >
                      <span>{apptSubmitting ? 'Booking…' : 'Book Call'}</span>
                      <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  )}
                </form>

                {/* Form 2: Tell Us What You Want To Build */}
                <form
                  onSubmit={handleSendBuild}
                  className="flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 transition-colors duration-300 hover:border-[var(--border-strong)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="micro-label text-[#B08D57]">
                        Tell Us What To Build
                      </span>
                      <Send
                        className="h-3.5 w-3.5 text-[#B08D57]"
                        aria-hidden="true"
                      />
                    </div>

                    {buildSent ? (
                      <div className="mt-3 space-y-2 border-t border-[var(--border-hairline)] pt-3 text-xs">
                        <div className="flex items-center gap-1.5 font-semibold text-[#B08D57]">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Brief Received</span>
                        </div>
                        <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                          Sent for{' '}
                          <strong className="text-[var(--text-primary)]">
                            {buildContact}
                          </strong>
                          . Or mail{' '}
                          <a
                            href={`mailto:${BRAND.email}?subject=${encodeURIComponent(
                              'Nexa Mind AI Build Request'
                            )}&body=${encodeURIComponent(buildIdea)}`}
                            className="text-[#B08D57] underline"
                          >
                            {BRAND.email}
                          </a>
                          .
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setBuildSent(false);
                            setBuildIdea('');
                          }}
                          className="text-[11px] font-medium text-[#B08D57] underline underline-offset-4 cursor-pointer"
                        >
                          New brief
                        </button>
                      </div>
                    ) : (
                      <div className="mt-3 space-y-2.5">
                        <input
                          type="text"
                          required
                          value={buildContact}
                          onChange={(e) => setBuildContact(e.target.value)}
                          placeholder="Your name or email"
                          aria-label="Your name or email"
                          className="w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2.5 py-1.5 text-[11px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[#B08D57] focus:outline-none"
                        />

                        <textarea
                          rows={2}
                          required
                          value={buildIdea}
                          onChange={(e) => setBuildIdea(e.target.value)}
                          placeholder="Tell us what you want to build..."
                          aria-label="Tell us what you want to build"
                          className="w-full resize-none border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2.5 py-1.5 text-[11px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[#B08D57] focus:outline-none"
                        />
                        {buildError && (
                          <p className="text-[11px] text-red-600 dark:text-red-400">
                            {buildError}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {!buildSent && (
                    <button
                      type="submit"
                      disabled={buildSubmitting}
                      className="group mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#B08D57]/60 bg-transparent px-4 py-2 text-[11px] font-medium tracking-[0.08em] text-[var(--text-primary)] uppercase transition-colors duration-200 hover:bg-[#1E3F32] hover:text-[#F7F5F0] disabled:opacity-60 cursor-pointer"
                    >
                      <span>{buildSubmitting ? 'Sending…' : 'Send Request'}</span>
                      <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  )}
                </form>
              </div>
            </div>
          </div>

          {/* Bottom Architectural Hairline Indicator */}
          <div className="flex items-center justify-between border-t border-[#B08D57]/30 px-6 py-3 text-[11px] tracking-[0.12em] text-[var(--text-secondary)] uppercase sm:px-10 lg:px-14">
            <span>{BRAND.email}</span>
            <a
              href="#orbit-portal"
              className="group inline-flex items-center gap-2 text-[var(--text-primary)] hover:text-[#B08D57]"
            >
              <span>Interactive Orbit Portal Below</span>
              <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
