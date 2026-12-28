import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/layout/motion-primitives";
import { SITE } from "@/data/site";

export function IntroSection() {
  return (
    <section className="bg-surface-muted/75 border-b border-hairline py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-royal mb-4">
                <span className="h-px w-6 bg-royal" aria-hidden="true" />
                <span>About Om Tech Solutions</span>
              </div>
              <h2 className="text-3xl leading-[1.12] font-bold tracking-tight-heading text-navy sm:text-4xl lg:text-[42px] text-balance">
                Your Technology Partner for What&apos;s Next.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-6 lg:pt-8">
            <Reveal delay={0.08}>
              <p className="text-[18px] leading-[1.7] font-medium text-navy sm:text-[20px]">
                Modern organizations rarely face isolated software problems—they face interconnected challenges across legacy platforms, fragmented data, evolving workflows, and rising customer expectations.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-[16px] leading-[1.75] text-slate-ink">
                {SITE.name} combines enterprise platform depth, data engineering rigor, and custom software craftsmanship to turn complex priorities into dependable digital systems. Whether guiding architectural direction, modernizing mission-critical portals, or embedding dedicated engineering teams, we focus on clarity, maintainability, and lasting operational value.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-hairline">
                {[
                  {
                    label: "Discipline",
                    value: "Architecture-First Delivery",
                  },
                  {
                    label: "Focus",
                    value: "Scalable Enterprise Systems",
                  },
                  {
                    label: "Partnership",
                    value: "Transparent Execution",
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-royal">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-[15px] font-semibold text-navy">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-[14px] font-semibold text-navy hover:text-royal transition-colors pt-2"
              >
                Learn more about our philosophy &amp; approach
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 text-royal" />
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
