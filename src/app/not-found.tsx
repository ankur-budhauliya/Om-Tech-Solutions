import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32 bg-surface-subtle border-b border-hairline">
      <Container size="narrow" className="text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal">
          Error 404
        </p>
        <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight-heading text-navy">
          This page could not be found.
        </h1>
        <p className="mt-4 mx-auto max-w-lg text-base leading-relaxed text-slate-ink">
          The page you are looking for may have moved or does not exist. Explore our core services or return to the homepage.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Button asChild size="lg">
            <Link href="/">
              <ArrowLeft className="size-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/services">
              Explore Services
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
