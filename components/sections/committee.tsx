"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { committee } from "@/lib/data/committee";

export function CommitteeSection() {
  return (
    <section id="committee" className="section-pad relative surface-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Committee"
          title={
            <>
              The people <span className="text-gradient-orange">behind the club</span>
            </>
          }
          description="Student volunteers who plan, run, and grow the club. Reach out anytime."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {committee.map((m, i) => (
            <motion.article
              key={m.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="surface-card group relative overflow-hidden p-6 card-hover"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 h-1 w-full bg-gradient-orange opacity-90"
              />
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${m.accent} text-lg font-bold text-white shadow-glow-orange-soft ring-2 ring-white/30`}
                >
                  {m.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold truncate text-foreground">
                    {m.name}
                  </h3>
                  <p className="text-sm font-medium text-brand-orange">{m.role}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span className="rounded-full border border-foreground/15 bg-foreground/[0.02] px-2 py-0.5 font-medium dark:border-white/10 dark:bg-white/5">
                  {m.department}
                </span>
                <span className="rounded-full border border-foreground/15 bg-foreground/[0.02] px-2 py-0.5 font-medium dark:border-white/10 dark:bg-white/5">
                  Batch {m.batch}
                </span>
              </div>

              {(m.socials?.github || m.socials?.linkedin) && (
                <div className="mt-4 flex gap-2 opacity-70 transition-opacity group-hover:opacity-100">
                  {m.socials?.github && (
                    <a
                      href={`https://github.com/${m.socials.github}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${m.name} GitHub`}
                      className="rounded-full border border-foreground/15 p-2 text-muted-foreground hover:border-brand-orange hover:bg-brand-orange/10 hover:text-brand-orange dark:border-white/10"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                  {m.socials?.linkedin && (
                    <a
                      href={`https://linkedin.com/in/${m.socials.linkedin}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${m.name} LinkedIn`}
                      className="rounded-full border border-foreground/15 p-2 text-muted-foreground hover:border-brand-orange hover:bg-brand-orange/10 hover:text-brand-orange dark:border-white/10"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}