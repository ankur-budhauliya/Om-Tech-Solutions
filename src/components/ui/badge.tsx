import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.04em] uppercase transition-colors whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-royal/15 bg-royal/8 text-royal",
        navy: "border-navy/15 bg-navy text-white",
        muted: "border-hairline bg-surface-muted text-slate-ink",
        outline: "border-hairline-strong bg-white text-navy",
        light: "border-white/20 bg-white/10 text-electric",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
