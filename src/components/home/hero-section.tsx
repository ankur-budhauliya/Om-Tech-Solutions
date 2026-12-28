import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "@/components/brand/hero-visual";
import { SITE } from "@/data/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-hairline">
      {/* Subtle top-edge tonal accent */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-royal/25 to-transparent"
        aria-hidden="true"
      />

      <Container className="py-16 sm:py-20 lg:py-24 xl:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 space-y-7">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface-subtle px-3.5 py-1.5">
                <span className="size-1.5 rounded-full bg-royal" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-navy/80">
                  {SITE.name}
                </span>
              </div>
            </div>

            <div>
              <h1 className="text-[40px] leading-[1.05] font-bold tracking-display text-navy sm:text-[52px] lg:text-[56px] xl:text-[62px] text-balance">
                Technology That Moves Business Forward.
              </h1>
            </div>

            <div>
              <p className="max-w-xl text-[17px] leading-[1.7] text-slate-ink sm:text-[18px]">
                We help businesses transform ideas into scalable digital solutions through enterprise technology, intelligent analytics and innovative software engineering.
              </p>
            </div>

            <div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
                <Button asChild size="xl">
                  <Link href="/services">
                    Explore Our Services
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="xl" variant="outline">
                  <Link href="/contact" prefetch={false}>Let&apos;s Talk</Link>
                </Button>
              </div>
            </div>

            <div>
              <div className="pt-6 border-t border-hairline flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-medium text-slate-ink">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-royal" />
                  Enterprise Platforms
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-royal" />
                  Data &amp; Intelligence
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-royal" />
                  Digital Engineering
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-royal" />
                  Advisory &amp; Enablement
                </span>
              </div>
            </div>
          </div>

          {/* Abstract Geometric Visual Column */}
          <div className="lg:col-span-6">
            <HeroVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}
