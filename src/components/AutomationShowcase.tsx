import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Database,
  Globe,
  MessageSquare,
} from 'lucide-react';
import { AUTOMATION_NODES } from '../data/nexamindData';
import { useInView } from '../hooks/useInView';

interface AutomationShowcaseProps {
  onOpenDrawerWithAutomation: () => void;
}

const NODE_ICONS = {
  capture: Globe,
  followup: MessageSquare,
  sync: Database,
} as const;

export function AutomationShowcase({
  onOpenDrawerWithAutomation,
}: AutomationShowcaseProps) {
  const [activeNodeId, setActiveNodeId] = useState<string>(AUTOMATION_NODES[0].id);
  const { ref: sectionRef, inView } = useInView(0.12);
  const activeNode =
    AUTOMATION_NODES.find((node) => node.id === activeNodeId) ??
    AUTOMATION_NODES[0];

  return (
    <section
      id="automation"
      ref={sectionRef}
      className="border-b border-[#E5E0D5]/20 bg-[#121A17] py-20 text-[#F7F5F0] lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Header Split */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="micro-label text-[#B08D57]">
              03 / Business &amp; Workflow Automation
            </p>
            <h2
              className={`font-editorial mt-3 text-4xl font-medium leading-[1.04] text-[#F7F5F0] sm:text-[48px] ${
                inView ? 'animate-pj-title' : 'opacity-0'
              }`}
            >
              From website inquiry to WhatsApp reply and ERP record in under three seconds.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#F7F5F0]/75">
              Small-scale businesses lose leads between form submissions, manual
              WhatsApp replies, and scattered spreadsheets. Click any node below
              to inspect the live execution payload.
            </p>
          </div>
        </div>

        {/* Interactive 3-Node Workflow Diagram */}
        <div className="mt-12 grid gap-4 lg:grid-cols-11 lg:items-stretch">
          {AUTOMATION_NODES.map((node, index) => {
            const Icon =
              NODE_ICONS[node.id as keyof typeof NODE_ICONS] ?? Globe;
            const isSelected = node.id === activeNode.id;

            return (
              <div
                key={node.id}
                className="contents"
              >
                <button
                  type="button"
                  onClick={() => setActiveNodeId(node.id)}
                  aria-pressed={isSelected}
                  className={`group flex flex-col justify-between border p-6 text-left transition-all duration-300 lg:col-span-3 cursor-pointer ${
                    isSelected
                      ? 'border-[#B08D57] bg-[#1E3F32]/55'
                      : 'border-[#F7F5F0]/15 bg-[#121A17] hover:border-[#F7F5F0]/45'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#B08D57] uppercase">
                        {node.step}
                      </span>
                      <Icon
                        className={`h-4 w-4 transition-colors duration-300 ${
                          isSelected ? 'text-[#B08D57]' : 'text-[#F7F5F0]/60'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-editorial mt-4 text-2xl font-medium leading-snug text-[#F7F5F0]">
                      {node.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#F7F5F0]/70">
                      {node.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#F7F5F0]/15 pt-3 text-[11px]">
                    <span className="font-mono text-[#B08D57]">
                      {node.latency}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#F7F5F0]/80">
                      <span>Inspect</span>
                      <ArrowRight
                        className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>

                {index < AUTOMATION_NODES.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden items-center justify-center lg:col-span-1 lg:flex"
                  >
                    <div className="flex w-full items-center justify-center gap-1">
                      <span className="h-px flex-1 bg-[#B08D57]/50" />
                      <ArrowRight className="h-4 w-4 text-[#B08D57]" />
                      <span className="h-px flex-1 bg-[#B08D57]/50" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Node Inspection Panel (Asymmetric 7/5 Split) */}
        <div className="mt-6 grid border border-[#F7F5F0]/20 bg-[#0E1512] lg:grid-cols-12">
          <div className="border-b border-[#F7F5F0]/15 p-6 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-r">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[#B08D57]/60 px-3 py-1 font-mono text-[11px] text-[#B08D57]">
                {activeNode.step}
              </span>
              <span className="text-xs text-[#F7F5F0]/70">
                Trigger: <strong className="text-[#F7F5F0]">{activeNode.trigger}</strong>
              </span>
              <span className="text-xs text-[#F7F5F0]/70">
                Latency: <strong className="font-mono text-[#B08D57]">{activeNode.latency}</strong>
              </span>
            </div>

            <h3 className="font-editorial mt-4 text-3xl font-medium text-[#F7F5F0]">
              {activeNode.title}
            </h3>

            <ul className="mt-5 space-y-3">
              {activeNode.actions.map((action) => (
                <li
                  key={action}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#F7F5F0]/85"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B08D57]"
                    aria-hidden="true"
                  />
                  <span>{action}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <button
                type="button"
                onClick={onOpenDrawerWithAutomation}
                className="group inline-flex items-center gap-2 rounded-full bg-[#B08D57] px-5 py-2.5 text-xs font-semibold text-[#121A17] transition-colors duration-300 hover:bg-[#F7F5F0] cursor-pointer"
              >
                <span>Add Automation Stack to Scope</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Live Payload Schema */}
          <div className="p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#F7F5F0]/15 pb-3">
              <span className="micro-label text-[#B08D57]">
                Live Webhook Payload
              </span>
              <span className="font-mono text-[11px] text-[#F7F5F0]/60">
                application/json
              </span>
            </div>
            <pre className="mt-4 overflow-x-auto font-mono text-xs leading-6 text-[#F7F5F0]/90">
              {JSON.stringify(activeNode.payloadExample, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
