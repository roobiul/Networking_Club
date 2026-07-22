"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Cpu, X } from "lucide-react";
import type { LearningDevice } from "@/lib/data/devices";
import { markDeviceComplete } from "./actions";

type Props = {
  devices: LearningDevice[];
  completed: string[];
};

const categories: Array<LearningDevice["category"] | "All"> = [
  "All",
  "End devices",
  "Intermediary",
  "Network media",
  "Security",
];

export function LearningHubClient({ devices, completed }: Props) {
  const [filter, setFilter] = React.useState<(typeof categories)[number]>("All");
  const [active, setActive] = React.useState<LearningDevice | null>(null);
  const [done, setDone] = React.useState<Set<string>>(new Set(completed));
  const [pending, setPending] = React.useState(false);

  const filtered =
    filter === "All" ? devices : devices.filter((d) => d.category === filter);

  async function handleComplete(key: string) {
    setPending(true);
    try {
      await markDeviceComplete(key);
      setDone((prev) => new Set(prev).add(key));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-widest text-brand-orange">
          Learning Hub
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold">
          Networking devices explorer
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Tap any device to learn how it works. Track your progress as you go.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
              filter === c
                ? "border-brand-orange bg-brand-orange/15 text-brand-orange"
                : "border-white/10 bg-white/5 text-muted-foreground hover:border-white/20"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((device, i) => {
          const isDone = done.has(device.key);
          return (
            <motion.button
              key={device.key}
              onClick={() => setActive(device)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-brand-orange/40"
            >
              <div
                className={`absolute inset-0 -z-10 bg-gradient-to-br ${device.color} opacity-0 transition-opacity duration-500 group-hover:opacity-10`}
              />
              <div className="flex items-start justify-between">
                <span className="text-3xl">{device.icon}</span>
                {isDone && (
                  <CheckCircle2 className="h-5 w-5 text-brand-success" />
                )}
              </div>
              <div className="mt-4 font-display text-base font-semibold">
                {device.name}
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                {device.category}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                {device.short}
              </p>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/15 bg-brand-charcoal p-6 text-white shadow-2xl"
              role="dialog"
              aria-modal="true"
            >
              <div
                className={`absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${active.color} opacity-30 blur-3xl`}
              />
              <button
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 rounded-lg p-1.5 text-muted-foreground hover:bg-white/5"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${active.color} text-2xl`}
                >
                  {active.icon}
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-brand-orange">
                    {active.category}
                  </div>
                  <div className="font-display text-xl font-bold">
                    {active.name}
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {active.description}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <button
                  onClick={() => handleComplete(active.key)}
                  disabled={pending || done.has(active.key)}
                  className="btn-primary disabled:opacity-50"
                >
                  {done.has(active.key) ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Completed
                    </>
                  ) : (
                    <>
                      <Cpu className="h-4 w-4" />
                      Mark as learned
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}