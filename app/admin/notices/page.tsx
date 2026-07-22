import { Pin } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/card";
import { NoticeForm } from "@/components/dashboard/notice-form";

export const dynamic = "force-dynamic";

export default async function AdminNoticesPage() {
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
          Admin · Notices
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold">Manage notices</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Publish announcements visible on the public site and member
          dashboard.
        </p>
      </header>

      <NoticeForm />

      {!notices?.length ? (
        <Card>
          <p className="text-sm text-muted-foreground">
            No notices yet. Click <span className="text-brand-orange">New notice</span>{" "}
            to publish the first one.
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {notices.map((n) => (
            <Card key={n.id} className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold">
                    {n.title}
                  </h3>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    Published{" "}
                    {new Date(n.published_at).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </div>
                  <p className="mt-3 whitespace-pre-line text-sm text-muted-foreground">
                    {n.body}
                  </p>
                </div>
                {n.pinned && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-orange/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-orange">
                    <Pin className="h-3 w-3" />
                    Pinned
                  </span>
                )}
              </div>

              <NoticeForm notice={n} />
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}