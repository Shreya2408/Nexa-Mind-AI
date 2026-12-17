import { Suspense, lazy, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Calendar, CheckCircle2, Play, ShieldCheck } from 'lucide-react';
import { submitToSheet } from '../utils/submitToSheet';
import type { ThemeMode } from './Navbar';

const HeroLogo3D = lazy(() =>
  import('./HeroLogo3D').then((m) => ({ default: m.HeroLogo3D }))
);

interface HeroBannerProps {
  introReady: boolean;
  theme: ThemeMode;
  onQuickAddService: (id: string) => void;
  onOpenDrawer: () => void;
}

const CAPABILITY_PILLS = [
  { label: 'BUSINESS AUTOMATION', serviceId: 'business-automation' },
  { label: 'WHATSAPP AUTOMATION', serviceId: 'whatsapp-automation' },
  { label: '3D WEBSITES', serviceId: '3d-website-development' },
];

const TIME_SLOTS = [
  '09:00 AM',
  '10:00 AM',
  '11:30 AM',
  '01:30 PM',
  '03:00 PM',
  '04:00 PM',
  '05:30 PM',
  '06:30 PM',
  '08:00 PM',
];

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

function formatMmDdYyyy(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

export function HeroBanner({
  introReady,
  theme,
  onQuickAddService,
  onOpenDrawer,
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
  const datePickerRef = useRef<HTMLInputElement | null>(null);

  const isoToMmDdYyyy = (iso: string): string => {
    const parts = iso.split('-');
    if (parts.length !== 3) return '';
    return `${parts[1]}/${parts[2]}/${parts[0]}`;
  };

  const mmDdYyyyToIso = (val: string): string => {
    const match = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/(\d{4})$/.exec(
      val.trim()
    );
    if (!match) return '';
    return `${match[3]}-${match[1]}-${match[2]}`;
  };

  const openCalendarPicker = () => {
    const el = datePickerRef.current;
    if (!el) return;
    if (typeof el.showPicker === 'function') {
      el.showPicker();
    } else {
      el.focus();
      el.click();
    }
  };

  const handleBookAppointment = async (e: FormEvent) => {
    e.preventDefault();
    if (apptSubmitting || !apptCountry.trim() || !apptContact.trim()) {
      return;
    }
    const datePattern = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/;
    if (!datePattern.test(apptDate.trim())) {
      setApptError('Please enter date in MM/DD/YYYY format.');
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

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="relative">
          <div className="grid min-h-[calc(100vh-84px)] items-center gap-10 px-6 py-8 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-10">
            {/* Left Editorial Column */}
            <div
              className={`relative z-10 lg:col-span-6 transition-all duration-700 ${
                introReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <p className="micro-label mb-3 text-[#B08D57]">
                Smarter Business. Brighter Future.
              </p>

              <h1 className="animate-pj-title font-editorial text-[42px] font-normal leading-[0.98] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[56px] xl:text-[66px]">
                Your Business Wasn&apos;t Built to Run on Manual Work.
              </h1>

              <p className="font-editorial mt-4 text-2xl font-medium italic leading-snug text-[#5A8C6E] dark:text-[#8DB89B] sm:text-[28px]">
                Let Intelligence Take Over the Repetitive.
              </p>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
                We build intelligent business automations and extraordinary 3D
                websites that help small businesses attract customers, save
                time, and grow smarter.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onOpenDrawer}
                  className="group inline-flex items-center gap-3 rounded-full border border-[#B08D57]/70 bg-[#1E3F32] px-6 py-3 text-xs font-medium tracking-[0.1em] text-[#F7F5F0] uppercase transition-colors duration-300 hover:bg-[var(--accent-emerald-hover)] cursor-pointer"
                >
                  <span>Automate My Business</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <a
                  href="#services"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-3 text-xs font-medium tracking-[0.08em] text-[var(--text-primary)] uppercase transition-colors duration-300 hover:border-[#B08D57]"
                >
                  <Play
                    className="h-3 w-3 text-[#B08D57]"
                    aria-hidden="true"
                  />
                  <span>Explore Our Solutions</span>
                </a>
              </div>

              {/* Trust Section */}
              <div className="mt-6 inline-flex items-center gap-3 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1E3F32]/10 text-[#1E3F32] dark:bg-[#8DB89B]/15 dark:text-[#8DB89B]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-[var(--text-primary)]">
                    Trusted by 100+ Businesses
                  </span>
                  <span
                    className="hidden h-3 w-px bg-[var(--border-hairline)] sm:inline-block"
                    aria-hidden="true"
                  />
                  <span className="hidden text-[var(--text-secondary)] sm:inline">
                    Built for reliability &amp; measurable time savings
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-2.5">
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

            {/* Right Column: Spinning Cursor-Reactive 3D Logo (Moved Upper) + Book Appointment + Start Your Project */}
            <div className="flex flex-col items-stretch lg:col-span-6 lg:-mt-6">
              {/* Spinning 3D Nexa Mind AI Logo */}
              <div className="relative -mt-2 flex h-[220px] w-full items-center justify-center sm:h-[250px]">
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

              {/* Book Appointment Card */}
              <form
                onSubmit={handleBookAppointment}
                className="mt-2 flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition-colors duration-300 hover:border-[var(--border-strong)]"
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
                    <div className="mt-3 space-y-2.5">
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="relative flex items-center">
                          <input
                            type="text"
                            inputMode="numeric"
                            required
                            maxLength={10}
                            value={apptDate}
                            onChange={(e) => setApptDate(formatMmDdYyyy(e.target.value))}
                            placeholder="MM/DD/YYYY"
                            aria-label="Appointment date in MM/DD/YYYY format"
                            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] py-2 pl-3 pr-8 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[#B08D57] focus:outline-none"
                          />
                          <input
                            ref={datePickerRef}
                            type="date"
                            tabIndex={-1}
                            aria-hidden="true"
                            value={mmDdYyyyToIso(apptDate)}
                            onChange={(e) => {
                              const formatted = isoToMmDdYyyy(e.target.value);
                              if (formatted) {
                                setApptDate(formatted);
                                setApptError(null);
                              }
                            }}
                            className="pointer-events-none absolute right-2 h-0 w-0 opacity-0"
                          />
                          <button
                            type="button"
                            onClick={openCalendarPicker}
                            aria-label="Open calendar date picker"
                            className="absolute right-2 flex h-6 w-6 items-center justify-center text-[#B08D57] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
                          >
                            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <select
                          value={apptCountry}
                          required
                          onChange={(e) => setApptCountry(e.target.value)}
                          aria-label="Client country"
                          className="w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2.5 py-2 text-xs text-[var(--text-primary)] focus:border-[#B08D57] focus:outline-none"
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

                      <div className="grid grid-cols-2 gap-2.5">
                        <select
                          value={apptTimezone}
                          onChange={(e) => setApptTimezone(e.target.value)}
                          aria-label="Client timezone"
                          className="w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2.5 py-2 text-xs text-[var(--text-primary)] focus:border-[#B08D57] focus:outline-none"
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
                          className="w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2.5 py-2 text-xs text-[var(--text-primary)] focus:border-[#B08D57] focus:outline-none"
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
                        className="w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[#B08D57] focus:outline-none"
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
                    className="group mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E3F32] px-5 py-2.5 text-xs font-medium tracking-[0.08em] text-[#F7F5F0] uppercase transition-colors duration-200 hover:bg-[var(--accent-emerald-hover)] disabled:opacity-60 cursor-pointer"
                  >
                    <span>
                      {apptSubmitting ? 'Booking…' : 'Book Appointment'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                )}
              </form>

              {/* Start Your Project Button (Navigates to Start a Project / Scope Builder Drawer) */}
              <button
                type="button"
                onClick={onOpenDrawer}
                className="group mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#B08D57]/60 bg-[var(--bg-surface)] px-5 py-3 text-xs font-semibold tracking-[0.08em] text-[var(--text-primary)] uppercase transition-colors duration-200 hover:border-[#B08D57] hover:bg-[#1E3F32] hover:text-[#F7F5F0] cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#B08D57] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
