import Link from "next/link";
import { RegisterForm } from "./register-form";

type Props = { searchParams: { error?: string } };

export default function RegisterPage({ searchParams }: Props) {
  return (
    <div className="w-full max-w-md">
      <div className="glass-strong rounded-3xl p-8">
        <h1 className="font-display text-3xl font-bold">Become a member</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Join the JSTU Networking Club — get access to labs, events, and the
          member portal.
        </p>

        <RegisterForm error={searchParams.error} />

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-brand-orange hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}