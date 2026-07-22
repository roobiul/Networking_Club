import { Calendar } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/card";
import { EventForm } from "@/components/dashboard/event-form";

export const dynamic = "force-dynamic";

export default async function AdminEventsPage() {
  const supabase = await createClient();

  const { data: events } = await supabase
    .from("events")
    .select("*")
    .order("starts_at", { ascending: false });

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-widest text-brand-orange">
          Admin · Events
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold">Manage events</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Create, edit, or remove events shown on the public site and member
          dashboard.
        </p>
      </header>

      <EventForm />

      {!events?.length ? (
        <Card>
          <p className="text-sm text-muted-foreground">
            No events yet. Click <span className="text-brand-orange">New event</span>{" "}
            to add the first one.
          </p>
        </Card>
      ) : (
        <div className="grid gap-3">
          {events.map((event) => (
            <Card key={event.id} className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-widest text-brand-orange">
                    {event.category} · {event.status}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold">
                    {event.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {event.description}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  {new Date(event.starts_at).toLocaleString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  <span className="ml-2">· {event.location}</span>
                </div>
              </div>

              <EventForm event={event} />
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}