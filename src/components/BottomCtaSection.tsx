import { ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

interface BottomCtaSectionProps {
  onOpenDrawer: () => void;
}

export function BottomCtaSection({ onOpenDrawer }: BottomCtaSectionProps) {
  const { ref: sectionRef, inView } = useInView(0.15);

  return (
    <section
      id="scope-builder"
      ref={sectionRef}
      className="border-b border-[var(--border-hairline)] bg-[#121A17] py-20 text-[#F7F5F0] lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border border-[#B08D57]/35 bg-[#17221E] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="micro-label text-[#B08D57]">
              Smarter Business. Brighter Future.
            </p>
            <h2
              className={`font-editorial mt-3 text-4xl font-medium leading-[1.05] text-[#F7F5F0] sm:text-[48px] ${
                inView ? 'animate-pj-title' : 'opacity-0'
              }`}
            >
              Ready to Transform Your Business?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A9B1AB] sm:text-base">
              Let&apos;s build something extraordinary together.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenDrawer}
            className="group inline-flex shrink-0 items-center gap-3 rounded-full border border-[#B08D57]/70 bg-[#1E3F32] px-7 py-3.5 text-xs font-medium tracking-[0.08em] text-[#F7F5F0] uppercase transition-colors duration-300 hover:bg-[#295242] cursor-pointer"
          >
            <span>Get Your Free Business Audit</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
