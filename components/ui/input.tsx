import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-xl border border-ink-200 bg-white px-3.5 py-2 text-sm shadow-[0_1px_0_oklch(1_0_0/0.5)_inset,0_1px_2px_oklch(0_0_0/0.03)] transition-colors",
        "placeholder:text-ink-400",
        "focus-visible:outline-none focus-visible:border-brand-400 focus-visible:ring-4 focus-visible:ring-brand-100",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-ink-700",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";
