import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold tracking-[-0.005em] transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal",
  {
    variants: {
      variant: {
        default:
          "bg-royal text-white hover:bg-royal-dark active:scale-[0.99] shadow-[0_1px_2px_rgba(16,27,45,0.08)]",
        navy:
          "bg-navy text-white hover:bg-navy-soft active:scale-[0.99]",
        outline:
          "border border-hairline-strong bg-white text-navy hover:border-navy/40 hover:bg-surface-muted/70",
        "outline-light":
          "border border-white/25 bg-white/5 text-white hover:bg-white/12 hover:border-white/45",
        secondary:
          "bg-surface-muted text-navy hover:bg-hairline/80",
        ghost:
          "text-navy hover:bg-surface-muted hover:text-royal",
        link:
          "text-royal underline-offset-4 hover:underline p-0 h-auto",
        white:
          "bg-white text-navy hover:bg-surface-muted active:scale-[0.99]",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 px-4 text-[13px]",
        lg: "h-12 px-7 text-[15px]",
        xl: "h-13 px-8 text-[15px]",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        data-slot="button"
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
