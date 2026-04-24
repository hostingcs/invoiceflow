import { cn } from "@/lib/utils";

export function Logo({
  className,
  mark = false,
}: {
  className?: string;
  mark?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative inline-flex h-7 w-7 items-center justify-center rounded-[9px] bg-gradient-to-b from-brand-400 to-brand-700 shadow-[0_1px_0_oklch(1_0_0/0.3)_inset,0_4px_10px_-2px_oklch(0.42_0.18_270/0.45)]">
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          className="text-white"
        >
          <path
            d="M2 3.25C2 2.56 2.56 2 3.25 2h5.5C9.44 2 10 2.56 10 3.25V11l-2-1.25L6 11 4 9.75 2 11V3.25Z"
            fill="currentColor"
            fillOpacity="0.95"
          />
          <path
            d="M11 5.5c.83 0 1.5.67 1.5 1.5v3.75C12.5 11.44 11.94 12 11.25 12H7"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            strokeOpacity="0.9"
          />
        </svg>
      </div>
      {!mark && (
        <span className="text-[17px] font-semibold tracking-tight text-ink-900">
          InvoiceFlow
        </span>
      )}
    </div>
  );
}
