import { createClient } from "@/lib/supabase/server";
import { LearningHubClient } from "./learning-hub-client";
import { LEARNING_DEVICES } from "@/lib/data/devices";

export const dynamic = "force-dynamic";

export default async function LearningHubPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: progress } = await supabase
    .from("learning_progress")
    .select("device_key")
    .eq("profile_id", user!.id);

  const completed = new Set(progress?.map((p) => p.device_key) ?? []);

  return <LearningHubClient devices={LEARNING_DEVICES} completed={Array.from(completed)} />;
}