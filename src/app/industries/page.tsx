import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/layout/motion-primitives";
import { CtaSection } from "@/components/home/cta-section";
import { Badge } from "@/components/ui/badge";
import { INDUSTRIES } from "@/data/industries";
import { getServiceBySlug } from "@/data/services";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Explore illustrative industry use cases demonstrating how Om Tech Solutions capabilities can address enterprise technology challenges across sectors.",
};

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-hairline bg-white py-20 sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-55" aria-hidden="true" />
        <Container className="relative">
          <div className="max-w-3xl space-y-6">
            <Reveal>
              <SectionHeading
                as="h1"
                eyebrow="Industries"
                title="Exploring Technology Across Enterprise Sectors."
                description="Different industries carry distinct regulatory constraints, operational workflows, and user expectations. Discover how our platform, data, and engineering capabilities can be applied across key environments."
              />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="inline-flex items-start gap-3 rounded-xl border border-royal/20 bg-royal/[0.04] px-5 py-4 text-[13px] leading-relaxed text-navy/85 max-w-2xl">
                <Info className="mt-0.5 size-4 shrink-0 text-royal" />
                <p>
                  <strong className="font-semibold text-navy">Transparency note:</strong>{" "}
                  The scenarios below are <em>illustrative use cases</em> showing how our services can address common sector challenges—they are not presented as verified client engagements or historical case studies.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Industries Grid */}
      <section className="border-b border-hairline bg-surface-muted/65 py-20 sm:py-24">
        <Container>
          <StaggerGroup className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            {INDUSTRIES.map((industry) => {
              const linkedServices = industry.relevantServiceSlugs
                .map((slug) => getServiceBySlug(slug))
                .filter((s): s is NonNullable<typeof s> => Boolean(s));

              return (
                <StaggerItem key={industry.id}>
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-white p-7 sm:p-9 transition-all duration-200 hover:border-royal/35 hover:shadow-[0_18px_40px_-28px_rgba(16,27,45,0.2)]">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-hairline pb-4">
                        <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-royal">
                          {industry.index}
                        </span>
                        <Badge variant="muted">Illustrative Use Cases</Badge>
                      </div>

                      <div className="space-y-2.5">
                        <h2 className="text-2xl font-bold tracking-tight-heading text-navy">
                          {industry.name}
                        </h2>
                        <p className="text-[15px] leading-[1.7] text-slate-ink">
                          {industry.summary}
                        </p>
                      </div>

                      <div className="space-y-2.5">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-ink">
                          Typical Sector Challenges
                        </p>
                        <ul className="space-y-2 text-[14px] text-navy/85">
                          {industry.commonChallenges.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-navy/35" />
                              <span className="leading-relaxed">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3 pt-1">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-royal">
                          Suggested Application Areas
                        </p>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {industry.illustrativeUseCases.map((uc) => (
                            <div
                              key={uc.title}
                              className="rounded-lg border border-hairline bg-surface-subtle p-4 space-y-1.5"
                            >
                              <h3 className="text-[14px] font-semibold text-navy leading-snug">
                                {uc.title}
                              </h3>
                              <p className="text-[12.5px] leading-relaxed text-slate-ink">
                                {uc.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-7 pt-5 border-t border-hairline space-y-2.5">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-ink">
                        Relevant Services
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {linkedServices.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            className="inline-flex items-center gap-1 rounded-md border border-hairline-strong bg-white px-3 py-1.5 text-[12px] font-semibold text-navy transition-colors hover:border-royal hover:text-royal"
                          >
                            {service.shortTitle}
                            <ArrowUpRight className="size-3.5 text-royal" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </Container>
      </section>

      <CtaSection
        title="Working in a Different Sector?"
        description="Our architectural principles and engineering practices adapt across operational contexts. Tell us about your environment."
      />
    </>
  );
}
