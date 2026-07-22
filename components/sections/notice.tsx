"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Pin, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { notices } from "@/lib/data/notices";
import { formatDate } from "@/lib/utils";

export function NoticeSection() {
  const sorted = [...notices].sort((a, b) => +new Date(b.date) - +new Date(a.date));
  const featured = sorted[0];
  const rest = sorted.slice(1);

  return (
    <section id="notice" className="section-pad relative surface-warm">
      <div className="container">
        <SectionHeading
          eyebrow="Notice Board"
          title={
            <>
              Latest <span className="text-gradient-orange">updates</span>
            </>
          }
          description="Stay informed about upcoming programs, deadlines, and announcements."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="surface-card group relative overflow-hidden p-8 card-hover"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-orange/30 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 h-1 w-full bg-gradient-orange"
            />
            <div className="relative">
              <span className="eyebrow">
                <Pin className="h-3 w-3" /> Featured
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-foreground">
                {featured.title}
              </h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                {featured.body}
              </p>
              <div className="mt-6 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{formatDate(featured.date)}</span>
                <a
                  href="#"
                  className="inline-flex items-center gap-1 font-semibold text-brand-orange hover:underline"
                >
                  Read more <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.article>

          <div className="space-y-3">
            {rest.map((n, i) => (
              <motion.article
                key={n.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="surface-card flex items-start gap-4 p-5 card-hover"
              >
                <div className="hidden h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-orange/15 text-brand-orange ring-1 ring-inset ring-brand-orange/25 sm:flex">
                  <span className="text-xs font-semibold uppercase">
                    {new Date(n.date).toLocaleString("en-US", { month: "short" })}
                  </span>
                  <span className="font-display text-lg font-bold leading-none">
                    {new Date(n.date).getDate()}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold text-foreground">{n.title}</h4>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {n.body}
                  </p>
                  <span className="mt-2 inline-block text-xs text-muted-foreground">
                    {formatDate(n.date)}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}