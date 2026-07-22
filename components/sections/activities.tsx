"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Wrench,
  Shield,
  Network,
  Calculator,
  Building2,
  Users,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const activities = [
  {
    icon: Wrench,
    title: "Hands-on Workshops",
    description:
      "Weekly sessions on Cisco IOS, MikroTik RouterOS, packet analysis, and Linux networking fundamentals.",
  },
  {
    icon: Shield,
    title: "Capture The Flag",
    description:
      "Monthly CTFs covering web, network, forensics, and cryptography - beginner to advanced tracks.",
  },
  {
    icon: Network,
    title: "Router Configuration Labs",
    description:
      "Real hardware labs: configure VLANs, OSPF, BGP, and firewalls on physical routers and switches.",
  },
  {
    icon: Calculator,
    title: "Subnetting Practice",
    description:
      "Daily subnetting drills and VLSM challenges, with a custom-built calculator and progress tracker.",
  },
  {
    icon: Building2,
    title: "Industrial Visits",
    description:
      "Tours of ISP NOCs, data centers, and telecom exchanges to see theory meet production hardware.",
  },
  {
    icon: Users,
    title: "Community Sessions",
    description:
      "Alumni talks, mentor hours, and study circles - connecting juniors with senior engineers.",
  },
];

export function ActivitiesSection() {
  return (
    <section id="activities" className="section-pad relative surface-warm">
      <div className="container">
        <SectionHeading
          eyebrow="What We Do"
          title={
            <>
              Activities that <span className="text-gradient-orange">build skill</span>
            </>
          }
          description="A balanced mix of structured learning, competitive challenges, and real-world exposure - designed to take you from curious to confident."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((a, i) => (
            <motion.article
              key={a.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group surface-card relative overflow-hidden p-6 card-hover"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 h-1 w-full bg-gradient-orange opacity-90"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-orange/15 blur-2xl transition-all duration-500 group-hover:bg-brand-orange/30"
              />
              <div className="relative">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange/15 text-brand-orange ring-1 ring-inset ring-brand-orange/25">
                  <a.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {a.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {a.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-orange opacity-0 transition-opacity group-hover:opacity-100">
                  Learn more <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}