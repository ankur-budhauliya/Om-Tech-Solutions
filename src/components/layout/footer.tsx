import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { BrandLogo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { SITE } from "@/data/site";
import { SERVICES } from "@/data/services";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white border-t border-white/10">
      <Container className="pt-16 pb-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex" aria-label="Om Tech Solutions home">
              <BrandLogo surface="dark" className="h-10 sm:h-11" />
            </Link>
            <p className="max-w-sm text-[14px] leading-[1.7] text-white/70">
              {SITE.tagline} We partner with organizations to design, build, and modernize enterprise platforms, analytics foundations, and resilient software systems.
            </p>
            <div className="pt-2">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/65 mb-3">
                Social Channels (Placeholder Links)
              </p>
              <div className="flex flex-wrap gap-2">
                {SITE.social.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="inline-flex items-center gap-1 rounded-md border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/75 transition-colors hover:border-electric/50 hover:text-white"
                  >
                    {item.label}
                    <ArrowUpRight className="size-3 text-electric/70" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "All Services", href: "/services" },
                { label: "Industries", href: "/industries" },
                { label: "Insights", href: "/insights" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={link.href === "/contact" ? false : undefined}
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric">
              Services
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/72 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric">
              Contact Information
            </h3>
            <ul className="space-y-3.5 text-[14px] text-white/72">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-electric" />
                <span>{SITE.contact.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-electric" />
                <span>{SITE.contact.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-electric" />
                <span>{SITE.contact.location}</span>
              </li>
            </ul>
            <p className="rounded-lg border border-white/15 bg-white/[0.04] p-3 text-[12px] leading-relaxed text-white/70">
              Contact details above are editable placeholders pending verified company information.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-white/65">
            &copy; {year} {SITE.copyrightHolder}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6 text-[13px]">
            <Link
              href="/privacy"
              className="text-white/70 transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-white/70 transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
