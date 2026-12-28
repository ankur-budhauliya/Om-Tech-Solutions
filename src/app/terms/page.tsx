import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Editable Terms and Conditions placeholder template for ${SITE.name}.`,
};

export default function TermsPage() {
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
          title="Terms & Conditions"
          description="Editable placeholder template — replace with counsel-reviewed legal terms before production launch."
        />

        <div className="flex items-start gap-3 rounded-lg border border-royal/20 bg-royal/[0.04] p-4 text-[13.5px] leading-relaxed text-navy/85">
          <Info className="mt-0.5 size-4 shrink-0 text-royal" />
          <p>
            Content presented on this site is provided for general informational purposes and does not constitute a binding service agreement or legal commitment.
          </p>
        </div>

        <div className="space-y-8 text-[15px] leading-[1.8] text-slate-ink">
          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-navy">1. Acceptance of Terms</h2>
            <p>
              [Placeholder: Define terms governing visitor access to and use of the {SITE.name} website.]
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-navy">2. Intellectual Property</h2>
            <p>
              [Placeholder: Specify ownership and permitted usage of trademarks, editorial content, graphics, and software published by {SITE.name}.]
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-navy">3. Third-Party Links &amp; References</h2>
            <p>
              [Placeholder: Clarify responsibility boundaries for external websites, platforms, or referenced third-party technologies.]
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-navy">4. Governing Law &amp; Contact</h2>
            <p>
              [Placeholder: Insert applicable jurisdiction and governing law.] Questions may be directed to{" "}
              <span className="font-medium text-navy">{SITE.contact.email}</span> (placeholder).
            </p>
          </section>
        </div>
      </Container>
    </section>
  );
}
