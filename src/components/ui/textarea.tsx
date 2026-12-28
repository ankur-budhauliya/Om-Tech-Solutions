import * as React from "react";

import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-[132px] w-full resize-y rounded-md border border-hairline-strong bg-white px-3.5 py-3 text-sm leading-relaxed text-navy placeholder:text-slate-ink/70 transition-colors duration-150 focus-visible:border-royal focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-royal/20 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
