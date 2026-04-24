import Link from "next/link";
import { SignupForm } from "./signup-form";

export default function SignupPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl leading-tight tracking-tight text-ink-900">
          Create your account.
        </h1>
        <p className="mt-2 text-sm text-ink-500">
          Start sending beautiful invoices in under a minute.
        </p>
      </div>
      <SignupForm />
      <p className="text-sm text-ink-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-brand-700 underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
