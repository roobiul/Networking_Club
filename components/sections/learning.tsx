"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Router,
  Cable,
  Server,
  Shield,
  HardDrive,
  Network,
  Layers,
  Cpu,
  ArrowRight,
  PlayCircle,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const devices = [
  { icon: Router, name: "Cisco Router", color: "from-blue-500 to-cyan-500" },
  { icon: Network, name: "MikroTik", color: "from-orange-500 to-red-500" },
  { icon: Layers, name: "Switch", color: "from-purple-500 to-pink-500" },
  { icon: Shield, name: "Firewall", color: "from-red-500 to-rose-500" },
  { icon: Server, name: "Server", color: "from-emerald-500 to-teal-500" },
  { icon: HardDrive, name: "Rack", color: "from-slate-500 to-slate-700" },
  { icon: Cpu, name: "Access Point", color: "from-amber-500 to-orange-500" },
  { icon: Cable, name: "Fiber / ONU / OLT", color: "from-indigo-500 to-violet-500" },
];

export function LearningSection() {
  return (
    <section id="learning" className="section-pad relative overflow-hidden surface-alt">
      <div className="absolute inset-0 -z-10 circuit-bg opacity-60" />
      <div className="container">
        <SectionHeading
          eyebrow="Learning Hub"
          title={
            <>
              Interactive{" "}
              <span className="text-gradient-orange">3D device lab</span>
            </>
          }
          description="Click any device to rotate, zoom, and explore its ports, configuration, and learning resources. The full 3D experience lands in the next release — preview it here."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          {/* Device grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {devices.map((d, i) => (
              <motion.button
                key={d.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                whileHover={{ y: -4 }}
                className="surface-card group relative overflow-hidden p-4 text-left card-hover"
              >
                <div
                  className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${d.color} text-white shadow-sm`}
                >
                  <d.icon className="h-5 w-5" />
                </div>
                <div className="text-sm font-medium text-foreground">{d.name}</div>
                <div className="mt-1 text-xs font-medium text-brand-orange">
                  Explore →
                </div>
                <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-orange transition-transform duration-500 group-hover:scale-x-100" />
              </motion.button>
            ))}
          </div>

          {/* Preview card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="surface-card relative overflow-hidden p-8"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-orange/25 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 h-1 w-full bg-gradient-orange"
            />
            <div className="relative">
              <div className="eyebrow mb-4">
                <span className="h-1.5 w-1.5 animate-glow-pulse rounded-full bg-brand-orange" />
                Coming in Phase 3
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Step inside the hardware
              </h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                Rotate, zoom, and inspect every port of a real Cisco router or
                MikroTik device. See configuration snippets, watch walkthrough
                videos, take quizzes, and run practice labs — all in one
                immersive scene.
              </p>

              <ul className="mt-6 grid gap-2 text-sm">
                {[
                  "Realistic 3D models of 12+ networking devices",
                  "Per-port configuration guides",
                  "Embedded videos and walkthroughs",
                  "Quizzes and progress tracking",
                  "Sandbox lab environment",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-orange" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="btn-primary">
                  Get notified
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button className="btn-ghost">
                  <PlayCircle className="h-4 w-4" />
                  Watch teaser
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}