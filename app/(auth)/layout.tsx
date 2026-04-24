import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");
  return (
    <div className="min-h-svh flex flex-col">
      <header className="px-6 py-5">
        <Link href="/">
          <Logo />
        </Link>
      </header>
      <main className="flex-1 grid lg:grid-cols-2">
        <div className="flex items-center justify-center p-6 sm:p-12">
          <div className="w-full max-w-sm">{children}</div>
        </div>
        <aside className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-ink-50 border-l border-ink-100">
          <div className="absolute inset-0 bg-dots opacity-40" />
          <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-brand-300/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-10 h-80 w-80 rounded-full bg-brand-200/30 blur-3xl" />
          <div className="relative z-10 flex flex-col justify-center p-14 max-w-md">
            <blockquote className="font-display text-4xl leading-tight tracking-tight text-ink-900">
              &ldquo;I switched all my clients over the weekend. My invoices
              finally look as professional as the work.&rdquo;
            </blockquote>
            <div className="mt-8 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-300 to-brand-600" />
              <div>
                <div className="text-sm font-medium text-ink-900">
                  Mira Okafor
                </div>
                <div className="text-xs text-ink-500">
                  Independent brand designer
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
