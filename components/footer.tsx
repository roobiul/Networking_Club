import * as React from "react";
import Link from "next/link";
import { Github, Linkedin, Facebook, Youtube, Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/logo";

const linkCols = [
  {
    title: "Club",
    links: [
      { label: "About", href: "#about" },
      { label: "Activities", href: "#activities" },
      { label: "Learning Hub", href: "#learning" },
      { label: "Committee", href: "#committee" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Events", href: "#events" },
      { label: "Gallery", href: "#gallery" },
      { label: "Notice", href: "#notice" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Member Portal", href: "/login" },
      { label: "Join the Club", href: "/register" },
      { label: "Cisco NetAcad", href: "https://www.netacad.com", external: true },
      { label: "JSTU CSE", href: "https://jstu.edu.bd", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-brand-charcoal/50 backdrop-blur-md">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-orange/50 to-transparent" />
      <div className="container py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Logo className="h-10 w-10" />
              <div>
                <div className="font-display text-base font-bold">
                  JSTU Networking Club
                </div>
                <div className="text-xs text-muted-foreground">
                  Connecting People Through Technology
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              A student-run community dedicated to mastering real-world networking —
              from packets to protocols.
            </p>
          </div>

          {linkCols.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-brand-orange">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {"external" in l && l.external ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link
                        href={l.href}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" />
              networking@jstu.edu.bd
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              CSE Building, JSTU
            </span>
          </div>

          <div className="flex items-center gap-2">
            {[
              { Icon: Facebook, label: "Facebook", href: "#" },
              { Icon: Github, label: "GitHub", href: "#" },
              { Icon: Linkedin, label: "LinkedIn", href: "#" },
              { Icon: Youtube, label: "YouTube", href: "#" },
            ].map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-muted-foreground transition-colors hover:border-brand-orange hover:text-brand-orange"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-muted-foreground/70">
          © {new Date().getFullYear()} JSTU Networking Club. All rights reserved.
        </div>
      </div>
    </footer>
  );
}