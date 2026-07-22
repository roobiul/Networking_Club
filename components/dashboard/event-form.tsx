"use client";

import * as React from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import {
  createEvent,
  updateEvent,
  deleteEvent,
} from "@/lib/admin/actions";

type Category =
  | "Workshop"
  | "CTF"
  | "Seminar"
  | "Industrial Visit"
  | "Hackathon";

type EventStatus = "upcoming" | "past" | "cancelled";

export function EventForm({
  event,
}: {
  event?: {
    id: string;
    title: string;
    description: string;
    starts_at: string;
    ends_at: string | null;
    location: string;
    category: Category;
    status: EventStatus;
  };
}) {
  const [open, setOpen] = React.useState(false);
  const isEdit = Boolean(event);

  async function action(formData: FormData) {
    try {
      if (event) await updateEvent(event.id, formData);
      else await createEvent(formData);
      toast.success(isEdit ? "Event updated" : "Event created");
      if (!isEdit) setOpen(false);
    } catch (err) {
      toast.error((err as Error).message);
    }
  }

  if (!open) {
    return (
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold">
          {isEdit ? "Edit event" : "All events"}
        </h2>
        {!isEdit && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="btn-primary inline-flex items-center gap-1.5 !px-4 !py-1.5 !text-sm"
          >
            <Plus className="h-4 w-4" /> New event
          </button>
        )}
      </div>
    );
  }

  const initialStart = event?.starts_at ? event.starts_at.slice(0, 16) : "";
  const initialEnd = event?.ends_at ? event.ends_at.slice(0, 16) : "";

  return (
    <form
      action={action}
      className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display text-base font-semibold">
          {isEdit ? "Edit event" : "New event"}
        </h3>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-xs text-muted-foreground hover:text-white"
        >
          Cancel
        </button>
      </div>

      <label className="grid gap-1 text-xs uppercase tracking-wider text-muted-foreground">
        Title
        <input
          name="title"
          defaultValue={event?.title}
          required
          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-brand-orange/50"
        />
      </label>

      <label className="grid gap-1 text-xs uppercase tracking-wider text-muted-foreground">
        Description
        <textarea
          name="description"
          defaultValue={event?.description ?? ""}
          required
          rows={3}
          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-brand-orange/50"
        />
      </label>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-xs uppercase tracking-wider text-muted-foreground">
          Starts at
          <input
            name="starts_at"
            type="datetime-local"
            defaultValue={initialStart}
            required
            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-brand-orange/50"
          />
        </label>
        <label className="grid gap-1 text-xs uppercase tracking-wider text-muted-foreground">
          Ends at
          <input
            name="ends_at"
            type="datetime-local"
            defaultValue={initialEnd}
            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-brand-orange/50"
          />
        </label>
        <label className="grid gap-1 text-xs uppercase tracking-wider text-muted-foreground">
          Location
          <input
            name="location"
            defaultValue={event?.location ?? ""}
            required
            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-brand-orange/50"
          />
        </label>
        <label className="grid gap-1 text-xs uppercase tracking-wider text-muted-foreground">
          Category
          <select
            name="category"
            defaultValue={event?.category ?? "Workshop"}
            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-brand-orange/50"
          >
            {(
              [
                "Workshop",
                "CTF",
                "Seminar",
                "Industrial Visit",
                "Hackathon",
              ] as Category[]
            ).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-xs uppercase tracking-wider text-muted-foreground">
          Status
          <select
            name="status"
            defaultValue={event?.status ?? "upcoming"}
            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none focus:border-brand-orange/50"
          >
            <option value="upcoming">Upcoming</option>
            <option value="past">Past</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </label>
      </div>

      <div className="mt-2 flex justify-end gap-2">
        {isEdit && (
          <button
            type="button"
            onClick={async () => {
              if (!event) return;
              if (!confirm(`Delete "${event.title}"?`)) return;
              try {
                await deleteEvent(event.id);
                toast.success("Event deleted");
              } catch (err) {
                toast.error((err as Error).message);
              }
            }}
            className="rounded-full border border-red-400/40 px-4 py-1.5 text-xs text-red-300 hover:bg-red-500/10"
          >
            Delete
          </button>
        )}
        <button type="submit" className="btn-primary !px-4 !py-1.5 !text-sm">
          {isEdit ? "Save changes" : "Create event"}
        </button>
      </div>
    </form>
  );
}