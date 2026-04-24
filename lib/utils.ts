import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(
  amount: number,
  currency: string = "USD",
  locale: string = "en-US"
) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(amount);
}

export function formatDate(date: Date | string, opts?: Intl.DateTimeFormatOptions) {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    ...opts,
  }).format(d);
}

export function generateInvoiceNumber(last?: string | null) {
  const now = new Date();
  const year = now.getFullYear();
  if (!last) return `INV-${year}-0001`;
  const match = last.match(/-(\d{4})-(\d+)$/);
  if (!match) return `INV-${year}-0001`;
  const [, lastYear, lastSeq] = match;
  if (Number(lastYear) !== year) return `INV-${year}-0001`;
  const next = String(Number(lastSeq) + 1).padStart(4, "0");
  return `INV-${year}-${next}`;
}
