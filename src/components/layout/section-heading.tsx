import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  as: HeadingTag = "h2",
  className,
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "mx-auto max-w-2xl items-center text-center" : "max-w-3xl",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em]",
            isDark ? "text-electric" : "text-royal"
          )}
        >
          <span
            className={cn(
              "h-px w-6 shrink-0",
              isDark ? "bg-electric" : "bg-royal"
            )}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <HeadingTag
        className={cn(
          "font-bold tracking-tight-heading text-balance",
          HeadingTag === "h1"
            ? "text-4xl leading-[1.08] sm:text-5xl lg:text-[56px]"
            : "text-3xl leading-[1.12] sm:text-4xl lg:text-[42px]",
          isDark ? "text-white" : "text-navy"
        )}
      >
        {title}
      </HeadingTag>
      {description && (
        <p
          className={cn(
            "text-base leading-[1.7] sm:text-[17px]",
            align === "center" ? "max-w-xl" : "max-w-2xl",
            isDark ? "text-white/75" : "text-slate-ink"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
