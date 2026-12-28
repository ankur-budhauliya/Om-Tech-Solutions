import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/layout/motion-primitives";
import { ServiceIcon } from "@/components/services/service-icon";
import { ServiceDetailFaq } from "@/components/services/service-detail-faq";
import { CtaSection } from "@/components/home/cta-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SERVICE_CATEGORIES, SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Om Tech Solutions services across Liferay Solutions, Big Data & Analytics, ERP, Mobile Application Development, Learning & Development, IT Strategy & Consulting, and Dedicated Software Development.",
};

const GENERAL_SERVICE_FAQS = [
  {
    question: "Can we engage Om Tech Solutions for a single service or combine multiple capabilities?",
    answer:
      "Both models work smoothly. Many initiatives begin with a single focus—such as Liferay modernization or IT strategy discovery—and later coordinate with analytics, mobile, or custom software engineering as requirements evolve.",
  },
  {
    question: "How are engagements typically initiated?",
    answer:
      "Every engagement starts with a discovery conversation to understand business context, existing systems, constraints, and goals before outlining a proposed scope, architecture path, and delivery cadence.",
  },
  {
    question: "Do you support internal team enablement and handover?",
    answer:
      "Yes. Documentation, architecture decision records, code reviews, and structured knowledge-transfer workshops are treated as core parts of responsible delivery.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-hairline bg-white py-20 sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-55" aria-hidden="true" />
        <Container className="relative">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal className="max-w-3xl">
              <SectionHeading
                as="h1"
                eyebrow="Our Services"
                title="End-to-End Capabilities for Modern Enterprise Technology."
                description="Seven core practices organized across four pillars—connecting digital experience platforms, intelligent data systems, software engineering, and strategic advisory."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Button asChild size="lg">
                <Link href="/contact">
                  Discuss Your Requirement
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </Reveal>
          </div>

          {/* Anchor pills */}
          <Reveal delay={0.16}>
            <div className="mt-10 flex flex-wrap gap-2.5 pt-8 border-t border-hairline">
              {SERVICE_CATEGORIES.map((category) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-white px-4 py-2 text-[13px] font-semibold text-navy transition-colors hover:border-royal hover:text-royal"
                >
                  <span className="font-mono text-[11px] text-royal">
                    {category.index}
                  </span>
                  <span>{category.title}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Categories & All 7 Services */}
      <div className="bg-surface-muted/60 divide-y divide-hairline">
        {SERVICE_CATEGORIES.map((category) => {
          const categoryServices = SERVICES.filter(
            (service) => service.categoryId === category.id
          );

          return (
            <section
              key={category.id}
              id={category.id}
              className="scroll-mt-24 py-18 sm:py-22 lg:py-24"
            >
              <Container>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-4 space-y-3">
                    <p className="font-mono text-[12px] font-semibold tracking-[0.14em] text-royal">
                      {category.index} / PILLAR
                    </p>
                    <h2 className="text-3xl font-bold tracking-tight-heading text-navy">
                      {category.title}
                    </h2>
                    <p className="text-[15px] leading-[1.7] text-slate-ink">
                      {category.description}
                    </p>
                  </div>

                  <StaggerGroup className="lg:col-span-8 space-y-6">
                    {categoryServices.map((service) => (
                      <StaggerItem key={service.slug}>
                        <article className="group rounded-xl border border-hairline bg-white p-7 sm:p-8 transition-all duration-200 hover:border-royal/40 hover:shadow-[0_18px_40px_-28px_rgba(16,27,45,0.22)]">
                          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                            <div className="flex items-start gap-4">
                              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface-subtle text-royal transition-colors group-hover:bg-royal group-hover:text-white group-hover:border-royal">
                                <ServiceIcon name={service.icon} className="size-5" />
                              </span>
                              <div>
                                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-royal">
                                  {service.eyebrow}
                                </p>
                                <h3 className="mt-1 text-2xl font-bold tracking-tight-heading text-navy">
                                  <Link
                                    href={`/services/${service.slug}`}
                                    className="hover:text-royal transition-colors"
                                  >
                                    {service.title}
                                  </Link>
                                </h3>
                              </div>
                            </div>
                          </div>

                          <p className="mt-5 text-[15px] leading-[1.75] text-slate-ink">
                            {service.overview[0]}
                          </p>

                          <div className="mt-5 flex flex-wrap gap-2">
                            {service.focusTags.map((tag) => (
                              <Badge key={tag} variant="muted">
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          <div className="mt-6 pt-5 border-t border-hairline grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {service.capabilities.slice(0, 4).map((cap) => (
                              <div
                                key={cap.title}
                                className="flex items-center gap-2 text-[13px] font-medium text-navy/85"
                              >
                                <span className="size-1.5 rounded-full bg-royal shrink-0" />
                                <span>{cap.title}</span>
                              </div>
                            ))}
                          </div>

                          <div className="mt-7 flex flex-wrap items-center gap-3">
                            <Button asChild size="default">
                              <Link href={`/services/${service.slug}`}>
                                View Service Details
                                <ArrowUpRight className="size-4" />
                              </Link>
                            </Button>
                            <Button asChild variant="ghost" size="default">
                              <Link href={`/contact?service=${service.slug}`}>
                                Inquire About This Service
                              </Link>
                            </Button>
                          </div>
                        </article>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>
                </div>
              </Container>
            </section>
          );
        })}
      </div>

      {/* Engagement FAQ */}
      <section className="border-t border-hairline bg-white py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="FAQ"
                title="Common Questions."
                description="Quick clarity on how our consulting and engineering services are structured."
              />
            </div>
            <div className="lg:col-span-8">
              <ServiceDetailFaq items={GENERAL_SERVICE_FAQS} />
            </div>
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
