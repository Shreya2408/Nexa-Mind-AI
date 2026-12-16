import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND } from '../data/nexamindData';

interface HeroSectionProps {
  introReady: boolean;
  onOpenDrawer: () => void;
  onQuickAddService: (id: string) => void;
}

interface PortalWorld {
  id: 'websites' | 'automation' | 'portals3d' | 'launch';
  number: string;
  label: string;
  title: string;
  nextNumber: string;
  nextName: string;
  serviceId: string;
  summary: string;
  portalTag: string;
  portalMetric: string;
  portalPreviewLines: string[];
  facts: Array<[string, string]>;
}

const WORLDS: PortalWorld[] = [
  {
    id: 'websites',
    number: '[01]',
    label: 'Websites',
    title: 'WEBSITES',
    nextNumber: '[02]',
    nextName: 'Automation',
    serviceId: '3d-website-development',
    summary:
      'Custom-coded local service, landing, and corporate B2B websites built for speed and direct inquiries.',
    portalTag: 'Next Orbit · Business Automation',
    portalMetric: 'WhatsApp + CRM Sync < 1.4s',
    portalPreviewLines: [
      '01 · Lead submits clinic booking form',
      '02 · WhatsApp API confirms slot automatically',
      '03 · Calendar & ERP deal stage updated',
    ],
    facts: [
      ['Best For:', 'Plumbing, Carpentry, Roofing, Landscaping, Kitchen remodeling, HVAC, and Laundry.'],
      ['Deliverables:', '3–14 responsive pages, Google Maps, click-to-WhatsApp & SEO.'],
      ['Turnaround:', '1–2 days for landing pages · 2–4 days for multi-page sites.'],
      ['Guarantee:', 'Tell us what you want to build — we build it for you.'],
    ],
  },
  {
    id: 'automation',
    number: '[02]',
    label: 'Automation',
    title: 'AUTOMATION',
    nextNumber: '[03]',
    nextName: '3D WebGL',
    serviceId: 'business-automation',
    summary:
      'Small-scale business processes, WhatsApp Business API, email sequences, and ERP/CRM pipeline sync.',
    portalTag: 'Next Orbit · 3D Spatial Web',
    portalMetric: 'WebGL GLSL · 60 FPS · DPR ≤ 2',
    portalPreviewLines: [
      '01 · Custom GLSL shaders & Fresnel lighting',
      '02 · Procedural spring-damper physics',
      '03 · 96 instanced orbital nodes (1 draw call)',
    ],
    facts: [
      ['Best For:', 'Plumbing, Carpentry, Roofing, Landscaping, Kitchen remodeling, HVAC, and Laundry.'],
      ['Channels:', 'Official WhatsApp Business API, email drips, and booking deposits.'],
      ['Systems:', 'Custom ERP/CRM pipelines, lead routing, and invoice triggers.'],
      ['Response:', 'Instant 1.4-second follow-up on every inbound inquiry.'],
    ],
  },
  {
    id: 'portals3d',
    number: '[03]',
    label: '3D WebGL',
    title: '3D WEBGL',
    nextNumber: '[04]',
    nextName: 'Launch',
    serviceId: '3d-website-development',
    summary:
      'Interactive 3D websites using Three.js GLSL shaders, instanced geometry, and physics-driven motion.',
    portalTag: 'Next Orbit · Domain & SSL',
    portalMetric: 'TLS 1.3 · Core Web Vitals 99',
    portalPreviewLines: [
      '01 · Domain check & clean DNS migration',
      '02 · Edge cloud hosting & automated SSL',
      '03 · UX & mobile speed remediation audit',
    ],
    facts: [
      ['Best For:', 'Plumbing, Carpentry, Roofing, Landscaping, Kitchen remodeling, HVAC, and Laundry.'],
      ['Technology:', 'Three.js GLSL shaders, InstancedMesh, and spring physics.'],
      ['Guardrails:', 'DPR capped at 2, zero heavy shadow maps, full touch support.'],
      ['Live Demo:', 'Scroll down to inspect the interactive WebGL GLSL Shader Lab.'],
    ],
  },
  {
    id: 'launch',
    number: '[04]',
    label: 'Launch & SSL',
    title: 'LAUNCH',
    nextNumber: '[01]',
    nextName: 'Websites',
    serviceId: 'industry-solutions',
    summary:
      'UI/UX audits, domain registration, DNS routing, fast cloud hosting, and SSL security handover.',
    portalTag: 'Next Orbit · Custom Websites',
    portalMetric: '3–7 Page & B2B Builds',
    portalPreviewLines: [
      '01 · Editorial layout & custom typography',
      '02 · Hairline architecture & clean forms',
      '03 · Direct WhatsApp & calendar routing',
    ],
    facts: [
      ['Best For:', 'Plumbing, Carpentry, Roofing, Landscaping, Kitchen remodeling, HVAC, and Laundry.'],
      ['Foundation:', 'SPF/DKIM/DMARC records, edge CDN, and automatic TLS 1.3 SSL.'],
      ['Audit Scope:', 'Desktop + 375px mobile usability and Core Web Vitals fixes.'],
      ['Contact:', BRAND.email],
    ],
  },
];

export function HeroSection({
  introReady,
  onOpenDrawer,
  onQuickAddService,
}: HeroSectionProps) {
  const [worldIndex, setWorldIndex] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [revealKey, setRevealKey] = useState(0);

  const heroRef = useRef<HTMLElement | null>(null);
  const portalCardRef = useRef<HTMLButtonElement | null>(null);
  const targetTiltRef = useRef({ x: 0, y: 0 });
  const currentTiltRef = useRef({ x: 0, y: 0 });

  const world = WORLDS[worldIndex];

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    const loop = () => {
      const cur = currentTiltRef.current;
      const tgt = targetTiltRef.current;
      cur.x += (tgt.x - cur.x) * 0.085;
      cur.y += (tgt.y - cur.y) * 0.085;

      if (portalCardRef.current) {
        portalCardRef.current.style.transform = `perspective(920px) rotateX(${cur.x.toFixed(
          2
        )}deg) rotateY(${cur.y.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch' || isJumping) return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetTiltRef.current = {
      x: ny * -14,
      y: nx * 16,
    };
  };

  const handlePointerLeave = () => {
    targetTiltRef.current = { x: 0, y: 0 };
  };

  const jumpToWorld = (nextIdx: number) => {
    if (isJumping || nextIdx === worldIndex) return;
    setIsJumping(true);
    targetTiltRef.current = { x: 0, y: 0 };

    window.setTimeout(() => {
      setWorldIndex(nextIdx);
      setRevealKey((k) => k + 1);
      window.setTimeout(() => {
        setIsJumping(false);
      }, 340);
    }, 300);
  };

  const handlePortalJump = () => {
    jumpToWorld((worldIndex + 1) % WORLDS.length);
  };

  return (
    <section
      id="orbit-portal"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[calc(100vh-73px)] flex-col justify-between overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] py-10 transition-colors duration-300 lg:py-14"
    >
      <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between gap-10 px-5 sm:px-8">
        {/* Top / Middle Spatial Stage */}
        <div
          className={`grid flex-1 items-center gap-10 lg:grid-cols-12 transition-all duration-500 ${
            introReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Left Orbital Chapter Rail */}
          <aside
            aria-label="Nexamind capabilities"
            className="flex flex-wrap gap-4 lg:col-span-3 lg:flex-col lg:gap-3"
          >
            <span className="micro-label w-full text-[#B08D57]">
              Orbit Selection
            </span>
            {WORLDS.map((item, idx) => {
              const active = idx === worldIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToWorld(idx)}
                  className={`flex items-center gap-2.5 text-left transition-all duration-300 cursor-pointer ${
                    active
                      ? 'text-base font-semibold text-[var(--text-primary)]'
                      : 'text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active ? (
                    <span
                      key={`dot-${revealKey}`}
                      className="animate-pj-dot h-3.5 w-3.5 shrink-0 rounded-full bg-[#1E3F32] ring-2 ring-[#B08D57]/60"
                    />
                  ) : (
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--border-hairline)]" />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </aside>

          {/* Center 3D Tilting Rounded Portal Window */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div
              key={`heading-${revealKey}`}
              className="animate-pj-fact mb-3 flex w-full max-w-[330px] items-center justify-between text-xs text-[var(--text-secondary)]"
            >
              <span>Next Portal:</span>
              <span>
                <span className="font-mono text-[#B08D57]">{world.nextNumber}</span>{' '}
                <strong className="font-semibold text-[var(--text-primary)]">
                  {world.nextName}
                </strong>
              </span>
            </div>

            <button
              ref={portalCardRef}
              key={`portal-${revealKey}`}
              type="button"
              onClick={handlePortalJump}
              data-portal-cursor="Enter"
              aria-label={`Jump to ${world.nextName}`}
              className={`animate-pj-portal group relative flex aspect-[320/355] w-full max-w-[330px] flex-col justify-between overflow-hidden rounded-[76px] border border-[#B08D57]/55 bg-[#121A17] p-7 text-left text-[#F7F5F0] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
                isJumping ? 'scale-105 opacity-30 blur-[3px]' : 'scale-100 opacity-100'
              }`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(30,63,50,0.75),transparent_65%)]"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.12em] text-[#B08D57] uppercase">
                  {world.number}
                </span>
                <span className="rounded-full border border-[#F7F5F0]/20 px-2.5 py-0.5 text-[10px] tracking-[0.12em] text-[#F7F5F0]/80 uppercase">
                  Click to Jump
                </span>
              </div>

              <div className="relative z-10 my-auto space-y-2.5 py-4">
                <div className="text-[11px] tracking-[0.12em] text-[#B08D57] uppercase">
                  {world.portalTag}
                </div>
                <div className="font-editorial text-2xl font-medium leading-tight text-[#F7F5F0]">
                  {world.portalMetric}
                </div>
                <div className="space-y-1.5 border-t border-[#F7F5F0]/15 pt-3">
                  {world.portalPreviewLines.map((line) => (
                    <div
                      key={line}
                      className="text-[11px] leading-relaxed text-[#F7F5F0]/75"
                    >
                      {line}
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-[#F7F5F0]/15 pt-3 text-[11px] text-[#F7F5F0]/80">
                <span>Nexamind Studio</span>
                <span className="inline-flex items-center gap-1 text-[#B08D57]">
                  <span>Enter {world.nextName}</span>
                  <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          </div>

          {/* Right Minimal Editorial Summary + CTAs */}
          <div className="flex flex-col items-start lg:col-span-4">
            <p className="micro-label text-[#B08D57]">
              Web Architecture · 3D · Automation
            </p>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-primary)]">
              {world.summary}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              We build business processes, automated workflows for small-scale
              businesses, and custom 3D websites.{' '}
              <span className="text-[var(--text-primary)]">{BRAND.tagline}</span>
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenDrawer}
                className="group inline-flex items-center gap-2 rounded-full border border-[#B08D57]/40 bg-[#1E3F32] px-6 py-3 text-xs font-medium text-[#F7F5F0] transition-colors duration-300 hover:bg-[var(--accent-emerald-hover)] cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onQuickAddService(world.serviceId)}
                className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--border-strong)] cursor-pointer"
              >
                + Scope {world.label}
              </button>

              <a
                href="#showcase-3d"
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] underline decoration-[#B08D57] underline-offset-4 hover:text-[var(--text-primary)]"
              >
                <span>Inspect 3D Shader Lab</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Planet-Jumping Content Band: Editorial Title + 4 Staggered Fact Rows */}
        <div
          className={`grid items-end gap-8 border-t border-[var(--border-hairline)] pt-8 lg:grid-cols-12 transition-all duration-300 ${
            isJumping ? 'opacity-25 blur-[4px]' : 'opacity-100 blur-0'
          }`}
        >
          <div className="min-w-0 lg:col-span-5">
            <h2
              key={`title-${revealKey}`}
              className="animate-pj-title font-editorial text-[42px] font-normal leading-[0.9] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[56px] lg:text-[64px] xl:text-[74px]"
            >
              {world.title}
            </h2>
          </div>

          <dl className="min-w-0 lg:col-span-7">
            {world.facts.map(([term, desc], i) => (
              <div
                key={`${revealKey}-${term}`}
                style={{ animationDelay: `${0.12 + i * 0.1}s` }}
                className="animate-pj-fact grid grid-cols-[105px_1fr] gap-4 border-b border-[var(--border-hairline)] py-2.5 text-xs last:border-b-0 sm:grid-cols-[125px_1fr]"
              >
                <dt className="font-semibold text-[var(--text-primary)]">{term}</dt>
                <dd className="text-[var(--text-secondary)]">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
