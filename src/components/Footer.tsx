import { Mail } from 'lucide-react';
import { BRAND } from '../data/nexamindData';
import { NexamindLogo } from './NexamindLogo';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-[var(--bg-primary)] py-14 text-[var(--text-primary)] transition-colors duration-300">
      <div className="mx-auto grid max-w-[1360px] gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <NexamindLogo className="h-9 w-9 text-[#5A8C6E]" />
            <div className="font-editorial text-3xl font-semibold tracking-[-0.02em]">
              Nexa Mind AI
            </div>
          </div>
          <p className="mt-3 max-w-sm text-xs leading-relaxed text-[var(--text-secondary)]">
            Web design, interactive 3D websites, and small-scale business
            process, workflow, and ERP/CRM automation. Tell us what you want to
            build — we build it for you.
          </p>
          <a
            href={`mailto:${BRAND.email}`}
            className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#B08D57] hover:underline"
          >
            <Mail className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
            <span>{BRAND.email}</span>
          </a>
        </div>

        <div className="grid grid-cols-2 gap-8 text-xs sm:grid-cols-3 lg:col-span-7">
          <div>
            <div className="micro-label text-[var(--text-secondary)]">Sections</div>
            <ul className="mt-3 space-y-2 text-[var(--text-primary)]">
              <li>
                <a href="#pain-points" className="hover:text-[#B08D57]">
                  Business Challenges
                </a>
              </li>
              <li>
                <a href="#transformation" className="hover:text-[#B08D57]">
                  Manual to Automated
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#B08D57]">
                  Our Core Services
                </a>
              </li>
              <li>
                <a href="#mission" className="hover:text-[#B08D57]">
                  Mission &amp; Reviews
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="micro-label text-[var(--text-secondary)]">Capabilities</div>
            <ul className="mt-3 space-y-2 text-[var(--text-primary)]">
              <li>
                <a href="#scope-builder" className="hover:text-[#B08D57]">
                  Free Business Audit
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#B08D57]">
                  3D Websites &amp; Automation
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#B08D57]">
                  AI &amp; WhatsApp Systems
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <div className="micro-label text-[var(--text-secondary)]">
              Palette &amp; Build
            </div>
            <p className="mt-3 leading-relaxed text-[var(--text-secondary)]">
              Imperial Stone &amp; Forest · Light &amp; Dark editorial architecture.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1360px] flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] px-5 pt-6 text-[11px] text-[var(--text-secondary)] sm:px-8">
        <span>
          © {CURRENT_YEAR} {BRAND.name}. Built to specification.
        </span>
        <span>{BRAND.email}</span>
      </div>
    </footer>
  );
}
