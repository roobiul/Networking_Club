import Link from "next/link";
import { LoginForm } from "./login-form";

type Props = {
  searchParams: { error?: string; registered?: string; redirect?: string };
};

export default function LoginPage({ searchParams }: Props) {
  return (
    <div className="w-full max-w-md">
      <div className="glass-strong rounded-3xl p-8">
        <h1 className="font-display text-3xl font-bold">Welcome back</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Sign in to access the member portal, learning hub, and your member
          card.
        </p>

        {searchParams.registered && (
          <div className="mt-4 rounded-xl border border-brand-success/40 bg-brand-success/10 px-3 py-2 text-xs text-brand-success">
            Account created. Check your email to confirm before signing in.
          </div>
        )}

        <LoginForm
          error={searchParams.error}
          redirect={searchParams.redirect}
        />

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-medium text-brand-orange hover:underline"
          >
            Become a member
          </Link>
        </p>
      </div>
    </div>
  );
}