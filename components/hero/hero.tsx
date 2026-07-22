"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import { AnimatedBackground } from "./animated-background";

const rotating = ["Connect", "Learn", "Build", "Innovate"];

export function Hero() {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % rotating.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-32"
    >
      <div className="absolute inset-0 -z-10 circuit-bg" />
      <div className="absolute inset-0 -z-10 bg-gradient-light opacity-100 dark:opacity-0" />
      <div className="absolute inset-0 -z-10 bg-gradient-dark opacity-0 dark:opacity-100" />
      <AnimatedBackground />

      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-orange/30 bg-brand-orange/10 px-4 py-1.5 text-sm text-brand-orange backdrop-blur-md"
          >
            <Sparkles className="h-4 w-4" />
            <span>Official JSTU Networking Club</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="heading"
          >
            <span className="block">JSTU Networking Club</span>
            <span className="mt-3 block text-3xl md:text-4xl lg:text-5xl">
              <AnimatePresence mode="wait">
                <motion.span
                  key={index}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="inline-block text-gradient-orange"
                >
                  {rotating[index]}
                </motion.span>
              </AnimatePresence>
              <span className="text-muted-foreground"> the future, together.</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl"
          >
            A student-led community of network engineers, security researchers,
            and curious minds. Workshops, CTFs, hands-on labs — everything you
            need to go from cabling to cloud.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link href="/register" className="btn-primary">
              Join Club
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="#learning" className="btn-ghost">
              Explore Networking
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-muted-foreground"
          >
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-brand-success animate-glow-pulse" />
              100+ Active Members
            </span>
            <span className="hidden md:inline">·</span>
            <span>20+ Events / Year</span>
            <span className="hidden md:inline">·</span>
            <span>Hands-on Labs</span>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ delay: 1.2, duration: 1.6, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted-foreground md:block"
      >
        <ChevronDown className="h-7 w-7" />
      </motion.a>
    </section>
  );
}