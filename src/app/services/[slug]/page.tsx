import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  AlertTriangle,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/layout/motion-primitives";
import { ServiceIcon } from "@/components/services/service-icon";
import { ServiceDetailFaq } from "@/components/services/service-detail-faq";
import { ExpertiseVisual } from "@/components/brand/expertise-visual";
import { CtaSection } from "@/components/home/cta-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  SERVICES,
  getCategoryById,
  getServiceBySlug,
} from "@/data/services";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.summary,
    openGraph: {
      title: `${service.title} | Om Tech Solutions`,
      description: service.summary,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const category = getCategoryById(service.categoryId);
  const relatedServices = service.relatedSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      {/* Service Hero */}
      <section className="relative overflow-hidden border-b border-hairline bg-white py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-50" aria-hidden="true" />
        <Container className="relative">
          <div className="mb-8 flex flex-wrap items-center gap-2 text-[13px] text-slate-ink">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 font-medium hover:text-royal transition-colors"
            >
              <ArrowLeft className="size-3.5" />
              All Services
            </Link>
            {category && (
              <>
                <span>/</span>
                <span>{category.title}</span>
              </>
            )}
            <span>/</span>
            <span className="font-semibold text-navy">{service.shortTitle}</span>
          </div>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5">
                <span className="flex size-10 items-center justify-center rounded-lg bg-royal/10 text-royal">
                  <ServiceIcon name={service.icon} className="size-5" />
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-royal">
                  {service.eyebrow}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.1] tracking-display text-navy text-balance">
                {service.heroHeadline}
              </h1>

              <p className="text-[17px] leading-[1.7] text-slate-ink">
                {service.summary}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.focusTags.map((tag) => (
                  <Badge key={tag} variant="muted">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Button asChild size="lg">
                  <Link href={`/contact?service=${service.slug}`}>
                    Discuss {service.shortTitle}
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="#capabilities">Explore Capabilities</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              {service.featuredInExpertise ? (
                <ExpertiseVisual slug={service.slug} />
              ) : (
                <div className="rounded-xl border border-hairline bg-navy p-8 sm:p-10 text-white space-y-6 relative overflow-hidden">
                  <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-70" aria-hidden="true" />
                  <div className="relative space-y-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-electric">
                      Key Outcomes &amp; Deliverables
                    </p>
                    <h2 className="text-2xl font-bold tracking-tight-heading">
                      Structured for clarity, adoption &amp; long-term resilience.
                    </h2>
                    <ul className="space-y-3 pt-2">
                      {service.deliverableHighlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[15px] text-white/85"
                        >
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-electric/15 text-electric">
                            <Check className="size-3" strokeWidth={2.5} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Overview */}
      <section className="border-b border-hairline bg-surface-muted/75 py-18 sm:py-22">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-royal mb-3">
                  Overview
                </p>
                <h2 className="text-3xl font-bold tracking-tight-heading text-navy">
                  {service.title}
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-8 space-y-5">
              {service.overview.map((paragraph, idx) => (
                <Reveal key={idx} delay={idx * 0.08}>
                  <p className="text-[16px] sm:text-[17px] leading-[1.75] text-slate-ink">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
              {service.featuredInExpertise && (
                <Reveal delay={0.16}>
                  <div className="mt-4 pt-6 border-t border-hairline">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-royal mb-3">
                      Typical Deliverables
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.deliverableHighlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2.5 text-[14px] font-medium text-navy"
                        >
                          <Check className="mt-0.5 size-4 shrink-0 text-royal" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Capabilities */}
      <section
        id="capabilities"
        className="scroll-mt-24 border-b border-hairline bg-white py-20 sm:py-24"
      >
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Capabilities"
              title={`What We Deliver in ${service.shortTitle}.`}
              description="Modular engineering and advisory capabilities tailored to your existing systems and priorities."
            />
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.map((cap, idx) => (
              <StaggerItem key={cap.title}>
                <div className="flex h-full flex-col gap-3 rounded-xl border border-hairline bg-surface-subtle p-6 sm:p-7 transition-colors hover:border-royal/35 hover:bg-white">
                  <span className="font-mono text-[11px] font-semibold text-royal">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-bold tracking-tight-heading text-navy">
                    {cap.title}
                  </h3>
                  <p className="text-[14px] leading-[1.7] text-slate-ink">
                    {cap.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Business Challenges */}
      <section className="border-b border-hairline bg-surface-muted/75 py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Challenges Addressed"
              title="Problems We Help Organizations Solve."
            />
          </Reveal>
          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {service.challenges.map((challenge) => (
              <StaggerItem key={challenge.title}>
                <div className="h-full rounded-xl border border-hairline bg-white p-7 space-y-3">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-royal/10 text-royal">
                    <AlertTriangle className="size-4" />
                  </span>
                  <h3 className="text-lg font-bold tracking-tight-heading text-navy">
                    {challenge.title}
                  </h3>
                  <p className="text-[14px] leading-[1.7] text-slate-ink">
                    {challenge.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Service-specific Approach */}
      <section className="bg-navy text-white py-20 sm:py-24 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-70" aria-hidden="true" />
        <Container className="relative">
          <Reveal>
            <SectionHeading
              eyebrow="Our Approach"
              title={`How We Deliver ${service.shortTitle}.`}
              tone="dark"
            />
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.approach.map((stage) => (
              <StaggerItem key={stage.step}>
                <div className="h-full rounded-xl border border-white/12 bg-white/[0.04] p-6 space-y-3">
                  <span className="font-mono text-[12px] font-semibold text-electric">
                    {stage.step}
                  </span>
                  <h3 className="text-lg font-bold tracking-tight-heading text-white">
                    {stage.title}
                  </h3>
                  <p className="text-[14px] leading-[1.65] text-white/70">
                    {stage.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* FAQs */}
      <section className="border-b border-hairline bg-white py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Questions"
                title="Frequently Asked."
                description={`Practical answers regarding ${service.title.toLowerCase()} architecture and engagement models.`}
              />
            </div>
            <div className="lg:col-span-8">
              <ServiceDetailFaq items={service.faqs} />
            </div>
          </div>
        </Container>
      </section>

      {/* Related Services */}
      <section className="border-b border-hairline bg-surface-muted/75 py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Related Capabilities"
              title="Services That Pair Naturally."
            />
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((related) => (
              <Link
                key={related.slug}
                href={`/services/${related.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-hairline bg-white p-6 sm:p-7 transition-all duration-200 hover:border-royal/40 hover:shadow-[0_14px_32px_-24px_rgba(16,27,45,0.22)]"
              >
                <div className="space-y-3">
                  <span className="flex size-10 items-center justify-center rounded-lg border border-hairline bg-surface-subtle text-royal transition-colors group-hover:bg-royal group-hover:text-white group-hover:border-royal">
                    <ServiceIcon name={related.icon} className="size-4" />
                  </span>
                  <h3 className="text-lg font-bold tracking-tight-heading text-navy group-hover:text-royal transition-colors">
                    {related.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-slate-ink">
                    {related.summary}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-royal">
                  Explore service
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection
        title={`Ready to Talk About ${service.shortTitle}?`}
        description="Share your context, priorities, or technical questions—and let's explore a pragmatic path forward."
        ctaHref={`/contact?service=${service.slug}`}
      />
    </>
  );
}
