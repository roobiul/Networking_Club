import { createClient } from "@/lib/supabase/server";
import {
  MembersTable,
  type MemberRow,
} from "@/components/dashboard/members-table";

export const dynamic = "force-dynamic";

export default async function AdminMembersPage() {
  const supabase = await createClient();

  const { data } = await supabase
    .from("profiles")
    .select(
      "id, full_name, email, student_id, department, role, created_at",
    )
    .order("created_at", { ascending: false });

  const members: MemberRow[] = (data ?? []) as MemberRow[];

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-widest text-brand-orange">
          Admin · Members
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold">All members</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Search the roster and assign roles. Admins can manage events and
          notices; committees can as well but cannot promote other admins.
        </p>
      </header>

      <MembersTable members={members} />
    </div>
  );
}