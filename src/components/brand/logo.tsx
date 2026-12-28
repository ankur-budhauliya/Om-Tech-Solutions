import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export const BRAND_ASSETS = {
  logoLightSurface: {
    src: "/brand/om-tech-logo.svg",
    width: 1196,
    height: 289,
    alt: "OM Tech Solutions",
  },
  logoDarkSurface: {
    src: "/brand/om-tech-logo-dark.svg",
    width: 1196,
    height: 289,
    alt: "OM Tech Solutions",
  },
  logoMonochrome: {
    src: "/brand/om-tech-logo-mono.svg",
    width: 1196,
    height: 289,
    alt: "OM Tech Solutions",
  },
  mark: {
    src: "/brand/om-tech-mark.svg",
    width: 490,
    height: 292,
    alt: "OM Tech Solutions icon",
  },
} as const;

export interface BrandLogoProps {
  /** Surface background where the logo sits: "light" (default) or "dark". */
  surface?: "light" | "dark";
  /** Render only the official standalone icon mark instead of the full horizontal logo. */
  variant?: "full" | "mark";
  /** Display height class controlling responsive sizing while preserving exact aspect ratio. */
  className?: string;
  /** Mark above-the-fold logos as high priority for LCP. */
  priority?: boolean;
}

export function BrandLogo({
  surface = "light",
  variant = "full",
  className,
  priority = false,
}: BrandLogoProps) {
  const asset =
    variant === "mark"
      ? BRAND_ASSETS.mark
      : surface === "dark"
        ? BRAND_ASSETS.logoDarkSurface
        : BRAND_ASSETS.logoLightSurface;

  return (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      priority={priority}
      unoptimized
      className={cn(
        "block w-auto shrink-0 select-none object-contain",
        variant === "mark" ? "h-8" : "h-9 sm:h-10",
        className
      )}
    />
  );
}
