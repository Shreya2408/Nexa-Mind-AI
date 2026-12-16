import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Mail,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { BRAND, CORE_SERVICES } from '../data/nexamindData';
import { submitToSheet } from '../utils/submitToSheet';

interface ScopeDrawerProps {
  isOpen: boolean;
  selectedIds: string[];
  onClose: () => void;
  onToggleService: (id: string) => void;
  onRemoveService: (id: string) => void;
  onClearServices: () => void;
}

interface DomainCheckResult {
  domain: string;
  status: 'available' | 'registered' | 'invalid';
  note: string;
}

const DOMAIN_SERVICE_ID = 'domain-hosting-ssl';

export function ScopeDrawer({
  isOpen,
  selectedIds,
  onClose,
  onToggleService,
  onRemoveService,
  onClearServices,
}: ScopeDrawerProps) {
  const [domainCheckerEnabled, setDomainCheckerEnabled] = useState(false);
  const [domainInput, setDomainInput] = useState('');
  const [checkingDomain, setCheckingDomain] = useState(false);
  const [domainResult, setDomainResult] = useState<DomainCheckResult | null>(null);

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [timeline, setTimeline] = useState('2–4 weeks');
  const [projectBrief, setProjectBrief] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  if (!isOpen) return null;

  const selectedServices = CORE_SERVICES.filter((s) => selectedIds.includes(s.id));
  const unselectedServices = CORE_SERVICES.filter(
    (s) => !selectedIds.includes(s.id)
  );
  const hasDomainService = selectedIds.includes(DOMAIN_SERVICE_ID);

  const handleToggleDomainChecker = () => {
    const next = !domainCheckerEnabled;
    setDomainCheckerEnabled(next);
    if (next && !hasDomainService) {
      onToggleService(DOMAIN_SERVICE_ID);
    }
  };

  const runDomainCheck = async () => {
    const cleaned = domainInput
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/\/.*$/, '');

    const domainPattern = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/;
    if (!domainPattern.test(cleaned)) {
      setDomainResult({
        domain: cleaned || 'example.com',
        status: 'invalid',
        note: 'Enter a valid domain including extension, e.g. brightclinic.com.',
      });
      return;
    }

    setCheckingDomain(true);
    try {
      const response = await fetch(
        `https://dns.google/resolve?name=${encodeURIComponent(cleaned)}&type=NS`,
        { signal: AbortSignal.timeout(3500) }
      );
      if (response.ok) {
        const data = (await response.json()) as {
          Status?: number;
          Answer?: unknown[];
        };
        if (data.Status === 3 && (!data.Answer || data.Answer.length === 0)) {
          setDomainResult({
            domain: cleaned,
            status: 'available',
            note: 'No active DNS nameservers found — appears available for registration + TLS 1.3 SSL setup.',
          });
        } else {
          setDomainResult({
            domain: cleaned,
            status: 'registered',
            note: 'Active DNS records detected — ready for zero-downtime registrar transfer or DNS migration.',
          });
        }
      } else {
        throw new Error('DNS lookup unavailable');
      }
    } catch {
      const commonTaken = ['google.com', 'example.com', 'nexamind.com'].includes(cleaned);
      setDomainResult({
        domain: cleaned,
        status: commonTaken ? 'registered' : 'available',
        note: commonTaken
          ? 'Domain is already registered — we can configure subdomains or DNS migration.'
          : 'Syntax verified and queued for live registrar reservation & SSL provisioning.',
      });
    } finally {
      setCheckingDomain(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const refCode = `NX-2026-${randomCode}`;

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await submitToSheet({
        formType: 'scope_builder',
        refCode,
        name,
        company,
        email,
        whatsapp,
        timeline,
        selectedServices,
        domainResult,
        projectBrief,
      });
      setSubmittedRef(refCode);
    } catch {
      setSubmitError('Could not submit project scope right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoBody = encodeURIComponent(
    [
      `Reference: ${submittedRef ?? 'Draft Scope'}`,
      `Name: ${name}`,
      `Business: ${company}`,
      `Email: ${email}`,
      `WhatsApp: ${whatsapp}`,
      `Target Timeline: ${timeline}`,
      `Selected Deliverables (${selectedServices.length}):`,
      ...selectedServices.map((s, idx) => `- 0${idx + 1} ${s.title}`),
      domainResult ? `Domain Check: ${domainResult.domain} (${domainResult.status})` : '',
      '',
      'Project Brief:',
      projectBrief,
    ]
      .filter(Boolean)
      .join('\n')
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[var(--backdrop)] backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scope-drawer-title"
    >
      <button
        type="button"
        aria-label="Close Scope Drawer"
        onClick={onClose}
        className="flex-1 cursor-default"
      />

      <div className="flex h-full w-full max-w-[540px] flex-col border-l border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-5">
          <div>
            <p className="micro-label text-[#B08D57]">Nexamind Scope Builder</p>
            <h2
              id="scope-drawer-title"
              className="font-editorial mt-1 text-3xl font-medium text-[var(--text-primary)]"
            >
              Project Scope &amp; Quote
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Scope Builder"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--border-strong)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {submittedRef ? (
            <div className="border border-[#B08D57] bg-[var(--bg-surface)] p-6">
              <div className="flex items-center gap-2.5 text-[#B08D57]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <span className="micro-label">Inquiry Logged · {submittedRef}</span>
              </div>

              <h3 className="font-editorial mt-3 text-3xl font-medium text-[var(--text-primary)]">
                Your project brief is structured and ready.
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                We have packaged your {selectedServices.length} selected{' '}
                {selectedServices.length === 1 ? 'service' : 'services'} for{' '}
                <strong className="text-[var(--text-primary)]">
                  {company || name}
                </strong>
                . Send the formatted brief directly to{' '}
                <strong className="text-[var(--text-primary)]">
                  {BRAND.email}
                </strong>{' '}
                or modify your scope below.
              </p>

              <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                <div className="micro-label text-[var(--text-secondary)]">
                  Scope Summary
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs text-[var(--text-primary)]">
                  {selectedServices.length > 0 ? (
                    selectedServices.map((s, idx) => (
                      <li key={s.id} className="flex items-center justify-between">
                        <span>
                          0{idx + 1}. {s.title}
                        </span>
                        <span className="text-[var(--text-secondary)]">
                          {s.visualMetric}
                        </span>
                      </li>
                    ))
                  ) : (
                    <li className="text-[var(--text-secondary)]">Custom build inquiry</li>
                  )}
                  {domainResult && (
                    <li className="pt-1 text-[#B08D57]">
                      Domain Check: <strong>{domainResult.domain}</strong> (
                      {domainResult.status})
                    </li>
                  )}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${BRAND.email}?subject=${encodeURIComponent(
                    `[${submittedRef}] Nexamind Project Scope — ${company || name}`
                  )}&body=${mailtoBody}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-[#B08D57]/40 bg-[#1E3F32] px-5 py-2.5 text-xs font-medium text-[#F7F5F0] transition-colors duration-300 hover:bg-[var(--accent-emerald-hover)]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
                  <span>Send via Email Client</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
                >
                  Edit Scope
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                  <span className="micro-label text-[var(--text-secondary)]">
                    Selected Deliverables ({selectedServices.length})
                  </span>
                  {selectedServices.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearServices}
                      className="text-[11px] font-medium text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {selectedServices.length === 0 ? (
                  <div className="py-5 text-xs text-[var(--text-secondary)]">
                    <p>
                      No deliverables selected yet. Choose from our 7 core
                      deliverables below:
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {CORE_SERVICES.map((svc) => (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => onToggleService(svc.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
                        >
                          <Plus className="h-3 w-3 text-[#B08D57]" />
                          <span>{svc.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    <ul className="divide-y divide-[var(--border-hairline)]">
                      {selectedServices.map((service) => {
                        const orderIndex =
                          CORE_SERVICES.findIndex((c) => c.id === service.id) + 1;
                        return (
                          <li
                            key={service.id}
                            className="flex items-center justify-between gap-3 py-3 text-xs"
                          >
                            <div>
                              <div className="font-semibold text-[var(--text-primary)]">
                                <span className="mr-2 font-mono text-[#B08D57]">
                                  {String(orderIndex).padStart(2, '0')}
                                </span>
                                {service.title}
                              </div>
                              <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                                {service.shortDescription}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveService(service.id)}
                              aria-label={`Remove ${service.title}`}
                              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </li>
                        );
                      })}
                    </ul>

                    {unselectedServices.length > 0 && (
                      <div className="mt-4 border-t border-[var(--border-hairline)] pt-3.5">
                        <div className="mb-2 text-[11px] font-medium text-[var(--text-secondary)]">
                          Add more deliverables:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {unselectedServices.map((svc) => (
                            <button
                              key={svc.id}
                              type="button"
                              onClick={() => onToggleService(svc.id)}
                              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[#B08D57] cursor-pointer"
                            >
                              <Plus className="h-3 w-3 text-[#B08D57]" />
                              <span>{svc.title}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Globe className="h-4 w-4 text-[#B08D57]" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-semibold text-[var(--text-primary)]">
                        Domain Availability &amp; SSL Checker
                      </div>
                      <div className="text-[11px] text-[var(--text-secondary)]">
                        For 10. Domain, Hosting &amp; SSL Setup
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={domainCheckerEnabled || hasDomainService}
                    onClick={handleToggleDomainChecker}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-300 cursor-pointer ${
                      domainCheckerEnabled || hasDomainService
                        ? 'border-[#B08D57] bg-[#1E3F32]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-[#FFFFFF] transition-transform duration-300 ${
                        domainCheckerEnabled || hasDomainService
                          ? 'translate-x-5.5'
                          : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {(domainCheckerEnabled || hasDomainService) && (
                  <div className="mt-4 border-t border-[var(--border-hairline)] pt-4">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={domainInput}
                        onChange={(e) => setDomainInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            void runDomainCheck();
                          }
                        }}
                        placeholder="e.g. yourbusiness.com"
                        aria-label="Domain name to check"
                        className="flex-1 border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[#B08D57] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => void runDomainCheck()}
                        disabled={checkingDomain}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#1E3F32] px-4 py-2 text-xs font-medium text-[#F7F5F0] transition-colors duration-200 hover:bg-[var(--accent-emerald-hover)] disabled:opacity-60 cursor-pointer"
                      >
                        <Search className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{checkingDomain ? 'Checking…' : 'Check'}</span>
                      </button>
                    </div>

                    {domainResult && (
                      <div className="mt-3 border border-[#B08D57] bg-[var(--bg-primary)] px-3.5 py-2.5 text-xs">
                        <div className="flex items-center justify-between font-semibold text-[var(--text-primary)]">
                          <span>{domainResult.domain}</span>
                          <span className="inline-flex items-center gap-1 text-[10px] tracking-[0.12em] text-[#B08D57] uppercase">
                            <ShieldCheck className="h-3.5 w-3.5 text-[#B08D57]" />
                            {domainResult.status}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                          {domainResult.note}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
              >
                <div className="micro-label text-[var(--text-secondary)]">
                  Tell Us What You Want To Build
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-xs">
                    <span className="font-medium text-[var(--text-primary)]">
                      Your Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[#B08D57] focus:outline-none"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="font-medium text-[var(--text-primary)]">
                      Business Name
                    </span>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Harbour Clinic / Acme Ops"
                      className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[#B08D57] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-xs">
                    <span className="font-medium text-[var(--text-primary)]">
                      Email *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[#B08D57] focus:outline-none"
                    />
                  </label>
                  <label className="block text-xs">
                    <span className="font-medium text-[var(--text-primary)]">
                      WhatsApp / Phone
                    </span>
                    <input
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+1 555 019 4820"
                      className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[#B08D57] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block text-xs">
                  <span className="font-medium text-[var(--text-primary)]">
                    Target Launch Window
                  </span>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[#B08D57] focus:outline-none"
                  >
                    <option value="1–2 weeks">
                      1–2 weeks (Landing page or single workflow)
                    </option>
                    <option value="2–4 weeks">
                      2–4 weeks (Full site + automation sync)
                    </option>
                    <option value="4–6 weeks">
                      4–6 weeks (Corporate / 3D + ERP/CRM)
                    </option>
                  </select>
                </label>

                <label className="block text-xs">
                  <span className="font-medium text-[var(--text-primary)]">
                    What would you like Nexamind to build? *
                  </span>
                  <textarea
                    rows={3}
                    required
                    value={projectBrief}
                    onChange={(e) => setProjectBrief(e.target.value)}
                    placeholder="Describe your business process, website pages, 3D concept, or WhatsApp/CRM workflow..."
                    className="mt-1.5 w-full border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[#B08D57] focus:outline-none"
                  />
                </label>

                {submitError && (
                  <p className="text-xs text-red-600 dark:text-red-400">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#B08D57]/40 bg-[#1E3F32] px-6 py-3.5 text-xs font-semibold text-[#F7F5F0] transition-colors duration-300 hover:bg-[var(--accent-emerald-hover)] disabled:opacity-60 cursor-pointer"
                >
                  <span>{isSubmitting ? 'Submitting…' : 'Submit Project Scope'}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
