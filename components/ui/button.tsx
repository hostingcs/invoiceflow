import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-ink-900 text-white shadow-sm hover:bg-ink-800 active:translate-y-[1px]",
        brand:
          "bg-gradient-to-b from-brand-500 to-brand-700 text-white shadow-[0_1px_0_oklch(1_0_0/0.18)_inset,0_8px_24px_-8px_oklch(0.42_0.18_270/0.6)] hover:from-brand-500 hover:to-brand-600 active:translate-y-[1px]",
        outline:
          "border border-ink-200 bg-white text-ink-900 hover:bg-ink-50 hover:border-ink-300",
        ghost: "hover:bg-ink-100 text-ink-700",
        destructive:
          "bg-red-600 text-white shadow-sm hover:bg-red-700 active:translate-y-[1px]",
        link: "text-brand-700 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5",
        sm: "h-8 px-3 text-xs",
        lg: "h-12 px-7 text-base",
        icon: "h-10 w-10",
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
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
