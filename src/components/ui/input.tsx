import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        data-slot="input"
        className={cn(
          "flex h-11 w-full rounded-md border border-hairline-strong bg-white px-3.5 py-2 text-sm text-navy placeholder:text-slate-ink/70 transition-colors duration-150 focus-visible:border-royal focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-royal/20 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
