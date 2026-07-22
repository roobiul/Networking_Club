import { Cpu } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/card";
import { LEARNING_DEVICES } from "@/lib/data/devices";

export const dynamic = "force-dynamic";

export default async function AdminLearningPage() {
  const supabase = await createClient();

  const { data: completions } = await supabase
    .from("learning_progress")
    .select("device_key, profile_id");

  const totals = new Map<string, number>();
  for (const row of completions ?? []) {
    totals.set(row.device_key, (totals.get(row.device_key) ?? 0) + 1);
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-widest text-brand-orange">
          Admin · Learning
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold">
          Device completions
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          See which 3D devices members have explored in the Learning Hub.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LEARNING_DEVICES.map((d) => {
          const count = totals.get(d.key) ?? 0;
          return (
            <Card key={d.key}>
              <div className="flex items-start justify-between">
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-widest text-brand-orange">
                    {d.category}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold">
                    {d.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                    {d.short}
                  </p>
                </div>
                <Cpu className="h-5 w-5 shrink-0 text-brand-orange" />
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-2xl font-bold">{count}</span>
                <span className="text-xs text-muted-foreground">completions</span>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}