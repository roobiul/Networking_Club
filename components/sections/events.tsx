"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { events } from "@/lib/data/events";
import { formatDate } from "@/lib/utils";

type Tab = "upcoming" | "past";

export function EventsSection() {
  const [tab, setTab] = React.useState<Tab>("upcoming");
  const filtered = events
    .filter((e) => e.status === tab)
    .sort((a, b) => +new Date(a.date) - +new Date(b.date));

  return (
    <section id="events" className="section-pad relative surface-warm">
      <div className="container">
        <SectionHeading
          eyebrow="Events"
          title={
            <>
              What&apos;s <span className="text-gradient-orange">happening</span>
            </>
          }
          description="Workshops, CTFs, industrial visits, and more. Join us in person or online."
        />

        <div className="mt-12 flex justify-center">
          <div className="inline-flex rounded-full border border-foreground/15 bg-foreground/[0.03] p-1 shadow-sm dark:border-white/10 dark:bg-white/5">
            {(["upcoming", "past"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`relative rounded-full px-5 py-2 text-sm font-semibold capitalize transition-colors ${
                  tab === t
                    ? "text-white"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab === t && (
                  <motion.span
                    layoutId="event-tab"
                    className="absolute inset-0 rounded-full bg-gradient-orange shadow-md"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative">{t}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="mt-10 grid gap-6 md:grid-cols-2"
          >
            {filtered.map((e, i) => (
              <motion.article
                key={e.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="surface-card group relative overflow-hidden p-6 card-hover"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-0 top-0 h-1 w-full bg-gradient-orange opacity-90"
                />
                <div className="flex items-start justify-between gap-4">
                  <span className="eyebrow">{e.category}</span>
                  <div className="flex flex-col items-end text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(e.date)}
                    </span>
                    <span className="mt-1 flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {new Date(e.date).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
                  {e.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {e.description}
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    {e.location}
                  </span>
                  {e.status === "upcoming" ? (
                    <Link
                      href={`/events/${e.id}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-brand-orange hover:underline"
                    >
                      Register <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <span className="text-xs text-muted-foreground">
                      Concluded
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full text-center text-muted-foreground">
                No {tab} events yet.
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}