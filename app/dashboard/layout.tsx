import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DashboardSidebar } from "@/components/dashboard/sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?redirect=/dashboard");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role, student_id")
    .eq("id", user.id)
    .single();

  return (
    <div className="min-h-screen bg-brand-charcoal text-white">
      <div className="absolute inset-0 -z-10 circuit-bg opacity-40" />
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 lg:px-8">
        <DashboardSidebar
          fullName={profile?.full_name ?? user.email?.split("@")[0] ?? "Member"}
          role={profile?.role ?? "member"}
          email={user.email ?? ""}
        />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}