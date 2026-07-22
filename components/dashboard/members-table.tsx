"use client";

import * as React from "react";
import { toast } from "sonner";
import { updateMemberRole } from "@/lib/admin/actions";

type MemberRole = "member" | "committee" | "admin";

export type MemberRow = {
  id: string;
  full_name: string | null;
  email: string | null;
  student_id: string | null;
  department: string | null;
  role: string;
  created_at: string;
};

export function MembersTable({ members }: { members: MemberRow[] }) {
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return members;
    return members.filter((m) => {
      return (
        m.full_name?.toLowerCase().includes(q) ||
        m.email?.toLowerCase().includes(q) ||
        m.student_id?.toLowerCase().includes(q) ||
        m.department?.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q)
      );
    });
  }, [members, query]);

  async function handleChange(id: string, role: MemberRole) {
    const fd = new FormData();
    fd.set("id", id);
    fd.set("role", role);
    try {
      await updateMemberRole(fd);
      toast.success("Role updated");
    } catch (err) {
      toast.error((err as Error).message);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <input
          type="search"
          placeholder="Search by name, email, ID, department…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full max-w-sm rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white placeholder:text-muted-foreground outline-none focus:border-brand-orange/50"
        />
        <div className="text-xs text-muted-foreground">
          {filtered.length} of {members.length} members
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10">
        <table className="w-full text-sm">
          <thead className="bg-white/[0.04] text-left text-[10px] uppercase tracking-widest text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Member</th>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3">Joined</th>
              <th className="px-4 py-3">Role</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((m) => (
              <tr
                key={m.id}
                className="border-t border-white/10 transition-colors hover:bg-white/[0.03]"
              >
                <td className="px-4 py-3">
                  <div className="font-medium text-white">
                    {m.full_name ?? "—"}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {m.email ?? "—"}
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-xs">
                  {m.student_id ?? "—"}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {m.department ?? "—"}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(m.created_at).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
                <td className="px-4 py-3">
                  <select
                    defaultValue={m.role}
                    onChange={(e) =>
                      handleChange(m.id, e.target.value as MemberRole)
                    }
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-xs text-white outline-none focus:border-brand-orange/50"
                  >
                    <option value="member">member</option>
                    <option value="committee">committee</option>
                    <option value="admin">admin</option>
                  </select>
                </td>
              </tr>
            ))}
            {!filtered.length && (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center text-sm text-muted-foreground"
                >
                  No members match &ldquo;{query}&rdquo;.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}