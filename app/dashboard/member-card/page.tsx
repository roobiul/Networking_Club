import { IdCard } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { createClient } from "@/lib/supabase/server";
import { Logo } from "@/components/logo";

export const dynamic = "force-dynamic";

export default async function MemberCardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, student_id, department, batch, role")
    .eq("id", user!.id)
    .single();

  const memberId = user!.id.slice(0, 8).toUpperCase();
  const verifyUrl = `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/verify/${memberId}`;

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-widest text-brand-orange">
          Member card
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold">Your digital ID</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Scan the QR to verify membership. Works offline after first load.
        </p>
      </header>

      <div className="flex justify-center">
        <article className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-brand-charcoal via-brand-charcoal to-black p-6 text-white shadow-[0_30px_80px_rgba(255,107,0,0.25)]">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-orange/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-brand-orange-soft/20 blur-3xl" />

          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Logo className="h-10 w-10" />
              <div>
                <div className="font-display text-xs font-bold uppercase tracking-widest">
                  JSTU Networking Club
                </div>
                <div className="text-[10px] uppercase tracking-widest text-brand-orange">
                  Official Member
                </div>
              </div>
            </div>
            <IdCard className="h-6 w-6 text-brand-orange" />
          </div>

          <div className="relative mt-8 flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-orange text-2xl font-bold text-white">
              {profile?.full_name?.[0]?.toUpperCase() ?? "?"}
            </div>
            <div className="min-w-0">
              <div className="truncate font-display text-lg font-bold">
                {profile?.full_name ?? "Member"}
              </div>
              <div className="text-xs text-muted-foreground">
                {profile?.student_id ?? "—"} · {profile?.department ?? "—"}
              </div>
              {profile?.batch && (
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground/70">
                  Batch {profile.batch}
                </div>
              )}
            </div>
          </div>

          <div className="relative mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                Role
              </div>
              <div className="mt-0.5 text-sm font-semibold capitalize">
                {profile?.role ?? "member"}
              </div>
              <div className="mt-3 text-[10px] uppercase tracking-widest text-muted-foreground">
                Member ID
              </div>
              <div className="font-mono text-sm tracking-widest text-brand-orange">
                #{memberId}
              </div>
            </div>
            <div className="rounded-xl bg-white p-2">
              <QRCodeSVG
                value={verifyUrl}
                size={96}
                bgColor="#FFFFFF"
                fgColor="#171C24"
                level="M"
              />
            </div>
          </div>

          <div className="relative mt-4 text-center text-[10px] uppercase tracking-widest text-muted-foreground/70">
            Issued {new Date(user!.created_at).toLocaleDateString("en-GB")}
          </div>
        </article>
      </div>
    </div>
  );
}