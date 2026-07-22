import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminSidebar } from "@/components/dashboard/admin-sidebar";

export const dynamic = "force-dynamic";

const ALLOWED_ROLES = new Set(["admin", "committee"]);

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) notFound();

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role, email")
    .eq("id", user.id)
    .single();

  if (!profile || !ALLOWED_ROLES.has(profile.role ?? "member")) notFound();

  return (
    <div className="min-h-screen bg-brand-charcoal text-white">
      <div className="absolute inset-0 -z-10 circuit-bg opacity-40" />
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 lg:px-8">
        <AdminSidebar
          fullName={profile.full_name ?? user.email?.split("@")[0] ?? "Admin"}
          role={profile.role}
          email={profile.email ?? user.email ?? ""}
        />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}