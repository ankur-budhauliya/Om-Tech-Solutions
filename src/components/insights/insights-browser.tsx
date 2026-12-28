"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Clock, Search, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  INSIGHT_CATEGORIES,
  INSIGHTS,
  type InsightArticle,
  type InsightCategory,
} from "@/data/insights";
import { getServiceBySlug } from "@/data/services";
import { cn } from "@/lib/utils";

type FilterValue = "All" | InsightCategory;

export function InsightsBrowser() {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>("All");
  const [query, setQuery] = useState("");
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);

  const featuredArticle = useMemo(
    () => INSIGHTS.find((item) => item.featured) ?? INSIGHTS[0],
    []
  );

  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return INSIGHTS.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchesQuery =
        normalized.length === 0 ||
        article.title.toLowerCase().includes(normalized) ||
        article.excerpt.toLowerCase().includes(normalized) ||
        article.category.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  const showFeaturedBanner =
    selectedCategory === "All" && query.trim().length === 0;

  const gridArticles = showFeaturedBanner
    ? filteredArticles.filter((a) => a.slug !== featuredArticle.slug)
    : filteredArticles;

  const activeRelatedService = activeArticle
    ? getServiceBySlug(activeArticle.relatedServiceSlug)
    : undefined;

  return (
    <div className="space-y-12">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-hairline pb-6">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter insights by category"
        >
          {(["All", ...INSIGHT_CATEGORIES] as FilterValue[]).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer",
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-hairline-strong bg-white text-navy/80 hover:border-royal/40 hover:text-navy"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-ink" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search insights articles"
            className="pl-10 pr-9"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex size-6 items-center justify-center rounded-full text-slate-ink hover:bg-surface-muted hover:text-navy cursor-pointer"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Featured Article */}
      {showFeaturedBanner && (
        <article className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-hairline bg-white lg:grid-cols-12 transition-colors hover:border-royal/35">
          <div className="lg:col-span-5 relative bg-navy text-white p-8 sm:p-10 flex flex-col justify-between bg-arch-grid-dark overflow-hidden min-h-[260px]">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="light">Featured Perspective</Badge>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/70">
                <Clock className="size-3.5" />
                {featuredArticle.readTime}
              </span>
            </div>

            <div className="mt-10 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-electric">
                {featuredArticle.category}
              </p>
              <div className="h-px w-16 bg-electric/60" aria-hidden="true" />
              <p className="text-[13px] text-white/70 leading-relaxed">
                Editorial note prepared by Om Tech Solutions. Conceptual technical guidance — not a verified client case study.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-royal">
                {featuredArticle.label}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight tracking-tight-heading text-navy">
                {featuredArticle.title}
              </h2>
              <p className="text-[16px] leading-[1.7] text-slate-ink">
                {featuredArticle.excerpt}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-hairline">
              <span className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-ink">
                <BookOpen className="size-4 text-royal" />
                {featuredArticle.keyTakeaways.length} key takeaways
              </span>
              <Button
                type="button"
                onClick={() => setActiveArticle(featuredArticle)}
              >
                Read Perspective
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>
        </article>
      )}

      {/* Results Grid */}
      {gridArticles.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gridArticles.map((article) => (
            <article
              key={article.slug}
              className="group flex h-full flex-col justify-between rounded-xl border border-hairline bg-white p-6 sm:p-7 transition-all duration-200 hover:border-royal/35 hover:shadow-[0_18px_40px_-28px_rgba(16,27,45,0.2)]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="default">{article.category}</Badge>
                  <span className="font-mono text-[11px] text-slate-ink">
                    {article.readTime}
                  </span>
                </div>

                <h3 className="text-xl font-bold leading-snug tracking-tight-heading text-navy group-hover:text-royal transition-colors">
                  {article.title}
                </h3>

                <p className="text-[14px] leading-[1.7] text-slate-ink">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-ink">
                  {article.label}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy transition-colors hover:text-royal cursor-pointer"
                >
                  Read article
                  <ArrowUpRight className="size-4 text-royal" />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-hairline bg-surface-subtle p-12 text-center space-y-4">
          <p className="text-lg font-semibold text-navy">
            No articles match your current filter.
          </p>
          <p className="text-sm text-slate-ink">
            Try clearing your search term or viewing all categories.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
          >
            Reset Filters
          </Button>
        </div>
      )}

      {/* Article Reader Dialog */}
      <Dialog
        open={Boolean(activeArticle)}
        onOpenChange={(open) => {
          if (!open) setActiveArticle(null);
        }}
      >
        <DialogContent className="max-w-3xl">
          {activeArticle && (
            <div className="space-y-6">
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <Badge variant="default">{activeArticle.category}</Badge>
                  <span className="font-mono text-[11px] text-slate-ink">
                    {activeArticle.label} · {activeArticle.readTime}
                  </span>
                </div>
                <DialogTitle className="text-2xl sm:text-3xl leading-tight">
                  {activeArticle.title}
                </DialogTitle>
                <DialogDescription className="text-[15px] pt-1">
                  {activeArticle.excerpt}
                </DialogDescription>
              </DialogHeader>

              {/* Key Takeaways Box */}
              <div className="rounded-xl border border-royal/15 bg-royal/[0.04] p-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-royal mb-3">
                  Key Takeaways
                </p>
                <ul className="space-y-2 text-[14px] leading-relaxed text-navy">
                  {activeArticle.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-royal" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Body Sections */}
              <div className="space-y-6">
                {activeArticle.sections.map((section) => (
                  <div key={section.heading} className="space-y-3">
                    <h4 className="text-lg font-bold tracking-tight-heading text-navy">
                      {section.heading}
                    </h4>
                    {section.paragraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-[15px] leading-[1.75] text-slate-ink"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="space-y-2 pt-1 text-[14px] leading-relaxed text-navy/90">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-navy/40" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              {/* Footer note + related service CTA */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-hairline pt-5">
                <p className="text-[12px] text-slate-ink max-w-sm">
                  Published as editorial technical guidance by Om Tech Solutions.
                </p>
                {activeRelatedService && (
                  <Button asChild size="default">
                    <Link
                      href={`/services/${activeRelatedService.slug}`}
                      onClick={() => setActiveArticle(null)}
                    >
                      Explore {activeRelatedService.shortTitle}
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
