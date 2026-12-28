import React from "react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/layout/motion-primitives";
import { DIFFERENTIATORS } from "@/data/site";

export function DifferentiatorsSection() {
  return (
    <section className="bg-white border-b border-hairline py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionHeading
                eyebrow="Why Om Tech Solutions"
                title="Built on Fundamentals That Endure."
                description="We focus on thoughtful engineering, honest architectural guidance, and accountable collaboration—without exaggerated claims or unnecessary complexity."
              />
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <StaggerGroup className="grid grid-cols-1 gap-px bg-hairline border border-hairline rounded-xl overflow-hidden sm:grid-cols-2">
              {DIFFERENTIATORS.map((item) => (
                <StaggerItem key={item.index} className="bg-white">
                  <div className="h-full p-7 sm:p-8 flex flex-col gap-3 transition-colors duration-200 hover:bg-surface-subtle">
                    <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-royal">
                      {item.index}
                    </span>
                    <h3 className="text-[19px] font-bold tracking-tight-heading text-navy">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[1.7] text-slate-ink">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </Container>
    </section>
  );
}
