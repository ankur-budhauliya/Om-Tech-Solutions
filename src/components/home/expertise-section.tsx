"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight, Check } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/layout/motion-primitives";
import { ExpertiseVisual } from "@/components/brand/expertise-visual";
import { ServiceIcon } from "@/components/services/service-icon";
import { Button } from "@/components/ui/button";
import { EXPERTISE_SERVICES } from "@/data/services";
import { cn } from "@/lib/utils";

export function ExpertiseSection() {
  const [activeSlug, setActiveSlug] = useState(EXPERTISE_SERVICES[0].slug);
  const activeService =
    EXPERTISE_SERVICES.find((s) => s.slug === activeSlug) ??
    EXPERTISE_SERVICES[0];

  return (
    <section className="bg-surface-muted/75 border-b border-hairline py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Deep Expertise"
            title="Focused Capability Where Complexity Runs High."
            description="Explore how our engineering and platform practices translate architectural rigor into clean, maintainable enterprise systems."
          />
        </Reveal>

        {/* Interactive selector bar */}
        <div
          role="tablist"
          aria-label="Areas of expertise"
          className="mt-12 flex flex-wrap gap-2 border-b border-hairline pb-4"
        >
          {EXPERTISE_SERVICES.map((service) => {
            const isActive = service.slug === activeService.slug;
            return (
              <button
                key={service.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`expertise-panel-${service.slug}`}
                id={`expertise-tab-${service.slug}`}
                onClick={() => setActiveSlug(service.slug)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-all duration-150 cursor-pointer",
                  isActive
                    ? "border-navy bg-navy text-white shadow-[0_6px_18px_-10px_rgba(16,27,45,0.45)]"
                    : "border-hairline-strong bg-white text-navy/80 hover:border-royal/40 hover:text-navy"
                )}
              >
                <ServiceIcon
                  name={service.icon}
                  className={cn("size-3.5", isActive ? "text-electric" : "text-royal")}
                />
                <span>{service.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Active Spotlight Panel */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <m.div
              key={activeService.slug}
              id={`expertise-panel-${activeService.slug}`}
              role="tabpanel"
              aria-labelledby={`expertise-tab-${activeService.slug}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-md border border-royal/20 bg-royal/[0.07] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-royal-dark">
                  {activeService.eyebrow}
                </div>

                <h3 className="text-3xl font-bold leading-tight tracking-tight-heading text-navy">
                  {activeService.title}
                </h3>

                <p className="text-[16px] leading-[1.7] text-slate-ink">
                  {activeService.overview[0]}
                </p>

                <ul className="space-y-3 pt-1">
                  {activeService.capabilities.slice(0, 4).map((capability) => (
                    <li
                      key={capability.title}
                      className="flex items-start gap-3 text-[14px] text-navy"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-royal/10 text-royal">
                        <Check className="size-3" strokeWidth={2.5} />
                      </span>
                      <span className="font-medium leading-snug">
                        {capability.title}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Button asChild size="default">
                    <Link href={`/services/${activeService.slug}`}>
                      Explore {activeService.shortTitle}
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="ghost" size="default">
                    <Link href={`/contact?service=${activeService.slug}`} prefetch={false}>
                      Discuss a requirement
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ExpertiseVisual slug={activeService.slug} />
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
