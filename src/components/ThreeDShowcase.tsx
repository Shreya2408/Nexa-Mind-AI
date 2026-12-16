import { Suspense, lazy } from 'react';
import { Check, Plus, Sparkles } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const WebGLShaderCanvas = lazy(() =>
  import('./WebGLShaderCanvas').then((m) => ({ default: m.WebGLShaderCanvas }))
);

interface ThreeDShowcaseProps {
  is3DScoped: boolean;
  onToggle3DScope: () => void;
}

export function ThreeDShowcase({
  is3DScoped,
  onToggle3DScope,
}: ThreeDShowcaseProps) {
  const { ref: sectionRef, inView } = useInView(0.1);

  return (
    <section
      id="showcase-3d"
      ref={sectionRef}
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 transition-colors duration-300 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Asymmetric Split Header */}
        <div className="grid gap-8 border-b border-[var(--border-hairline)] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="micro-label text-[#B08D57]">
              02 / Live 3D Website Showcase
            </p>
            <h2
              className={`font-editorial mt-3 text-4xl font-medium leading-[1.04] text-[var(--text-primary)] sm:text-[48px] ${
                inView ? 'animate-pj-title' : 'opacity-0'
              }`}
            >
              Custom WebGL GLSL shaders &amp; spring-physics 3D websites.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Nexamind builds interactive 3D websites engineered for real devices:
              DPR capped at 2, single-pass GLSL Fresnel lighting and film grain,
              96 instanced orbital nodes, and drag-and-click spring physics.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onToggle3DScope}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-medium transition-colors duration-300 cursor-pointer ${
                  is3DScoped
                    ? 'border-[#B08D57] bg-[#1E3F32] text-[#F7F5F0]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {is3DScoped ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
                    <span>3D Web Build Added to Scope</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
                    <span>Add 3D Website to Scope</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Live Interactive 3D Viewport Frame */}
        <div className="mt-10 border border-[var(--border-hairline)] bg-[#0E1512]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F7F5F0]/15 bg-[#121A17] px-4 py-3 text-xs text-[#F7F5F0]">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
              <span className="micro-label text-[#F7F5F0]">
                Nexamind Three.js GLSL Shader Engine
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#B08D57]">
              Drag to orbit · Click to trigger spring pulse
            </span>
          </div>

          <div
            data-portal-cursor="Orbit"
            className="relative h-[480px] w-full overflow-hidden sm:h-[560px]"
          >
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center bg-[#121A17] font-mono text-xs tracking-[0.12em] text-[#B08D57] uppercase">
                  Initializing WebGL Shader Pipeline…
                </div>
              }
            >
              <WebGLShaderCanvas />
            </Suspense>
          </div>
        </div>

        {/* Asymmetric Technical Spec Strip */}
        <div className="mt-6 grid border border-[var(--border-hairline)] bg-[var(--bg-primary)] transition-colors duration-300 md:grid-cols-12">
          <div className="border-b border-[var(--border-hairline)] p-6 md:col-span-4 md:border-b-0 md:border-r">
            <span className="micro-label text-[#B08D57]">Performance Guardrails</span>
            <h3 className="font-editorial mt-2 text-2xl font-medium text-[var(--text-primary)]">
              DPR ≤ 2, zero shadow maps &amp; instanced geometry
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              WebGL pixel ratio is capped at 2 (
              <code className="font-mono text-[var(--text-primary)]">
                Math.min(devicePixelRatio, 2)
              </code>
              ), hardware antialiasing is disabled during custom shader
              compositing, and orbital nodes render in one{' '}
              <code className="font-mono text-[var(--text-primary)]">InstancedMesh</code>{' '}
              draw call.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:col-span-8">
            <div className="border-b border-[var(--border-hairline)] p-6 sm:border-b-0 sm:border-r">
              <span className="font-mono text-xs font-semibold text-[#B08D57]">
                SHADER / 01
              </span>
              <div className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                Custom GLSL Vertex &amp; Fragment Pipeline
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                Multi-harmonic vertex displacement, Fresnel rim lighting, and
                subtle single-pass film grain in one draw call.
              </p>
            </div>

            <div className="p-6">
              <span className="font-mono text-xs font-semibold text-[#B08D57]">
                PHYSICS / 02
              </span>
              <div className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                Procedural Spring-Damper Motion
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                2nd-order stiffness and damping react organically to pointer
                hover, orbit dragging, and click shockwave impulses.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
