import { useEffect, useRef, useState } from 'react';
import { NexamindLogo } from './NexamindLogo';

interface IntroPreloaderProps {
  onComplete: () => void;
}

export function IntroPreloader({ onComplete }: IntroPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'counting' | 'docking' | 'done'>('counting');
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const finishSequence = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setProgress(100);
    setPhase('docking');
    window.setTimeout(() => {
      setPhase('done');
      onCompleteRef.current();
    }, 950);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      queueMicrotask(() => {
        setPhase('done');
        onCompleteRef.current();
      });
      return;
    }

    const duration = 1650;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      if (completedRef.current) return;
      const t = Math.min(1, (now - start) / duration);
      // easeInOutCubic matching Planet Jumping
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finishSequence();
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  if (phase === 'done') return null;

  const isDocking = phase === 'docking';

  return (
    <div
      aria-label="Loading Nexamind Studio"
      className={`fixed inset-0 z-50 overflow-hidden bg-[#121A17] text-[#F7F5F0] transition-opacity duration-700 ease-out ${
        isDocking ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle architectural concentric orbit hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[340px] w-[340px] rounded-full border border-[#F7F5F0]/8 sm:h-[460px] sm:w-[460px]" />
        <div className="absolute h-[220px] w-[220px] rounded-full border border-[#B08D57]/20" />
      </div>

      {/* Floating Logo: center -> docks toward top-left header */}
      <div
        className={`fixed z-20 flex items-center gap-3 transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isDocking
            ? 'left-6 top-4 translate-x-0 translate-y-0 scale-75 sm:left-8'
            : 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-100'
        }`}
      >
        <NexamindLogo className="h-12 w-12 text-[#8DB89B]" />
        <span className="font-editorial text-2xl font-medium tracking-[-0.02em] text-[#F7F5F0]">
          Nexa Mind AI
        </span>
      </div>

      {/* Bottom-center editorial counter */}
      <div
        aria-live="polite"
        className={`fixed bottom-8 left-1/2 flex -translate-x-1/2 items-end gap-1 leading-none ${
          isDocking ? 'animate-pj-count-out' : ''
        }`}
      >
        <span className="font-editorial text-6xl font-normal tabular-nums tracking-[-0.02em] text-[#F7F5F0] sm:text-7xl">
          {progress}
        </span>
        <span className="pb-2 text-lg font-normal text-[#B08D57]">%</span>
      </div>

      <button
        type="button"
        onClick={finishSequence}
        className="fixed bottom-8 right-6 rounded-full border border-[#F7F5F0]/20 px-4 py-1.5 text-[11px] tracking-[0.14em] text-[#F7F5F0]/70 uppercase transition-colors duration-200 hover:border-[#B08D57] hover:text-[#F7F5F0] sm:right-8 cursor-pointer"
      >
        Skip
      </button>
    </div>
  );
}
