import { Mail, GraduationCap, Hash, Calendar } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user!.id)
    .single();

  const fields = [
    { label: "Full name", value: profile?.full_name, icon: GraduationCap },
    { label: "Email", value: user!.email, icon: Mail },
    { label: "Student ID", value: profile?.student_id, icon: Hash },
    {
      label: "Department",
      value: profile?.department,
      icon: GraduationCap,
    },
    {
      label: "Member since",
      value: new Date(user!.created_at).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      icon: Calendar,
    },
  ];

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-widest text-brand-orange">
          Profile
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold">Your details</h1>
      </header>

      <Card>
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-orange text-2xl font-bold text-white">
            {profile?.full_name?.[0]?.toUpperCase() ?? "?"}
          </div>
          <div>
            <div className="font-display text-xl font-bold">
              {profile?.full_name ?? "Member"}
            </div>
            <span className="mt-1 inline-flex rounded-full bg-brand-orange/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-orange">
              {profile?.role ?? "member"}
            </span>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {fields.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <Icon className="h-4 w-4 text-brand-orange" />
              <div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  {label}
                </div>
                <div className="text-sm font-medium">{value ?? "—"}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}