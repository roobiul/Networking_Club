"use client";

import * as React from "react";
import { Wifi, Radio, Network, Cpu, Server, Router } from "lucide-react";
import { cn } from "@/lib/utils";

export function AnimatedBackground() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Particle network
  React.useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type Node = { x: number; y: number; vx: number; vy: number; r: number };
    let nodes: Node[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.min(60, Math.floor((width * height) / 14000));
      nodes = Array.from({ length: target }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1.2 + Math.random() * 1.4,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * 0.35;
            ctx.strokeStyle = `rgba(255,107,0,${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const n of nodes) {
        if (!reduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }
        ctx.beginPath();
        ctx.fillStyle = "rgba(255,138,61,0.85)";
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [mounted]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Radial glow */}
      <div
        className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl animate-glow-pulse"
        style={{
          background:
            "radial-gradient(circle, rgba(255,107,0,0.35) 0%, rgba(255,107,0,0.05) 50%, transparent 70%)",
        }}
      />

      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Floating WiFi + networking icons */}
      <FloatingIcon
        className="left-[8%] top-[18%] h-12 w-12 text-brand-orange"
        delay={0}
      >
        <Wifi className="h-full w-full" strokeWidth={1.5} />
      </FloatingIcon>
      <FloatingIcon
        className="right-[10%] top-[12%] h-10 w-10 text-brand-orange/80"
        delay={0.5}
      >
        <Radio className="h-full w-full" strokeWidth={1.5} />
      </FloatingIcon>
      <FloatingIcon
        className="left-[15%] bottom-[18%] h-11 w-11 text-brand-orange/70"
        delay={1}
      >
        <Network className="h-full w-full" strokeWidth={1.5} />
      </FloatingIcon>
      <FloatingIcon
        className="right-[14%] bottom-[22%] h-9 w-9 text-brand-orange/60"
        delay={1.5}
      >
        <Cpu className="h-full w-full" strokeWidth={1.5} />
      </FloatingIcon>
      <FloatingIcon
        className="left-[44%] top-[10%] h-8 w-8 text-brand-orange/50"
        delay={2}
      >
        <Server className="h-full w-full" strokeWidth={1.5} />
      </FloatingIcon>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.12] dark:opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,107,0,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,0.55) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 70%)",
        }}
      />

      {/* 3D router placeholder */}
      <div className="absolute right-[6%] top-1/2 hidden -translate-y-1/2 lg:block">
        <div className="relative h-56 w-56 animate-node-float">
          <div className="absolute inset-0 rounded-3xl bg-gradient-orange opacity-20 blur-2xl" />
          <div className="glass-strong relative flex h-full w-full items-center justify-center rounded-3xl">
            <Router className="h-24 w-24 text-brand-orange" strokeWidth={1.2} />
            <div className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 gap-1">
              <span className="h-1.5 w-1.5 animate-glow-pulse rounded-full bg-brand-orange" />
              <span
                className="h-1.5 w-1.5 animate-glow-pulse rounded-full bg-brand-orange"
                style={{ animationDelay: "0.2s" }}
              />
              <span
                className="h-1.5 w-1.5 animate-glow-pulse rounded-full bg-brand-orange"
                style={{ animationDelay: "0.4s" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FloatingIcon({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      className={cn("absolute animate-node-float opacity-80", className)}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden
    >
      {children}
    </div>
  );
}