import type { Metadata } from "next";
import React, { Suspense } from "react";
import { Clock, Mail, MapPin, Phone, MessageSquare } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/layout/motion-primitives";
import { ContactForm } from "@/components/contact/contact-form";
import { ServiceDetailFaq } from "@/components/services/service-detail-faq";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Om Tech Solutions to discuss enterprise platforms, Liferay solutions, analytics, ERP, mobile apps, custom software, or IT strategy consulting.",
};

const CONTACT_FAQS = [
  {
    question: "What information is most helpful to include in an initial inquiry?",
    answer:
      "A brief summary of your business goal, the systems or platforms involved (for example Liferay, ERP, data pipelines, or mobile apps), and whether you are seeking advisory guidance, implementation, or dedicated engineering support.",
  },
  {
    question: "Is my message actually sent when I submit this form?",
    answer:
      "Not yet—this build is a frontend-only website without a connected backend or email service. Submitting the form validates your inputs and displays a local preview you can copy.",
  },
  {
    question: "How do I replace the placeholder contact details on this page?",
    answer:
      "Update the contact object inside src/data/site.ts with your verified business email, phone number, office address, and business hours before deploying to production.",
  },
];

function ContactFormFallback() {
  return (
    <div className="rounded-xl border border-hairline bg-white p-8 space-y-5 animate-pulse">
      <div className="h-10 w-full rounded-md bg-surface-muted" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="h-11 rounded-md bg-surface-muted" />
        <div className="h-11 rounded-md bg-surface-muted" />
      </div>
      <div className="h-32 rounded-md bg-surface-muted" />
      <div className="h-11 w-44 rounded-md bg-surface-muted ml-auto" />
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-hairline bg-white py-18 sm:py-22 lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-55" aria-hidden="true" />
        <Container className="relative">
          <Reveal className="max-w-3xl">
            <SectionHeading
              as="h1"
              eyebrow="Contact Us"
              title="Let's Start a Conversation."
              description="Whether you are planning an enterprise platform modernization, evaluating analytics architecture, or exploring dedicated engineering support, share your context below."
            />
          </Reveal>
        </Container>
      </section>

      {/* Main Grid */}
      <section className="border-b border-hairline bg-surface-muted/65 py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
            {/* Sidebar Info */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-xl border border-hairline bg-navy p-7 text-white space-y-6 relative overflow-hidden">
                <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-60" aria-hidden="true" />
                <div className="relative space-y-6">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric">
                      Contact Details
                    </p>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight-heading">
                      Om Tech Solutions
                    </h2>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/65">
                      {SITE.contact.note}
                    </p>
                  </div>

                  <ul className="space-y-4 text-[14px]">
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-white/10 text-electric">
                        <Mail className="size-4" />
                      </span>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.1em] text-white/50 font-mono">
                          Email (Placeholder)
                        </p>
                        <p className="text-white/90 font-medium break-all mt-0.5">
                          {SITE.contact.email}
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-white/10 text-electric">
                        <Phone className="size-4" />
                      </span>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.1em] text-white/50 font-mono">
                          Phone (Placeholder)
                        </p>
                        <p className="text-white/90 font-medium mt-0.5">
                          {SITE.contact.phone}
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-white/10 text-electric">
                        <MapPin className="size-4" />
                      </span>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.1em] text-white/50 font-mono">
                          Location (Placeholder)
                        </p>
                        <p className="text-white/90 font-medium mt-0.5">
                          {SITE.contact.location}
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-white/10 text-electric">
                        <Clock className="size-4" />
                      </span>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.1em] text-white/50 font-mono">
                          Hours (Placeholder)
                        </p>
                        <p className="text-white/90 font-medium mt-0.5">
                          {SITE.contact.hours}
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-hairline bg-white p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-navy font-semibold text-[15px]">
                  <MessageSquare className="size-4 text-royal" />
                  <span>What Happens Next</span>
                </div>
                <ol className="space-y-2.5 text-[13.5px] leading-relaxed text-slate-ink list-decimal list-inside">
                  <li>Align on business priorities and technical context.</li>
                  <li>Identify key risks, dependencies, and integration points.</li>
                  <li>Outline a pragmatic discovery or delivery path forward.</li>
                </ol>
              </div>
            </aside>

            {/* Inquiry Form */}
            <div className="lg:col-span-8">
              <Suspense fallback={<ContactFormFallback />}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </Container>
      </section>

      {/* Contact FAQ */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="FAQ"
                title="Before You Reach Out."
                description="Helpful notes on inquiries and this frontend preview."
              />
            </div>
            <div className="lg:col-span-8">
              <ServiceDetailFaq items={CONTACT_FAQS} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
