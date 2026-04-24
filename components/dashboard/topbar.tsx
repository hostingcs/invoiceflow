"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/logo";
import {
  LayoutDashboard,
  FileText,
  Users,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/invoices", label: "Invoices", icon: FileText },
  { href: "/clients", label: "Clients", icon: Users },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Topbar() {
  const pathname = usePathname();
  return (
    <header className="lg:hidden border-b border-ink-100 bg-white">
      <div className="flex items-center justify-between px-4 py-3">
        <Link href="/">
          <Logo />
        </Link>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-2 pb-2 no-scrollbar">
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
                "flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium whitespace-nowrap",
                active
                  ? "bg-ink-100 text-ink-900"
                  : "text-ink-600 hover:bg-ink-50"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
