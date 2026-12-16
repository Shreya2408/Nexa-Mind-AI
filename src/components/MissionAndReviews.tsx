import { Star } from 'lucide-react';
import { CLIENT_REVIEWS, MISSION } from '../data/nexamindData';
import { useInView } from '../hooks/useInView';

export function MissionAndReviews() {
  const { ref: sectionRef, inView } = useInView(0.12);

  return (
    <section
      id="mission"
      ref={sectionRef}
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 transition-colors duration-300 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Our Mission — Asymmetric Editorial Split */}
        <div className="grid gap-8 border-b border-[var(--border-hairline)] pb-16 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="micro-label text-[#B08D57]">Our Mission</p>
            <h2
              className={`font-editorial mt-3 text-4xl font-medium leading-[1.06] text-[var(--text-primary)] sm:text-[44px] ${
                inView ? 'animate-pj-title' : 'opacity-0'
              }`}
            >
              Built for small teams that move fast.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <p className="font-editorial text-2xl font-normal leading-snug text-[var(--text-primary)] sm:text-[28px]">
              {MISSION.headline}
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {MISSION.body}
            </p>
          </div>
        </div>

        {/* 3 Positive 5-Star Client Reviews */}
        <div className="pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="micro-label text-[#B08D57]">Client Reviews</p>
              <h3 className="font-editorial mt-2 text-3xl font-medium text-[var(--text-primary)] sm:text-[38px]">
                Verified 5-star outcomes.
              </h3>
            </div>
            <span className="font-mono text-xs text-[var(--text-secondary)]">
              5.0 / 5.0 · Direct Client Handovers
            </span>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {CLIENT_REVIEWS.map((review, idx) => (
              <article
                key={review.id}
                style={inView ? { animationDelay: `${0.1 + idx * 0.1}s` } : undefined}
                className={`flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-7 transition-colors duration-300 hover:border-[var(--border-strong)] ${
                  inView ? 'animate-pj-fact' : 'opacity-0'
                }`}
              >
                <div>
                  <div
                    className="flex items-center gap-1"
                    aria-label="5 out of 5 stars"
                  >
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star
                        key={star}
                        className="h-3.5 w-3.5 fill-[#B08D57] text-[#B08D57]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-primary)]">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
                  <div className="text-xs font-semibold text-[var(--text-primary)]">
                    {review.author}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                    {review.role}
                  </div>
                  <div className="mt-2 font-mono text-[10px] tracking-[0.08em] text-[#B08D57] uppercase">
                    {review.scope}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
