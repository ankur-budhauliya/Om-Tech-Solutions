import React from "react";
import {
  ArrowRight,
  GitBranch,
  Layers,
  Lock,
  Smartphone,
  Workflow,
} from "lucide-react";

interface ExpertiseVisualProps {
  slug: string;
}

export function ExpertiseVisual({ slug }: ExpertiseVisualProps) {
  switch (slug) {
    case "liferay-solutions":
      return (
        <div className="relative overflow-hidden rounded-xl border border-hairline bg-surface-subtle p-6 sm:p-8 bg-arch-dots">
          <div className="mx-auto max-w-lg rounded-xl border border-hairline bg-white shadow-[0_18px_45px_-28px_rgba(16,27,45,0.28)] overflow-hidden">
            <div className="flex items-center justify-between border-b border-hairline bg-navy px-4 py-3 text-white">
              <div className="flex items-center gap-2">
                <Layers className="size-4 text-electric" />
                <span className="font-mono text-[11px] tracking-[0.12em] uppercase">
                  Digital Experience Platform
                </span>
              </div>
              <span className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-electric">
                <Lock className="size-2.5" /> SSO
              </span>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {["Customer Portal", "Partner Hub", "Employee Intranet"].map((label) => (
                  <div
                    key={label}
                    className="rounded-lg border border-hairline bg-surface-muted/70 p-3"
                  >
                    <div className="h-1.5 w-8 rounded-full bg-royal mb-2.5" />
                    <p className="text-[11px] font-semibold text-navy leading-tight">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-royal/20 bg-royal/[0.04] p-3.5">
                <div className="flex items-center justify-between gap-3 text-[11px] font-semibold text-navy mb-2">
                  <span>Reusable Fragment &amp; Extension Layer</span>
                  <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-royal">
                    PaaS / SaaS
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {["Objects", "Fragments", "Headless", "Workflow"].map((chip) => (
                    <div
                      key={chip}
                      className="rounded border border-hairline bg-white py-1.5 text-center font-mono text-[10px] text-slate-ink"
                    >
                      {chip}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-hairline pt-3 text-[11px] text-slate-ink">
                <span className="font-mono">ERP</span>
                <span className="h-px flex-1 bg-hairline-strong" />
                <span className="font-mono">CRM</span>
                <span className="h-px flex-1 bg-hairline-strong" />
                <span className="font-mono">Identity</span>
                <span className="h-px flex-1 bg-hairline-strong" />
                <span className="font-mono">Search</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "big-data-analytics":
      return (
        <div className="relative overflow-hidden rounded-xl border border-hairline bg-surface-subtle p-6 sm:p-8 bg-arch-grid">
          <div className="mx-auto max-w-lg space-y-4">
            {/* Pipeline stages */}
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { step: "INGEST", title: "Source Connectors", sub: "Batch & Stream" },
                { step: "CURATE", title: "Data Warehouse", sub: "Validated Models" },
                { step: "SERVE", title: "Semantic Layer", sub: "Shared Metrics" },
              ].map((stage, i) => (
                <div
                  key={stage.step}
                  className="relative rounded-lg border border-hairline bg-white p-3.5 shadow-[0_8px_24px_-18px_rgba(16,27,45,0.25)]"
                >
                  <p className="font-mono text-[10px] font-semibold tracking-[0.12em] text-royal">
                    {stage.step}
                  </p>
                  <p className="mt-1 text-[12px] font-semibold text-navy leading-tight">
                    {stage.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-ink">{stage.sub}</p>
                  {i < 2 && (
                    <ArrowRight className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 size-3.5 text-royal bg-white rounded-full z-10" />
                  )}
                </div>
              ))}
            </div>

            {/* Abstract illustrative BI view */}
            <div className="rounded-xl border border-hairline bg-navy p-5 text-white">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/65">
                  Executive Analytics View (Illustrative)
                </span>
                <span className="size-2 rounded-full bg-electric" />
              </div>
              <div className="flex items-end gap-2.5 h-28 pt-2">
                {[36, 52, 46, 68, 60, 82, 74, 92].map((height, idx) => (
                  <div
                    key={idx}
                    className="flex-1 rounded-t-sm transition-all"
                    style={{
                      height: `${height}%`,
                      background:
                        idx >= 6
                          ? "#60A5FA"
                          : idx >= 3
                            ? "#2563EB"
                            : "rgba(255,255,255,0.22)",
                    }}
                  />
                ))}
              </div>
              <div className="mt-3 flex justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-white/45">
                <span>Governance</span>
                <span>Data Quality</span>
                <span>Lineage</span>
                <span>BI Views</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "erp-solutions":
      return (
        <div className="relative overflow-hidden rounded-xl border border-hairline bg-surface-subtle p-6 sm:p-8 bg-arch-dots">
          <div className="mx-auto max-w-lg rounded-xl border border-hairline bg-white p-5 sm:p-6 shadow-[0_18px_45px_-28px_rgba(16,27,45,0.25)]">
            <div className="flex items-center justify-between border-b border-hairline pb-3.5 mb-5">
              <div className="flex items-center gap-2">
                <Workflow className="size-4 text-royal" />
                <span className="text-[13px] font-semibold text-navy">
                  Connected Operations Blueprint
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-ink">
                ERP Core
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { name: "Finance & Ledger", state: "Standardized" },
                { name: "Procurement Flow", state: "Automated" },
                { name: "Inventory & Supply", state: "Synced" },
                { name: "People & Operations", state: "Role-Aware" },
              ].map((module) => (
                <div
                  key={module.name}
                  className="rounded-lg border border-hairline bg-surface-subtle p-3.5"
                >
                  <p className="text-[12px] font-semibold text-navy">
                    {module.name}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[10px] text-royal">
                    <span className="size-1.5 rounded-full bg-royal" />
                    {module.state}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-lg bg-navy px-4 py-3 text-white flex items-center justify-between gap-3">
              <span className="text-[12px] font-medium">API Orchestration Layer</span>
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-electric">
                <span>Portal</span>
                <span>·</span>
                <span>Mobile</span>
                <span>·</span>
                <span>BI</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "mobile-application-development":
      return (
        <div className="relative overflow-hidden rounded-xl border border-hairline bg-surface-subtle p-6 sm:p-8 bg-arch-grid">
          <div className="mx-auto flex max-w-md items-center justify-center gap-4 sm:gap-6">
            {/* Primary device frame */}
            <div className="w-[188px] rounded-[26px] border-[5px] border-navy bg-white p-3 shadow-[0_22px_50px_-24px_rgba(16,27,45,0.4)]">
              <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-hairline-strong" />
              <div className="rounded-xl bg-navy p-3 text-white mb-2.5">
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-electric">
                  Mobile Workspace
                </p>
                <div className="mt-2 h-2 w-3/4 rounded bg-white/85" />
                <div className="mt-1.5 h-1.5 w-1/2 rounded bg-white/35" />
              </div>
              <div className="space-y-2">
                {[1, 2, 3].map((row) => (
                  <div
                    key={row}
                    className="flex items-center gap-2 rounded-lg border border-hairline bg-surface-subtle p-2"
                  >
                    <span className="size-6 rounded-md bg-royal/12 shrink-0" />
                    <div className="flex-1 space-y-1">
                      <div className="h-1.5 w-4/5 rounded bg-navy/25" />
                      <div className="h-1.5 w-1/2 rounded bg-navy/10" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Secondary architecture card */}
            <div className="hidden sm:flex w-[168px] flex-col gap-2.5">
              <div className="rounded-xl border border-hairline bg-white p-3.5 shadow-sm">
                <Smartphone className="size-4 text-royal mb-2" />
                <p className="text-[12px] font-semibold text-navy">iOS &amp; Android</p>
                <p className="mt-0.5 text-[11px] text-slate-ink">
                  Native &amp; cross-platform builds
                </p>
              </div>
              <div className="rounded-xl border border-hairline bg-white p-3.5 shadow-sm">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-royal">
                  Capabilities
                </p>
                <ul className="mt-2 space-y-1.5 text-[11px] text-navy/80">
                  <li>· Offline-ready sync</li>
                  <li>· Secure OIDC auth</li>
                  <li>· Automated releases</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="relative overflow-hidden rounded-xl border border-hairline bg-surface-subtle p-6 sm:p-8 bg-arch-dots">
          <div className="mx-auto max-w-lg rounded-xl border border-white/10 bg-navy p-5 sm:p-6 text-white shadow-[0_22px_50px_-24px_rgba(16,27,45,0.45)]">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <GitBranch className="size-4 text-electric" />
                <span className="font-mono text-[11px] tracking-[0.1em] text-white/80">
                  modular-service-architecture
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-white/25" />
                <span className="size-2 rounded-full bg-white/25" />
                <span className="size-2 rounded-full bg-electric" />
              </div>
            </div>
            <div className="space-y-2.5 font-mono text-[11px] leading-relaxed">
              <div className="text-white/45">{"// Domain boundaries & API contracts"}</div>
              <div className="flex items-center gap-2">
                <span className="text-electric">module</span>
                <span className="text-white">client_experience</span>
                <span className="text-white/45">→ TypeScript / Next.js</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-electric">module</span>
                <span className="text-white">domain_services</span>
                <span className="text-white/45">→ REST / Events</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-electric">module</span>
                <span className="text-white">quality_gates</span>
                <span className="text-white/45">→ Unit / E2E / CI</span>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
              {["Code Review", "CI Pipeline", "Observability"].map((stage) => (
                <div
                  key={stage}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-2 text-center text-[11px] text-white/75"
                >
                  {stage}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
  }
}
