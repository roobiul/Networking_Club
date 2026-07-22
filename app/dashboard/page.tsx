import Link from "next/link";
import { Calendar, Cpu, IdCard, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function DashboardOverviewPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [{ data: profile }, { data: progress }, { count: eventCount }] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("full_name, student_id, department, batch")
        .eq("id", user!.id)
        .single(),
      supabase
        .from("learning_progress")
        .select("device_key")
        .eq("profile_id", user!.id),
      supabase
        .from("events")
        .select("*", { count: "exact", head: true })
        .gte("starts_at", new Date().toISOString()),
    ]);

  const stats = [
    {
      label: "Devices mastered",
      value: progress?.length ?? 0,
      icon: Cpu,
      href: "/dashboard/learning-hub",
    },
    {
      label: "Upcoming events",
      value: eventCount ?? 0,
      icon: Calendar,
      href: "/dashboard/events",
    },
    {
      label: "Member since",
      value: new Date(user!.created_at).toLocaleDateString("en-GB", {
        month: "short",
        year: "numeric",
      }),
      icon: Sparkles,
      href: "/dashboard/profile",
    },
  ];

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs uppercase tracking-widest text-brand-orange">
          Overview
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold">
          Welcome back, {profile?.full_name?.split(" ")[0] ?? "Member"} 👋
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Here&apos;s a snapshot of your activity in the club.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Link
              key={s.label}
              href={s.href}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition-colors hover:border-brand-orange/40"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </span>
                <Icon className="h-4 w-4 text-brand-orange" />
              </div>
              <div className="mt-3 font-display text-3xl font-bold">
                {s.value}
              </div>
            </Link>
          );
        })}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Your member card</CardTitle>
            <CardDescription>
              Show this card at events to verify membership.
            </CardDescription>
          </CardHeader>
          <Link
            href="/dashboard/member-card"
            className="btn-secondary inline-flex w-full items-center justify-center"
          >
            <IdCard className="h-4 w-4" />
            Open member card
          </Link>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>3D Learning Hub</CardTitle>
            <CardDescription>
              Explore networking devices interactively and track progress.
            </CardDescription>
          </CardHeader>
          <Link
            href="/dashboard/learning-hub"
            className="btn-primary inline-flex w-full items-center justify-center"
          >
            <Cpu className="h-4 w-4" />
            Continue learning
          </Link>
        </Card>
      </section>
    </div>
  );
}