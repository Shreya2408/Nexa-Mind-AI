import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Plus } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
} from '../data/nexamindData';
import { useInView } from '../hooks/useInView';

interface ServiceCatalogProps {
  selectedIds: string[];
  onToggleService: (id: string) => void;
  onOpenDrawer: () => void;
}

export function ServiceCatalog({
  selectedIds,
  onToggleService,
  onOpenDrawer,
}: ServiceCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<'All Services' | ServiceCategory>(
    'All Services'
  );
  const [expandedIds, setExpandedIds] = useState<string[]>([
    'local-service-sites',
    'erp-crm-automation',
  ]);
  const { ref: sectionRef, inView } = useInView(0.08);

  const filteredServices =
    activeCategory === 'All Services'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  const toggleDeliverables = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] py-20 transition-colors duration-300 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1360px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Sticky Left Sidebar (4 cols) */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
          <p className="micro-label text-[#B08D57]">01 / Service Catalog</p>
          <h2
            className={`font-editorial mt-3 text-4xl font-medium leading-[1.05] text-[var(--text-primary)] sm:text-[44px] ${
              inView ? 'animate-pj-title' : 'opacity-0'
            }`}
          >
            Ten scoped deliverables across web, 3D &amp; automation.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
            Filter by track, inspect exact deliverables, and add any combination
            to your project scope. Every engagement ships with documented
            architecture and direct handover.
          </p>

          {/* Category Filter Tabs */}
          <div
            className="mt-8 flex flex-col gap-2"
            role="tablist"
            aria-label="Filter services by category"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              const count =
                category === 'All Services'
                  ? SERVICES.length
                  : SERVICES.filter((s) => s.category === category).length;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`flex items-center justify-between border px-4 py-3 text-left text-sm transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'border-[var(--border-strong)] bg-[var(--bg-surface)] font-semibold text-[var(--text-primary)]'
                      : 'border-[var(--border-hairline)] bg-transparent font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                        isSelected ? 'bg-[#B08D57]' : 'bg-[var(--border-hairline)]'
                      }`}
                    />
                    {category}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Scope Summary Box */}
          <div className="mt-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition-colors duration-300">
            <div className="flex items-center justify-between">
              <span className="micro-label text-[var(--text-secondary)]">
                Selected Scope
              </span>
              <span className="font-mono text-xs font-semibold text-[#B08D57]">
                {selectedIds.length} {selectedIds.length === 1 ? 'module' : 'modules'}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              {selectedIds.length === 0
                ? 'Select one or more services on the right to assemble your custom quote.'
                : 'Ready to review deliverables, check domain availability, and submit your brief.'}
            </p>
            <button
              type="button"
              onClick={onOpenDrawer}
              className="group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#B08D57]/40 bg-[#1E3F32] px-5 py-2.5 text-xs font-medium text-[#F7F5F0] transition-colors duration-300 hover:bg-[var(--accent-emerald-hover)] cursor-pointer"
            >
              <span>Open Scope Builder</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </aside>

        {/* Scrolling Right Editorial List (8 cols) */}
        <div className="space-y-5 lg:col-span-8">
          {filteredServices.map((service) => {
            const isAdded = selectedIds.includes(service.id);
            const isExpanded = expandedIds.includes(service.id);

            return (
              <article
                key={service.id}
                className={`border bg-[var(--bg-surface)] p-6 transition-colors duration-300 sm:p-8 ${
                  isAdded
                    ? 'border-[#B08D57]'
                    : 'border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-[#B08D57]">
                        {service.number}
                      </span>
                      <span
                        className="h-3 w-px bg-[var(--border-hairline)]"
                        aria-hidden="true"
                      />
                      <span className="micro-label text-[var(--text-secondary)]">
                        {service.category}
                      </span>
                      <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                        {service.timeline}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-3 text-[28px] font-medium leading-tight text-[var(--text-primary)] sm:text-[32px]">
                      {service.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleService(service.id)}
                    aria-pressed={isAdded}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 cursor-pointer ${
                      isAdded
                        ? 'border-[#B08D57] bg-[#1E3F32] text-[#F7F5F0]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
                        <span>Added to Scope</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add to Scope</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {service.summary}
                </p>

                <div className="mt-5 border-t border-[var(--border-hairline)] pt-4 text-xs">
                  <span className="font-semibold text-[var(--text-primary)]">
                    Best For:{' '}
                  </span>
                  <span className="text-[var(--text-secondary)]">{service.bestFor}</span>
                </div>

                {/* Expandable Deliverables Accordion */}
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => toggleDeliverables(service.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#B08D57] transition-colors duration-200 hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <span>
                      {isExpanded ? 'Hide Deliverables' : 'Inspect Concrete Deliverables'} (
                      {service.deliverables.length})
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isExpanded && (
                    <ul className="mt-3.5 grid gap-2 border-l-2 border-[#B08D57] bg-[var(--bg-subtle)] py-3 pl-4 pr-3 text-xs text-[var(--text-primary)] sm:grid-cols-2">
                      {service.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-start gap-2 leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B08D57]"
                          />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
