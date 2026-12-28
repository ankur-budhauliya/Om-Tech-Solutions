import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, Eye } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/layout/motion-primitives";
import { ApproachSection } from "@/components/home/approach-section";
import { CtaSection } from "@/components/home/cta-section";
import { Button } from "@/components/ui/button";
import { COMPANY_VALUES, SITE, TECH_PHILOSOPHY } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Om Tech Solutions—our mission, vision, core values, technology philosophy, and disciplined approach to enterprise IT consulting and software engineering.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-hairline bg-white py-20 sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-55" aria-hidden="true" />
        <Container className="relative">
          <div className="max-w-3xl space-y-6">
            <Reveal y={14}>
              <SectionHeading
                as="h1"
                eyebrow="About Us"
                title="Built to Solve Complex Technology Challenges With Clarity."
                description={`${SITE.name} is an enterprise technology solutions and IT consulting firm dedicated to helping organizations architect, build, and evolve reliable digital systems.`}
              />
            </Reveal>
            <Reveal delay={0.1} y={12}>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild size="lg">
                  <Link href="/services">
                    Explore Our Services
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/contact">Start a Conversation</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Company Introduction */}
      <section className="border-b border-hairline bg-surface-muted/75 py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-royal mb-3">
                  Who We Are
                </p>
                <h2 className="text-3xl font-bold leading-tight tracking-tight-heading text-navy sm:text-4xl">
                  Thoughtful Engineering. Practical Business Focus.
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-7 space-y-5 text-[16px] leading-[1.75] text-slate-ink">
              <Reveal delay={0.08}>
                <p className="text-navy font-medium text-[18px] leading-[1.7]">
                  Modern organizations operate across interconnected platforms—customer portals, ERP cores, analytical pipelines, mobile touchpoints, and internal engineering workflows.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p>
                  We believe effective IT consulting begins with listening carefully and understanding operational reality before recommending technology. Rather than pushing one-size-fits-all templates, we design modular architectures and deliver software tailored to each organization&apos;s goals, constraints, and internal capabilities.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p>
                  Our commitment is grounded in fundamentals: clean technical design, honest communication about trade-offs, maintainable codebases, and structured knowledge transfer that leaves teams stronger than we found them.
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="border-b border-hairline bg-white py-20 sm:py-24">
        <Container>
          <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <StaggerItem>
              <div className="h-full rounded-2xl border border-hairline bg-surface-subtle p-8 sm:p-10 space-y-4">
                <span className="flex size-11 items-center justify-center rounded-lg bg-royal/10 text-royal">
                  <Target className="size-5" />
                </span>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-royal">
                  Our Mission
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight-heading text-navy">
                  Engineering Digital Excellence.
                </h2>
                <p className="text-[15px] leading-[1.75] text-slate-ink">
                  To empower organizations with dependable enterprise platforms, actionable data systems, and thoughtfully engineered software that simplify complexity and support sustainable business growth.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full rounded-2xl bg-navy text-white p-8 sm:p-10 space-y-4">
                <span className="flex size-11 items-center justify-center rounded-lg bg-white/10 text-electric">
                  <Eye className="size-5" />
                </span>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric">
                  Our Vision
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight-heading text-white">
                  A Trusted Partner for Evolving Enterprises.
                </h2>
                <p className="text-[15px] leading-[1.75] text-white/75">
                  To be recognized for architectural integrity, collaborative transparency, and the enduring quality of the digital foundations we build alongside the teams we serve.
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </Container>
      </section>

      {/* Values */}
      <section className="border-b border-hairline bg-surface-muted/75 py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Core Values"
              title="Principles That Guide Every Engagement."
              description="How we think, communicate, and engineer across advisory and delivery work."
            />
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_VALUES.map((value, idx) => (
              <StaggerItem key={value.title}>
                <div className="flex h-full flex-col gap-3 rounded-xl border border-hairline bg-white p-6 sm:p-7">
                  <span className="font-mono text-[12px] font-semibold text-royal">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-bold tracking-tight-heading text-navy">
                    {value.title}
                  </h3>
                  <p className="text-[14px] leading-[1.7] text-slate-ink">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Technology Philosophy */}
      <section className="border-b border-hairline bg-white py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionHeading
                  eyebrow="Technology Philosophy"
                  title="Pragmatic Foundations Over Short-Term Hype."
                  description="We choose architectures designed to be understood, secured, tested, and extended by real teams."
                />
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <StaggerGroup className="divide-y divide-hairline border-y border-hairline">
                {TECH_PHILOSOPHY.map((item, idx) => (
                  <StaggerItem key={item.principle}>
                    <div className="py-6 sm:py-7 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-baseline">
                      <span className="sm:col-span-1 font-mono text-[12px] font-semibold text-royal">
                        0{idx + 1}
                      </span>
                      <h3 className="sm:col-span-4 text-lg font-bold tracking-tight-heading text-navy">
                        {item.principle}
                      </h3>
                      <p className="sm:col-span-7 text-[15px] leading-[1.7] text-slate-ink">
                        {item.detail}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </Container>
      </section>

      {/* How We Work */}
      <ApproachSection />

      {/* CTA */}
      <CtaSection />
    </>
  );
}
