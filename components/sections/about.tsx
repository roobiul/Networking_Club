"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Users, Trophy, BookOpen, Cpu } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { AnimatedCounter } from "@/components/animated-counter";

const stats = [
  { icon: Users, value: 120, suffix: "+", label: "Active Members" },
  { icon: Trophy, value: 18, suffix: "+", label: "Awards Won" },
  { icon: BookOpen, value: 45, suffix: "+", label: "Workshops Held" },
  { icon: Cpu, value: 12, suffix: "", label: "Lab Projects" },
];

export function AboutSection() {
  return (
    <section id="about" className="section-pad relative surface-alt">
      <div className="container">
        <SectionHeading
          eyebrow="About Us"
          title={
            <>
              Building the next generation of{" "}
              <span className="text-gradient-orange">network engineers</span>
            </>
          }
          description="We are a community of students passionate about networking, cybersecurity, and modern infrastructure. From the basics of TCP/IP to enterprise routing, we learn by doing."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="surface-card relative overflow-hidden p-6 text-center card-hover"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 -top-12 h-24 opacity-60 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,107,0,0.18) 0%, transparent 70%)",
                }}
              />
              <div className="relative">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange/15 text-brand-orange ring-1 ring-inset ring-brand-orange/20">
                  <s.icon className="h-6 w-6" />
                </div>
                <div className="font-display text-3xl font-bold text-gradient-orange">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  {s.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Our Mission",
              body: "Equip every curious student with practical networking skills, an ethical mindset, and a network of mentors.",
            },
            {
              title: "Our Vision",
              body: "A campus where any student can design, configure, and defend a real network by the time they graduate.",
            },
            {
              title: "Our Values",
              body: "Hands-on learning, open knowledge, peer mentorship, and respect for the community we build together.",
            },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="surface-card relative overflow-hidden p-6 card-hover"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 h-1 w-full bg-gradient-orange"
              />
              <h3 className="font-display text-xl font-semibold text-foreground">
                {card.title}
              </h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                {card.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}