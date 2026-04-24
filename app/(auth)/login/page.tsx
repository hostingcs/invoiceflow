import Link from "next/link";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl leading-tight tracking-tight text-ink-900">
          Welcome back.
        </h1>
        <p className="mt-2 text-sm text-ink-500">
          Sign in to pick up where you left off.
        </p>
      </div>
      <LoginForm />
      <p className="text-sm text-ink-500">
        Don&apos;t have an account yet?{" "}
        <Link
          href="/signup"
          className="font-medium text-brand-700 underline-offset-4 hover:underline"
        >
          Create one
        </Link>
      </p>
    </div>
  );
}
