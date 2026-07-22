"use client";

import * as React from "react";
import { CheckCircle2, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { toggleEventRsvp } from "@/lib/dashboard/actions";

export function RsvpButton({
  eventId,
  initiallyRsvped,
  attendeeCount,
}: {
  eventId: string;
  initiallyRsvped: boolean;
  attendeeCount: number;
}) {
  const [rsvped, setRsvped] = React.useState(initiallyRsvped);
  const [count, setCount] = React.useState(attendeeCount);
  const [pending, setPending] = React.useState(false);

  async function onClick() {
    setPending(true);
    try {
      const fd = new FormData();
      fd.set("event_id", eventId);
      await toggleEventRsvp(fd);
      const next = !rsvped;
      setRsvped(next);
      setCount((c) => Math.max(0, c + (next ? 1 : -1)));
      toast.success(next ? "You're going!" : "RSVP removed");
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex items-center justify-between gap-3 pt-2">
      <span className="text-xs text-muted-foreground">
        {count} {count === 1 ? "going" : "going"}
      </span>
      <button
        type="button"
        onClick={onClick}
        disabled={pending}
        className={
          rsvped
            ? "inline-flex items-center gap-1.5 rounded-full border border-brand-success/40 bg-brand-success/10 px-4 py-1.5 text-xs font-medium text-brand-success hover:bg-brand-success/20 disabled:opacity-60"
            : "btn-primary inline-flex items-center gap-1.5 !px-4 !py-1.5 !text-xs disabled:opacity-60"
        }
      >
        {rsvped ? (
          <>
            <CheckCircle2 className="h-3.5 w-3.5" />
            Going
          </>
        ) : (
          <>
            <UserPlus className="h-3.5 w-3.5" />
            {pending ? "…" : "RSVP"}
          </>
        )}
      </button>
    </div>
  );
}