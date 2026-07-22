import Link from "next/link";
import { Bell, Pin } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function DashboardNoticesPage() {
  const supabase = await createClient();
  const { data: notices } = await supabase
    .from("notices")
    .select("*")
    .order("pinned", { ascending: false })
    .order("published_at", { ascending: false });

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-widest text-brand-orange">
          Notices
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold">Member notices</h1>
      </header>

      {!notices?.length ? (
        <Card>
          <p className="text-sm text-muted-foreground">
            No notices yet.{" "}
            <Link href="/#notice" className="text-brand-orange hover:underline">
              See public announcements
            </Link>
            .
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {notices.map((n) => (
            <Card key={n.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold">
                    {n.title}
                  </h3>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    {new Date(n.published_at).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </div>
                </div>
                {n.pinned && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-orange/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-orange">
                    <Pin className="h-3 w-3" />
                    Pinned
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{n.body}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}