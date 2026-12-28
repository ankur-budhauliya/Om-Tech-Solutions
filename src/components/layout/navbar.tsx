"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu } from "lucide-react";

import { BrandLogo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ServiceIcon } from "@/components/services/service-icon";
import { PRIMARY_NAV } from "@/data/site";
import { SERVICE_CATEGORIES, SERVICES } from "@/data/services";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastHoverOpenRef = useRef<number>(0);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  const handlePointerEnter = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    if (!dropdownOpen) {
      lastHoverOpenRef.current = Date.now();
      setDropdownOpen(true);
    }
  };

  const handleTriggerClick = () => {
    // Prevent a click right after mouseenter from immediately toggling the menu closed
    if (dropdownOpen && Date.now() - lastHoverOpenRef.current < 350) {
      return;
    }
    setDropdownOpen((prev) => !prev);
  };

  const handlePointerLeave = () => {
    closeTimeoutRef.current = setTimeout(() => setDropdownOpen(false), 140);
  };

  const isServicesActive = pathname.startsWith("/services");

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-3 w-px"
      />
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-[background-color,border-color,box-shadow] duration-200 bg-white",
          scrolled
            ? "border-b border-hairline shadow-[0_1px_12px_rgba(16,27,45,0.06)]"
            : "border-b border-hairline/75"
        )}
      >
      <Container>
        <div className="flex h-[74px] items-center justify-between gap-6">
          <Link
            href="/"
            className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal"
            aria-label="Om Tech Solutions home"
            onClick={() => setDropdownOpen(false)}
          >
            <BrandLogo surface="light" priority className="h-9 sm:h-10" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1"
          >
            <div
              ref={menuContainerRef}
              className="relative"
              onMouseEnter={handlePointerEnter}
              onMouseLeave={handlePointerLeave}
            >
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-controls="services-mega-menu"
                onClick={handleTriggerClick}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[14px] font-medium transition-colors cursor-pointer",
                  isServicesActive || dropdownOpen
                    ? "text-royal bg-royal/[0.06]"
                    : "text-navy/85 hover:text-navy hover:bg-surface-muted/80"
                )}
              >
                <span>Services</span>
                <ChevronDown
                  className={cn(
                    "size-4 transition-transform duration-200",
                    dropdownOpen && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <m.div
                    id="services-mega-menu"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed left-1/2 top-[74px] w-[min(94vw,980px)] -translate-x-1/2 pt-2 z-50"
                  >
                    <div className="overflow-hidden rounded-xl border border-hairline bg-white shadow-[0_24px_60px_-20px_rgba(16,27,45,0.18)]">
                      <div className="grid grid-cols-12">
                        <div className="col-span-4 flex flex-col justify-between bg-surface-muted/75 p-6 border-r border-hairline">
                          <div>
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-royal">
                              Capabilities
                            </p>
                            <h3 className="mt-2.5 text-lg font-bold tracking-tight-heading text-navy">
                              Enterprise technology services built to work together.
                            </h3>
                            <p className="mt-2.5 text-[13px] leading-relaxed text-slate-ink">
                              Explore our seven core practices spanning digital experience platforms, data engineering, ERP, mobile, custom software, and advisory.
                            </p>
                          </div>
                          <Link
                            href="/services"
                            onClick={() => setDropdownOpen(false)}
                            className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-royal hover:text-royal-dark transition-colors"
                          >
                            View all services
                            <ArrowRight className="size-3.5" />
                          </Link>
                        </div>

                        <div className="col-span-8 p-6">
                          <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                            {SERVICE_CATEGORIES.map((category) => {
                              const items = SERVICES.filter(
                                (s) => s.categoryId === category.id
                              );
                              return (
                                <div key={category.id} className="space-y-2.5">
                                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-ink">
                                    {category.index} / {category.title}
                                  </p>
                                  <ul className="space-y-1">
                                    {items.map((service) => (
                                      <li key={service.slug}>
                                        <Link
                                          href={`/services/${service.slug}`}
                                          onClick={() => setDropdownOpen(false)}
                                          className="group flex items-start gap-2.5 rounded-lg p-2 -mx-2 transition-colors hover:bg-surface-muted"
                                        >
                                          <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md border border-hairline bg-white text-royal transition-colors group-hover:border-royal/30">
                                            <ServiceIcon
                                              name={service.icon}
                                              className="size-3.5"
                                            />
                                          </span>
                                          <span className="flex flex-col">
                                            <span className="flex items-center gap-1 text-[13px] font-semibold text-navy group-hover:text-royal transition-colors">
                                              {service.shortTitle}
                                              <ArrowUpRight className="size-3 opacity-0 -translate-x-0.5 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                                            </span>
                                            <span className="mt-0.5 text-[12px] leading-snug text-slate-ink line-clamp-1">
                                              {service.focusTags.slice(0, 2).join(" · ")}
                                            </span>
                                          </span>
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            {PRIMARY_NAV.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={item.href === "/contact" ? false : undefined}
                  onClick={() => setDropdownOpen(false)}
                  className={cn(
                    "rounded-md px-3.5 py-2 text-[14px] font-medium transition-colors",
                    active
                      ? "text-royal bg-royal/[0.06]"
                      : "text-navy/85 hover:text-navy hover:bg-surface-muted/80"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Button asChild size="default" className="hidden lg:inline-flex">
              <Link href="/contact" prefetch={false}>
                Let&apos;s Talk
                <ArrowRight className="size-4" />
              </Link>
            </Button>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="Open navigation menu"
                  className="inline-flex lg:hidden size-10 items-center justify-center rounded-md border border-hairline bg-white text-navy hover:bg-surface-muted transition-colors cursor-pointer"
                >
                  <Menu className="size-5" />
                </button>
              </SheetTrigger>
              <SheetContent className="p-0 overflow-y-auto">
                <div className="border-b border-hairline px-5 py-4 pr-14">
                  <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex"
                  >
                    <BrandLogo surface="light" className="h-8" />
                  </Link>
                </div>

                <div className="flex-1 px-5 py-6 space-y-2">
                  <div>
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-expanded={mobileServicesOpen}
                      className="flex w-full items-center justify-between rounded-md px-2 py-2.5 text-[15px] font-semibold text-navy hover:bg-surface-muted cursor-pointer"
                    >
                      <span>Services</span>
                      <ChevronDown
                        className={cn(
                          "size-4 text-slate-ink transition-transform duration-200",
                          mobileServicesOpen && "rotate-180"
                        )}
                      />
                    </button>

                    {mobileServicesOpen && (
                      <div className="mt-1 mb-3 ml-2 border-l border-hairline pl-3 space-y-1">
                        <SheetClose asChild>
                          <Link
                            href="/services"
                            className="block rounded-md px-2.5 py-2 text-[13px] font-semibold text-royal hover:bg-royal/[0.06]"
                          >
                            All Services Overview
                          </Link>
                        </SheetClose>
                        {SERVICES.map((service) => (
                          <SheetClose asChild key={service.slug}>
                            <Link
                              href={`/services/${service.slug}`}
                              className={cn(
                                "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[14px] transition-colors",
                                pathname === `/services/${service.slug}`
                                  ? "bg-royal/[0.06] font-semibold text-royal"
                                  : "text-navy/80 hover:bg-surface-muted hover:text-navy"
                              )}
                            >
                              <ServiceIcon
                                name={service.icon}
                                className="size-4 text-royal shrink-0"
                              />
                              <span>{service.title}</span>
                            </Link>
                          </SheetClose>
                        ))}
                      </div>
                    )}
                  </div>

                  {PRIMARY_NAV.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <SheetClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          className={cn(
                            "block rounded-md px-2 py-2.5 text-[15px] font-semibold transition-colors",
                            active
                              ? "bg-royal/[0.06] text-royal"
                              : "text-navy hover:bg-surface-muted"
                          )}
                        >
                          {item.label}
                        </Link>
                      </SheetClose>
                    );
                  })}
                </div>

                <div className="border-t border-hairline p-5 space-y-3 bg-surface-subtle">
                  <SheetClose asChild>
                    <Button asChild size="lg" className="w-full">
                      <Link href="/contact" prefetch={false}>
                        Let&apos;s Talk
                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                  </SheetClose>
                  <p className="text-center text-xs text-slate-ink">
                    Engineering Digital Excellence.
                  </p>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </Container>
    </header>
    </>
  );
}
