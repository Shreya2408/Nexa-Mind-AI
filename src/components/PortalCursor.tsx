import { useEffect, useRef, useState } from 'react';

export function PortalCursor() {
  const orbitRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduced) return;

    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let orbitX = pointerX;
    let orbitY = pointerY;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest('[data-portal-cursor]');
      const nextLabel = target?.getAttribute('data-portal-cursor') ?? null;
      setLabel(nextLabel);
    };

    const onMouseLeave = () => {
      setVisible(false);
      setLabel(null);
    };

    const loop = () => {
      orbitX += (pointerX - orbitX) * 0.18;
      orbitY += (pointerY - orbitY) * 0.18;

      if (orbitRef.current) {
        orbitRef.current.style.transform = `translate3d(${orbitX}px, ${orbitY}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  if (!visible) return null;

  const isActive = Boolean(label);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 hidden md:block">
      <div ref={orbitRef} className="fixed left-0 top-0 will-change-transform">
        <div
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isActive
              ? 'h-14 w-14 border-[#B08D57] bg-[#1E3F32]/25 backdrop-blur-[2px]'
              : 'h-8 w-8 border-[var(--text-primary)]/35 bg-transparent'
          }`}
        />
        {label && (
          <span className="mt-2 block -translate-x-1/2 text-center text-[10px] font-semibold tracking-[0.16em] text-[var(--text-primary)] uppercase">
            {label}
          </span>
        )}
      </div>

      <div ref={dotRef} className="fixed left-0 top-0 will-change-transform">
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-200 ${
            isActive ? 'h-2.5 w-2.5 bg-[#B08D57]' : 'h-1.5 w-1.5 bg-[var(--text-primary)]'
          }`}
        />
      </div>
    </div>
  );
}
