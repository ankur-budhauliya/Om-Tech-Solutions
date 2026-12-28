import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Editable Privacy Policy placeholder template for ${SITE.name}.`,
};

export default function PrivacyPage() {
  return (
    <section className="py-16 sm:py-22 bg-white border-b border-hairline">
      <Container size="narrow" className="space-y-10">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-ink hover:text-royal transition-colors"
        >
          <ArrowLeft className="size-4" />
          Back to Home
        </Link>

        <SectionHeading
          as="h1"
          eyebrow="Legal Placeholder"
          title="Privacy Policy"
          description="Editable placeholder template — replace with counsel-reviewed policy text before production launch."
        />

        <div className="flex items-start gap-3 rounded-lg border border-royal/20 bg-royal/[0.04] p-4 text-[13.5px] leading-relaxed text-navy/85">
          <Info className="mt-0.5 size-4 shrink-0 text-royal" />
          <p>
            This frontend demonstration does not operate a backend database, set tracking cookies, or transmit submitted form data to external servers.
          </p>
        </div>

        <div className="space-y-8 text-[15px] leading-[1.8] text-slate-ink">
          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-navy">1. Information Collection</h2>
            <p>
              [Placeholder: Describe what personal or business information {SITE.name} collects once backend forms, analytics, or customer portals are activated.]
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-navy">2. Use of Information</h2>
            <p>
              [Placeholder: Outline lawful purposes for processing inquiry data, responding to communications, and operating digital services.]
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-navy">3. Data Retention &amp; Security</h2>
            <p>
              [Placeholder: Specify retention periods, encryption practices, and organizational safeguards maintained to protect collected data.]
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-navy">4. Privacy Contact</h2>
            <p>
              For privacy inquiries after launch, contact:{" "}
              <span className="font-medium text-navy">{SITE.contact.email}</span> (placeholder).
            </p>
          </section>
        </div>
      </Container>
    </section>
  );
}
