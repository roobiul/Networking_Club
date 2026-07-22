"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/**
 * Toggle the current user's RSVP for an event.
 * - If they already have an RSVP → delete it (withdraw).
 * - Otherwise → insert a new row.
 * - Requires an authenticated user; redirects to /login if not.
 */
export async function toggleEventRsvp(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?redirect=/dashboard/events");

  const eventId = String(formData.get("event_id") ?? "");
  if (!eventId) throw new Error("Missing event_id");

  const { data: existing } = await supabase
    .from("event_rsvps")
    .select("id")
    .eq("event_id", eventId)
    .eq("profile_id", user.id)
    .maybeSingle();

  if (existing) {
    const { error } = await supabase
      .from("event_rsvps")
      .delete()
      .eq("id", existing.id);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase
      .from("event_rsvps")
      .insert({ event_id: eventId, profile_id: user.id });
    if (error) throw new Error(error.message);
  }

  revalidatePath("/dashboard/events");
  revalidatePath("/admin/events");
  revalidatePath("/admin");
}