"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

// ─────────────────────────────────────────────────────────────────────────────
//  Role guard helper — every admin action runs the same gate.
// ─────────────────────────────────────────────────────────────────────────────
async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?redirect=/admin");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || !["admin", "committee"].includes(profile.role)) {
    throw new Error("Forbidden: admin role required");
  }

  return { supabase, user };
}

// ─────────────────────────────────────────────────────────────────────────────
//  Events
// ─────────────────────────────────────────────────────────────────────────────

const eventSchema = z.object({
  title: z.string().min(2).max(120),
  description: z.string().min(2).max(2000),
  starts_at: z.string().min(1),
  ends_at: z.string().optional().nullable(),
  location: z.string().min(2).max(120),
  category: z.enum([
    "Workshop",
    "CTF",
    "Seminar",
    "Industrial Visit",
    "Hackathon",
  ]),
  status: z.enum(["upcoming", "past", "cancelled"]).default("upcoming"),
});

export async function createEvent(formData: FormData) {
  const { supabase } = await requireAdmin();
  const parsed = eventSchema.parse({
    title: formData.get("title"),
    description: formData.get("description"),
    starts_at: formData.get("starts_at"),
    ends_at: formData.get("ends_at") || null,
    location: formData.get("location"),
    category: formData.get("category"),
    status: formData.get("status") ?? "upcoming",
  });
  const { error } = await supabase.from("events").insert(parsed);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/events");
  revalidatePath("/dashboard/events");
  revalidatePath("/");
}

export async function updateEvent(id: string, formData: FormData) {
  const { supabase } = await requireAdmin();
  const parsed = eventSchema.parse({
    title: formData.get("title"),
    description: formData.get("description"),
    starts_at: formData.get("starts_at"),
    ends_at: formData.get("ends_at") || null,
    location: formData.get("location"),
    category: formData.get("category"),
    status: formData.get("status") ?? "upcoming",
  });
  const { error } = await supabase.from("events").update(parsed).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/events");
  revalidatePath("/dashboard/events");
  revalidatePath("/");
}

export async function deleteEvent(id: string) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/events");
  revalidatePath("/dashboard/events");
  revalidatePath("/");
}

// ─────────────────────────────────────────────────────────────────────────────
//  Notices
// ─────────────────────────────────────────────────────────────────────────────

const noticeSchema = z.object({
  title: z.string().min(2).max(160),
  body: z.string().min(2).max(4000),
  pinned: z.boolean().default(false),
});

function getBool(formData: FormData, key: string) {
  return formData.get(key) === "on";
}

export async function createNotice(formData: FormData) {
  const { supabase } = await requireAdmin();
  const parsed = noticeSchema.parse({
    title: formData.get("title"),
    body: formData.get("body"),
    pinned: getBool(formData, "pinned"),
  });
  const { error } = await supabase.from("notices").insert(parsed);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/notices");
  revalidatePath("/dashboard/notices");
  revalidatePath("/");
}

export async function updateNotice(id: string, formData: FormData) {
  const { supabase } = await requireAdmin();
  const parsed = noticeSchema.parse({
    title: formData.get("title"),
    body: formData.get("body"),
    pinned: getBool(formData, "pinned"),
  });
  const { error } = await supabase
    .from("notices")
    .update(parsed)
    .eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/notices");
  revalidatePath("/dashboard/notices");
  revalidatePath("/");
}

export async function deleteNotice(id: string) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("notices").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/notices");
  revalidatePath("/dashboard/notices");
  revalidatePath("/");
}

// ─────────────────────────────────────────────────────────────────────────────
//  Members
// ─────────────────────────────────────────────────────────────────────────────

const memberRoleSchema = z.object({
  role: z.enum(["member", "committee", "admin"]),
});

export async function updateMemberRole(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing id");
  const parsed = memberRoleSchema.parse({
    role: formData.get("role"),
  });
  const { error } = await supabase
    .from("profiles")
    .update(parsed)
    .eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin/members");
}