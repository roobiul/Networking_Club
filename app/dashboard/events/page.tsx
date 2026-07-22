import Link from "next/link";
import { Calendar, MapPin, Clock } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/card";
import { RsvpButton } from "@/components/dashboard/rsvp-button";

export const dynamic = "force-dynamic";

export default async function DashboardEventsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [{ data: events }, { data: myRsvps }, { data: counts }] =
    await Promise.all([
      supabase
        .from("events")
        .select(
          "id, title, description, category, location, starts_at, status, ends_at",
        )
        .order("starts_at", { ascending: false }),
      user
        ? supabase
            .from("event_rsvps")
            .select("event_id")
            .eq("profile_id", user.id)
        : Promise.resolve({ data: [] as { event_id: string }[] }),
      // Aggregate counts grouped by event_id.
      supabase.from("event_rsvps").select("event_id"),
    ]);

  const mySet = new Set((myRsvps ?? []).map((r) => r.event_id));
  const countsByEvent = new Map<string, number>();
  for (const row of counts ?? []) {
    countsByEvent.set(
      row.event_id,
      (countsByEvent.get(row.event_id) ?? 0) + 1,
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-widest text-brand-orange">
          Events
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold">Club events</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          RSVP to let the committee know you&apos;re coming.
        </p>
      </header>

      {!events?.length ? (
        <Card>
          <p className="text-sm text-muted-foreground">
            No events scheduled yet. Check the{" "}
            <Link
              href="/#events"
              className="text-brand-orange hover:underline"
            >
              public site
            </Link>{" "}
            for upcoming workshops and meetups.
          </p>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {events.map((event) => {
            const rsvped = mySet.has(event.id);
            const attendees = countsByEvent.get(event.id) ?? 0;
            return (
              <Card key={event.id}>
                <div className="text-[10px] uppercase tracking-widest text-brand-orange">
                  {event.category}
                </div>
                <h3 className="mt-1 font-display text-lg font-semibold">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {event.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(event.starts_at).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {new Date(event.starts_at).toLocaleTimeString("en-GB", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {event.location}
                  </span>
                </div>
                {user ? (
                  <RsvpButton
                    eventId={event.id}
                    initiallyRsvped={rsvped}
                    attendeeCount={attendees}
                  />
                ) : (
                  <Link
                    href="/login?redirect=/dashboard/events"
                    className="btn-primary mt-4 inline-flex items-center justify-center !py-1.5 !text-xs"
                  >
                    Sign in to RSVP
                  </Link>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}