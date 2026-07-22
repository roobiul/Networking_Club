"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { gallery } from "@/lib/data/gallery";

export function GallerySection() {
  const [active, setActive] = React.useState<string | null>(null);
  const item = gallery.find((g) => g.id === active);

  return (
    <section id="gallery" className="section-pad relative surface-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Gallery"
          title={
            <>
              Moments from <span className="text-gradient-orange">the club</span>
            </>
          }
          description="Snapshots from workshops, CTFs, visits, and community sessions."
        />

        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {gallery.map((g, i) => (
            <motion.button
              key={g.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
              onClick={() => setActive(g.id)}
              className={`group relative overflow-hidden rounded-2xl border border-foreground/10 bg-gradient-to-br ${g.gradient} shadow-md transition-shadow hover:shadow-xl dark:border-white/10 ${
                i % 5 === 0 ? "row-span-2 aspect-[3/4]" : "aspect-square"
              }`}
              aria-label={`Open ${g.title}`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.3),transparent_60%)]" />
              <div className="absolute inset-0 flex items-end p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <div className="rounded-xl bg-black/40 px-3 py-2 text-xs text-white backdrop-blur-md">
                  {g.title} · {g.category}
                </div>
              </div>
              <div className="absolute right-3 top-3 rounded-full bg-black/30 p-2 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {item && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative aspect-[4/3] w-full max-w-3xl overflow-hidden rounded-3xl border border-foreground/10 bg-gradient-to-br shadow-2xl ${item.gradient}`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.3),transparent_60%)]" />
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 rounded-full bg-black/40 p-2 text-white backdrop-blur-md hover:bg-black/60"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-6 left-6 rounded-xl bg-black/40 px-4 py-2 text-sm text-white backdrop-blur-md">
                {item.title} · {item.category}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}