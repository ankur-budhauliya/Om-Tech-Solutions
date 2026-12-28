import React from "react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/layout/motion-primitives";
import { APPROACH_STAGES } from "@/data/site";

export function ApproachSection() {
  return (
    <section className="bg-navy text-white py-20 sm:py-24 lg:py-28 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-70" aria-hidden="true" />

      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="Our Approach"
            title="From Vision to Execution."
            description="A disciplined, transparent five-stage methodology that keeps business context, engineering quality, and long-term adaptability tightly aligned."
            tone="dark"
          />
        </Reveal>

        {/* Horizontal timeline on desktop, vertical on mobile/tablet */}
        <div className="relative mt-16">
          {/* Desktop connecting rail */}
          <div
            className="hidden lg:block absolute left-0 right-0 top-[23px] h-px bg-gradient-to-r from-electric/60 via-white/25 to-electric/40"
            aria-hidden="true"
          />

          <StaggerGroup className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-6">
            {APPROACH_STAGES.map((stage) => (
              <StaggerItem key={stage.index} className="relative">
                {/* Mobile vertical rail */}
                <div className="flex items-start gap-5 lg:flex-col lg:gap-6">
                  <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-electric/45 bg-navy-deep font-mono text-[13px] font-semibold text-electric shadow-[0_0_0_6px_#101B2D]">
                    {stage.index}
                  </div>

                  <div className="flex-1 pt-1 lg:pt-0 space-y-2.5">
                    <h3 className="text-xl font-bold tracking-tight-heading text-white">
                      {stage.title}
                    </h3>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-electric/85">
                      {stage.subtitle}
                    </p>
                    <p className="text-[14px] leading-[1.65] text-white/70">
                      {stage.description}
                    </p>
                    <ul className="pt-2 space-y-1.5 border-t border-white/10">
                      {stage.deliverables.map((item) => (
                        <li
                          key={item}
                          className="text-[12px] text-white/60 flex items-center gap-2"
                        >
                          <span className="size-1 rounded-full bg-electric shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </Container>
    </section>
  );
}
