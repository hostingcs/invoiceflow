"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { Badge } from "@/components/ui/badge";
import {
  LayoutDashboard,
  FileText,
  Users,
  Settings,
  LogOut,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

const nav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/invoices", label: "Invoices", icon: FileText },
  { href: "/clients", label: "Clients", icon: Users },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar({
  user,
  plan,
  isAdmin,
}: {
  user: { name: string | null; email: string };
  plan: string;
  isAdmin: boolean;
}) {
  const pathname = usePathname();
  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-ink-100 bg-white">
      <div className="p-5">
        <Link href="/">
          <Logo />
        </Link>
      </div>
      <nav className="flex-1 px-3 space-y-0.5">
        {nav.map((item) => {
          const active =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-ink-100 text-ink-900"
                  : "text-ink-600 hover:bg-ink-50 hover:text-ink-900"
              )}
            >
              <item.icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  active ? "text-brand-600" : "text-ink-400"
                )}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {isAdmin && (
        <Link
          href="/admin"
          className="mx-3 mb-3 flex items-center gap-2 rounded-xl border border-ink-200 bg-gradient-to-b from-white to-ink-50 px-3 py-2 text-sm font-medium text-ink-700 hover:border-brand-200 hover:text-ink-900"
        >
          <ShieldCheck className="h-4 w-4 text-brand-600" />
          Admin panel
        </Link>
      )}

      {plan === "free" && (
        <div className="mx-3 mb-3 p-4 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white relative overflow-hidden">
          <div className="absolute -top-4 -right-4 h-16 w-16 rounded-full bg-white/10 blur-xl" />
          <div className="relative">
            <div className="flex items-center gap-1.5 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5" />
              Upgrade to Pro
            </div>
            <p className="mt-2 text-[13px] leading-snug text-brand-50/90">
              Unlimited invoices, custom branding, and more.
            </p>
            <Link
              href="/settings#billing"
              className="mt-3 inline-flex items-center text-xs font-medium text-white underline-offset-4 hover:underline"
            >
              See plans →
            </Link>
          </div>
        </div>
      )}

      <div className="mx-3 mb-3 p-3 rounded-2xl border border-ink-100 bg-ink-50/40">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-brand-300 to-brand-600 flex items-center justify-center text-sm font-medium text-white">
            {(user.name ?? user.email)[0]?.toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-ink-900 truncate">
              {user.name ?? user.email}
            </div>
            <div className="text-xs text-ink-500 truncate">{user.email}</div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <Badge
            variant={plan === "pro" ? "brand" : "default"}
            className="text-[10px]"
          >
            {plan === "pro" ? "PRO" : "FREE"}
          </Badge>
          <form action="/api/auth/logout" method="POST">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 text-xs text-ink-500 hover:text-ink-900"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
