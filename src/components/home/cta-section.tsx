import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/layout/motion-primitives";

interface CtaSectionProps {
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaSection({
  title = "Let's Build Something Exceptional.",
  description = "Have a technology challenge or a new idea? Let's explore how we can help.",
  ctaLabel = "Start a Conversation",
  ctaHref = "/contact",
  secondaryLabel = "Explore Services",
  secondaryHref = "/services",
}: CtaSectionProps) {
  return (
    <section className="bg-surface-muted/75 py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-navy px-7 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 text-white">
            {/* Subtle geometric accent */}
            <div
              className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-70"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-28 -top-28 size-[420px] rounded-full border border-electric/20"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-12 -top-12 size-[260px] rounded-full border border-royal/30"
              aria-hidden="true"
            />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-electric">
                  Start the Dialogue
                </p>
                <h2 className="text-3xl font-bold leading-[1.1] tracking-tight-heading sm:text-4xl lg:text-[44px] text-balance">
                  {title}
                </h2>
                <p className="text-[16px] leading-[1.7] text-white/75 sm:text-[17px] max-w-xl">
                  {description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 shrink-0">
                <Button asChild size="xl" variant="default">
                  <Link href={ctaHref} prefetch={ctaHref.startsWith("/contact") ? false : undefined}>
                    {ctaLabel}
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="xl" variant="outline-light">
                  <Link href={secondaryHref}>{secondaryLabel}</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
