import { ShieldCheck, ShieldX } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Logo } from "@/components/logo";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function VerifyPage({
  params,
}: {
  params: { memberId: string };
}) {
  const supabase = await createClient();
  const memberId = params.memberId.toUpperCase();

  const { data: profiles } = await supabase
    .from("profiles")
    .select("id, full_name, student_id, role")
    .limit(50);

  const match = profiles?.find((p) => p.id.slice(0, 8).toUpperCase() === memberId);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-charcoal p-6 text-white">
      <div className="absolute inset-0 -z-10 circuit-bg opacity-50" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-orange/10 via-transparent to-transparent" />

      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl">
        <Link href="/" className="flex items-center gap-3">
          <Logo className="h-10 w-10" />
          <span className="font-display text-sm font-bold">
            JSTU Networking Club
          </span>
        </Link>

        {match ? (
          <div className="mt-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-success/15 text-brand-success">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-bold">
              Verified member
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              This card belongs to a registered JSTU Networking Club member.
            </p>
            <div className="mt-6 space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name</span>
                <span className="font-medium">{match.full_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Student ID</span>
                <span className="font-mono">{match.student_id ?? "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Role</span>
                <span className="font-medium capitalize">{match.role}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Member ID</span>
                <span className="font-mono text-brand-orange">#{memberId}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/15 text-destructive">
              <ShieldX className="h-7 w-7" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-bold">
              Not recognised
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              We couldn&apos;t find a member with this ID. The card may be invalid
              or revoked.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}