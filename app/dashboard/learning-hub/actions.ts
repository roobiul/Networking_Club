"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function markDeviceComplete(deviceKey: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase.from("learning_progress").upsert(
    {
      profile_id: user.id,
      device_key: deviceKey,
      completed_at: new Date().toISOString(),
    },
    { onConflict: "profile_id,device_key" },
  );

  if (error) return { error: error.message };

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/learning-hub");
  return { ok: true };
}