import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/layout/motion-primitives";
import { InsightsBrowser } from "@/components/insights/insights-browser";
import { CtaSection } from "@/components/home/cta-section";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Read editorial perspectives and technical guidance from Om Tech Solutions across enterprise platforms, Liferay, data & analytics, ERP integration, mobile engineering, and IT strategy.",
};

export default function InsightsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-hairline bg-white py-20 sm:py-24 lg:py-26">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-55" aria-hidden="true" />
        <Container className="relative">
          <Reveal className="max-w-3xl">
            <SectionHeading
              as="h1"
              eyebrow="Insights & Perspectives"
              title="Practical Thinking on Enterprise Technology."
              description="Editorial notes, architectural decision frameworks, and engineering viewpoints on building maintainable digital platforms, trusted analytics, and resilient software."
            />
          </Reveal>
        </Container>
      </section>

      {/* Editorial Hub */}
      <section className="border-b border-hairline bg-surface-muted/65 py-16 sm:py-20 lg:py-24">
        <Container>
          <InsightsBrowser />
        </Container>
      </section>

      <CtaSection
        title="Have a Specific Technical Question?"
        description="If one of these topics reflects a challenge your team is navigating right now, let's start a focused conversation."
      />
    </>
  );
}
