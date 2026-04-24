"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeftRight,
  Gauge,
  Users,
  FileText,
  Mail,
  LogOut,
  ShieldCheck,
} from "lucide-react";

const nav = [
  { href: "/admin", label: "Overview", icon: Gauge },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/invoices", label: "Invoices", icon: FileText },
  { href: "/admin/emails", label: "Email log", icon: Mail },
];

export function AdminSidebar({ user }: { user: { name: string | null; email: string } }) {
  const pathname = usePathname();
  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-ink-100 bg-gradient-to-b from-ink-950 to-ink-900 text-white">
      <div className="p-5 flex items-center gap-2">
        <Logo mark className="[&>div:first-child]:from-white [&>div:first-child]:to-white/80" />
        <span className="font-semibold tracking-tight">Admin</span>
        <Badge variant="brand" className="ml-auto bg-white/10 text-white ring-white/20">
          <ShieldCheck className="h-3 w-3" />
          Staff
        </Badge>
      </div>
      <nav className="flex-1 px-3 space-y-0.5">
        {nav.map((item) => {
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-white/10 text-white"
                  : "text-ink-300 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mx-3 mb-3 p-3 rounded-2xl bg-white/5 border border-white/10">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-brand-300 to-brand-600 flex items-center justify-center text-sm font-medium text-white">
            {(user.name ?? user.email)[0]?.toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-white truncate">
              {user.name ?? user.email}
            </div>
            <div className="text-xs text-ink-300 truncate">{user.email}</div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-ink-300">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1 hover:text-white"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            User view
          </Link>
          <form action="/api/auth/logout" method="POST">
            <button
              type="submit"
              className="inline-flex items-center gap-1 hover:text-white"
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
