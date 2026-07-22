import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  /** Day-mode logo (light backgrounds). Defaults to /logo-light.png */
  lightSrc?: string;
  /** Night-mode logo (dark backgrounds). Defaults to /logo-dark.png */
  darkSrc?: string;
  /** Optional alt override; falls back to a sensible default. */
  alt?: string;
  /** Render width in px (height auto-derived from intrinsic ratio). */
  width?: number;
  /** Render height in px (width auto-derived from intrinsic ratio). */
  height?: number;
};

/**
 * Theme-aware Logo. Renders both <Image>s and toggles visibility with the
 * Tailwind `dark:` variant so the correct one shows for the resolved theme.
 *
 * Drop your assets at:
 *   public/logo-light.png   (used in light mode)
 *   public/logo-dark.png    (used in dark mode)
 *
 * Or pass custom `lightSrc` / `darkSrc` props.
 */
export function Logo({
  className,
  lightSrc = "/logo-light.png",
  darkSrc = "/logo-dark.png",
  alt = "JSTU Networking Club",
  width = 160,
  height = 40,
}: LogoProps) {
  return (
    <span
      className={cn("relative inline-block", className)}
      style={{ width, height }}
    >
      <Image
        src={lightSrc}
        alt={alt}
        width={width}
        height={height}
        priority
        className={cn(
          "h-full w-auto object-contain",
          "block dark:hidden"
        )}
      />
      <Image
        src={darkSrc}
        alt={alt}
        width={width}
        height={height}
        priority
        className={cn(
          "h-full w-auto object-contain",
          "hidden dark:block"
        )}
      />
    </span>
  );
}

/**
 * Mark-only fallback (kept from the previous SVG so existing decorative
 * usages in places like loading states continue to work without an image).
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-brand-orange", className)}
      aria-label="JSTU Networking Club mark"
      role="img"
    >
      <defs>
        <linearGradient id="logoOrange" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#FF8A3D" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="22" fill="url(#logoOrange)" opacity="0.12" />
      <circle cx="14" cy="14" r="3" fill="currentColor" className="text-foreground" />
      <circle cx="34" cy="14" r="3" fill="currentColor" className="text-foreground" />
      <circle cx="14" cy="34" r="3" fill="currentColor" className="text-foreground" />
      <circle cx="34" cy="34" r="3" fill="currentColor" className="text-foreground" />
      <circle cx="24" cy="24" r="3.5" fill="currentColor" className="text-foreground" />
      <g
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className="text-foreground"
      >
        <line x1="14" y1="14" x2="24" y2="24" />
        <line x1="34" y1="14" x2="24" y2="24" />
        <line x1="14" y1="34" x2="24" y2="24" />
        <line x1="34" y1="34" x2="24" y2="24" />
        <line x1="14" y1="14" x2="34" y2="14" />
        <line x1="14" y1="34" x2="34" y2="34" />
      </g>
      <g stroke="url(#logoOrange)" strokeWidth="2.2" strokeLinecap="round" fill="none">
        <path d="M18 22a6 6 0 0 1 12 0" />
        <path d="M15 19a10 10 0 0 1 18 0" opacity="0.6" />
        <circle cx="24" cy="22" r="1.4" fill="url(#logoOrange)" />
      </g>
    </svg>
  );
}