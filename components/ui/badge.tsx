import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-ink-100 text-ink-700",
        brand: "bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100",
        success:
          "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-100",
        warning: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-100",
        danger: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-100",
        outline: "border border-ink-200 text-ink-700",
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

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
