import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/layout/motion-primitives";
import { ServiceIcon } from "@/components/services/service-icon";
import { SERVICE_CATEGORIES, SERVICES } from "@/data/services";
import { Button } from "@/components/ui/button";

export function ServicesCategoriesSection() {
  return (
    <section id="services" className="bg-white border-b border-hairline py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Core Services"
              title="Technology Solutions. Business Impact."
              description="Seven integrated practices organized into four capability pillars—designed to operate independently or together across your technology landscape."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Button asChild variant="outline" size="lg" className="w-fit">
              <Link href="/services">
                Explore All 7 Services
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICE_CATEGORIES.map((category) => {
            const categoryServices = SERVICES.filter(
              (service) => service.categoryId === category.id
            );

            return (
              <StaggerItem key={category.id}>
                <div className="group flex h-full flex-col justify-between rounded-xl border border-hairline bg-white p-7 sm:p-8 transition-all duration-200 hover:border-royal/35 hover:shadow-[0_18px_40px_-28px_rgba(16,27,45,0.22)]">
                  <div>
                    <div className="flex items-center justify-between border-b border-hairline pb-5">
                      <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-royal">
                        {category.index}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-ink">
                        {categoryServices.length}{" "}
                        {categoryServices.length === 1 ? "Practice" : "Practices"}
                      </span>
                    </div>

                    <h3 className="mt-6 text-2xl font-bold tracking-tight-heading text-navy">
                      {category.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-slate-ink">
                      {category.description}
                    </p>

                    <div className="mt-7 space-y-3">
                      {categoryServices.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className="group/item flex items-start gap-3.5 rounded-lg border border-hairline bg-surface-subtle p-4 transition-all duration-150 hover:border-royal/30 hover:bg-white"
                        >
                          <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md border border-hairline bg-white text-royal transition-colors group-hover/item:bg-royal group-hover/item:text-white group-hover/item:border-royal">
                            <ServiceIcon name={service.icon} className="size-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[15px] font-semibold text-navy group-hover/item:text-royal transition-colors">
                                {service.title}
                              </span>
                              <ArrowUpRight className="size-4 shrink-0 text-slate-ink/60 transition-all group-hover/item:text-royal group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5" />
                            </div>
                            <p className="mt-1 text-[13px] leading-relaxed text-slate-ink">
                              {service.summary}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
