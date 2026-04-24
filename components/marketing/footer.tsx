import Link from "next/link";
import { Logo } from "@/components/ui/logo";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-ink-100 bg-ink-50/40">
      <div className="mx-auto max-w-6xl px-6 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4 lg:col-span-2 max-w-sm">
          <Logo />
          <p className="text-sm text-ink-500">
            InvoiceFlow is the modern invoicing app for freelancers and small
            teams. Send beautiful invoices in seconds.
          </p>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-ink-500">
            Product
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-700">
            <li>
              <Link href="/#features" className="hover:text-ink-900">
                Features
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="hover:text-ink-900">
                Pricing
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="hover:text-ink-900">
                FAQ
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-ink-500">
            Legal
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-700">
            <li>
              <Link href="/#" className="hover:text-ink-900">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/#" className="hover:text-ink-900">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/#" className="hover:text-ink-900">
                Cookies
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-100">
        <div className="mx-auto max-w-6xl px-6 py-6 flex items-center justify-between text-xs text-ink-500">
          <span>
            © {new Date().getFullYear()} InvoiceFlow. All rights reserved.
          </span>
          <span>Made with care for freelancers.</span>
        </div>
      </div>
    </footer>
  );
}
