import * as React from "react";
import { cn } from "@/lib/utils";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => {
  return (
    <select
      ref={ref}
      className={cn(
        "flex h-10 w-full appearance-none rounded-xl border border-ink-200 bg-white px-3.5 py-2 text-sm shadow-[0_1px_0_oklch(1_0_0/0.5)_inset,0_1px_2px_oklch(0_0_0/0.03)] transition-colors",
        "bg-[url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20' stroke='currentColor' stroke-width='1.5'><path d='M6 8l4 4 4-4'/></svg>\")] bg-[length:16px] bg-[right_12px_center] bg-no-repeat pr-10 text-ink-700",
        "focus-visible:outline-none focus-visible:border-brand-400 focus-visible:ring-4 focus-visible:ring-brand-100",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
});
Select.displayName = "Select";
