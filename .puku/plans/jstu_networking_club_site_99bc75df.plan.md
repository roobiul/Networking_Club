---
name: JSTU Networking Club Site
overview: "Build the JSTU Networking Club website in phases: start with the public site (hero, navbar, sections, footer) using the orange/dark glassmorphism theme, then layer in the dashboard, 3D Learning Hub, and AI assistant. Tech stack: Next.js 14 (App Router) + Tailwind + Framer Motion, Supabase for data/auth, React Three Fiber for 3D, OpenRouter for the AI assistant."
todos:
  - id: 1
    content: Scaffold Next.js 14 + TS + Tailwind project and install dependencies
    status: pending
  - id: 2
    content: "Wire design system: tokens, fonts, animations, glass utilities, dark mode"
    status: pending
  - id: 3
    content: Build Navbar with glass-on-scroll, mobile sheet, theme toggle
    status: pending
  - id: 4
    content: Build Hero with animated background (particles, WiFi, glow, 3D slot)
    status: pending
  - id: 5
    content: "Build public sections: About, Activities, Committee, Events, Gallery, Notice, Contact"
    status: pending
  - id: 6
    content: Build Footer with brand, links, socials, copyright
    status: pending
  - id: 7
    content: "Supabase setup: clients, schema migration, RLS policies"
    status: pending
  - id: 8
    content: "Auth shell: login/register pages + middleware-protected routes"
    status: pending
  - id: 9
    content: "SEO: metadata, sitemap, robots, OG image"
    status: pending
  - id: 10
    content: Accessibility + reduced-motion + a11y pass
    status: pending
  - id: 11
    content: "Verification: lint, build, smoke tests in light + dark"
    status: pending
isProject: false
---

## Plan: JSTU Networking Club Website

Build the JSTU Networking Club website end-to-end on Next.js + Tailwind with Supabase, React Three Fiber, and an OpenRouter-powered AI assistant. Delivered in phases so Phase 1 ships a polished public site, and later phases layer in Dashboard, 3D Learning Hub, and AI.

**Phased delivery**
- **Phase 1 (this plan's focus):** Public site + theme system + auth shell.
- **Phase 2:** Member Dashboard + Member Card (QR).
- **Phase 3:** 3D Networking Learning Hub.
- **Phase 4:** AI Assistant + Subnet Calculator + Command Generator.

---

### Phase 1 — Foundation, Theme, Public Site

1. **Scaffold the project** — Initialize Next.js 14 with the App Router, TypeScript, Tailwind CSS, ESLint, and the `app/`, `components/`, `lib/`, `styles/` folders. Add `.env.example` with `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `OPENROUTER_API_KEY`. Configure `next.config.mjs`, `tsconfig.json`, `tailwind.config.ts`, `postcss.config.js`, and `package.json` scripts (`dev`, `build`, `start`, `lint`).
2. **Install core dependencies** — `tailwindcss`, `tailwindcss-animate`, `framer-motion`, `lucide-react`, `clsx`, `class-variance-authority`, `tailwind-merge`, `@supabase/supabase-js`, `@supabase/ssr`, `react-hook-form`, `zod`, `sonner` (toasts).
3. **Wire the design system** — In `tailwind.config.ts` extend the theme with brand tokens (`brand.orange #FF6B00`, `brand.charcoal #171C24`, `brand.success #2E7D32`, `brand.bg #F8FAFC`, `brand.dark #0D1117`), fonts (Inter + Space Grotesk via `next/font`), custom keyframes (`glow-pulse`, `wifi-bounce`, `node-float`, `line-draw`), and box shadows (`glass`, `glow-orange`). In `app/globals.css` add CSS variables, `@layer base` resets, glass utility (`backdrop-blur-xl bg-white/5 border border-white/10`), and dark mode via the `class` strategy.
4. **Add theme provider** — Create `components/theme-provider.tsx` (light/dark with `localStorage` persistence, no FOUC using an inline script in `app/layout.tsx`) and a `components/mode-toggle.tsx` using `lucide-react` icons.
5. **Build the animated hero background** — In `components/hero/animated-background.tsx` combine: a radial orange glow, a `<canvas>` particle network (`lib/particles.ts` — vanilla canvas, ~60 nodes, animated connection lines), 3 floating WiFi-signal SVG icons using `framer-motion`, and a placeholder 3D router (Phase 1 = static SVG/PNG slot, swapped for R3F in Phase 3). Keep it SSR-safe via a `useEffect` mount gate.
6. **Build the Navbar** — `components/navbar.tsx`: sticky, glass-blur on scroll (Framer Motion), logo (left), links (Home, About, Activities, Learning Hub, Committee, Events, Gallery, Notice, Contact), theme toggle, `Login` (ghost), `Become Member` (orange gradient CTA). Mobile: hamburger → full-screen glass sheet.
7. **Build the Hero section** — `components/hero/hero.tsx`: two-column on desktop (left: H1 "JSTU Networking Club", rotating word "Connect / Learn / Build / Innovate" via Framer Motion `AnimatePresence`, subheadline, two CTAs `Join Club` + `Explore Networking`; right: animated background from step 5). Add scroll indicator.
8. **Section: About** — `components/sections/about.tsx`: mission + vision + stats counters (`lib/counters.ts` — animated count-up) with glass cards.
9. **Section: Activities** — `components/sections/activities.tsx`: 6 activity cards (Workshops, CTF, Router Config, Subnetting Practice, Industrial Visits, Community Sessions) with Lucide icons and hover glow.
10. **Section: Committee** — `components/sections/committee.tsx`: grid of member cards (photo, name, role, social links), data from `lib/data/committee.ts` (mock until Phase 2 dashboard).
11. **Section: Events** — `components/sections/events.tsx`: upcoming + past tabs, cards with date pill, glass style, CTA "Register". Data fetched from Supabase `events` table (fallback mock).
12. **Section: Gallery** — `components/sections/gallery.tsx`: masonry/grid with lightbox; placeholder images from `public/gallery/`.
13. **Section: Notice** — `components/sections/notice.tsx`: latest-notices carousel, archived list below. Data from Supabase `notices` table.
14. **Section: Contact** — `components/sections/contact.tsx`: glass form (name, email, subject, message) wired to a Next.js Route Handler `app/api/contact/route.ts` that inserts into Supabase `contact_messages`.
15. **Build the Footer** — `components/footer.tsx`: brand block, link columns (Explore, Resources, Connect), social icons (Facebook, GitHub, LinkedIn, YouTube, Email, Location), copyright with dynamic year.
16. **Supabase client + schema** — `lib/supabase/client.ts`, `lib/supabase/server.ts`. Migration `supabase/migrations/0001_init.sql` creates tables: `members`, `events`, `notices`, `committee`, `contact_messages`, `learning_progress`, `chat_messages`. Add Row Level Security policies (public read on events/notices/committee; member-only read/write on protected tables).
17. **Auth shell** — `app/(auth)/login/page.tsx` and `app/(auth)/register/page.tsx` using Supabase Auth (email/password + Google OAuth), guarded routes via `middleware.ts` that redirects unauthenticated users from `/dashboard/**` to `/login`. Add `lib/auth/actions.ts` server actions.
18. **SEO + meta** — Per-route `metadata` export, `app/sitemap.ts`, `app/robots.ts`, OG image in `app/opengraph-image.tsx`.
19. **Accessibility + polish** — Focus rings, skip-to-content link, reduced-motion respect (`prefers-reduced-motion` guards on hero/particles), keyboard nav, color-contrast checks against both light and dark backgrounds.
20. **Verification (Phase 1)** — `npm run lint`, `npm run build`, manual smoke test in dev: navbar scroll, theme toggle persistence, hero animations, all sections render in light + dark, contact form submits, Supabase tables created.

---

### Phase 2 — Dashboard + Member Card (separate plan later)

21. **Dashboard shell** — `app/dashboard/layout.tsx` with sidebar (Dashboard, Profile, Events, Learning, Notices, Payments, Settings) using Lucide icons, orange active state, glass background, top bar with user menu.
22. **Dashboard pages** — `/dashboard` overview, `/dashboard/profile`, `/dashboard/events`, `/dashboard/payments`, `/dashboard/settings` with charts (`recharts`): Revenue, Attendance, Member Growth, Training Progress, Payment Collection, Event Statistics.
23. **Member Card** — `components/member-card.tsx` (premium glass card): logo, QR (`qrcode.react`), photo, member ID, department, batch, blood group, status, issue/expire dates; print-friendly stylesheet at `styles/print.css`.
24. **Admin panel** — `/dashboard/admin/**` for committee role only: CRUD for events, notices, members, committee. Server actions + Zod validation.

---

### Phase 3 — 3D Networking Learning Hub

25. **R3F setup** — Install `three`, `@react-three/fiber`, `@react-three/drei`. Create `components/learning/scene.tsx` with OrbitControls, lighting, environment map.
26. **Device library** — `components/learning/devices/` for each: Cisco Router, MikroTik, Switch, Firewall, Server, Rack, Access Point, Fiber Cable, ONU, OLT, RJ45, Patch Panel, Computer. Use low-poly GLTF assets in `public/models/` (or open-source placeholders) + fallback CSS-3D boxes.
27. **Interaction panel** — Click a device → camera zooms + rotates → side panel shows ports, configuration, video, quiz, practice lab. State via `zustand` store `lib/stores/learning.ts`.
28. **Content data** — `lib/data/devices.ts` mapping each device to ports, config snippets, video URL, quiz (`lib/data/quizzes.ts`), lab instructions.

---

### Phase 4 — AI Assistant + Tools

29. **AI widget** — `components/ai/ai-bubble.tsx` floating bottom-right, expandable chat glass UI, quick prompts (How to Configure VLAN?, Explain OSPF, Subnet Calculator, Generate Cisco Commands, Generate MikroTik Script).
30. **API route** — `app/api/ai/route.ts` streaming Server-Sent Events to OpenRouter (model `meta-llama/llama-3.1-8b-instruct:free` fallback, configurable). System prompt locked to networking domain with safety guardrails.
31. **Subnet Calculator** — `lib/tools/subnet.ts` (CIDR → network/broadcast/hosts/range). Exposed both as a tool inside the AI chat and as a standalone page `/tools/subnet-calculator`.
32. **Command generators** — `lib/tools/cisco.ts`, `lib/tools/mikrotik.ts` — templates for VLAN, OSPF, NAT, basic firewall; the AI uses these as structured tools.

---

**Relevant files (Phase 1)**
- `app/layout.tsx` — root layout, theme provider, fonts, metadata.
- `app/page.tsx` — composes all public sections.
- `app/globals.css` — Tailwind layers + glass utilities + CSS variables.
- `tailwind.config.ts` — brand tokens, animations, shadows.
- `components/theme-provider.tsx`, `components/mode-toggle.tsx` — dark/light.
- `components/navbar.tsx`, `components/footer.tsx` — chrome.
- `components/hero/hero.tsx`, `components/hero/animated-background.tsx` — hero + particles/WiFi.
- `components/sections/{about,activities,committee,events,gallery,notice,contact}.tsx` — public sections.
- `lib/supabase/{client,server}.ts`, `lib/auth/actions.ts`, `middleware.ts` — auth + data.
- `supabase/migrations/0001_init.sql` — schema + RLS.
- `app/api/contact/route.ts` — contact form handler.
- `app/(auth)/{login,register}/page.tsx` — auth pages.
- `lib/utils.ts` — `cn()` helper.

**Diagrams**

```mermaid
flowchart LR
  Visitor[Visitor] --> PublicSite[Public Site - Phase 1]
  Member[Member] --> Login[Login - Supabase Auth]
  Login --> Dashboard[Dashboard - Phase 2]
  Dashboard --> MemberCard[Member Card - QR]
  Dashboard --> LearningHub[3D Learning Hub - Phase 3]
  Dashboard --> AI[AI Assistant - Phase 4]
  PublicSite --> Supabase[(Supabase: events, notices, committee, contact_messages)]
  Dashboard --> Supabase
  LearningHub --> Supabase
  AI --> OpenRouter[(OpenRouter API)]
```

```mermaid
sequenceDiagram
  participant U as User Browser
  participant N as Next.js App
  participant S as Supabase
  participant O as OpenRouter
  U->>N: GET /
  N->>S: SELECT events, notices, committee
  S-->>N: rows
  N-->>U: rendered HTML
  U->>N: POST /api/contact
  N->>S: INSERT contact_messages
  S-->>N: ok
  N-->>U: 200 + toast
  U->>N: POST /api/ai (SSE)
  N->>O: chat completion stream
  O-->>N: tokens
  N-->>U: streamed tokens
```

```mermaid
erDiagram
  MEMBERS ||--o{ LEARNING_PROGRESS : has
  MEMBERS ||--o{ CHAT_MESSAGES : sends
  EVENTS ||--o{ EVENT_REGISTRATIONS : receives
  MEMBERS ||--o{ EVENT_REGISTRATIONS : registers
  NOTICES {
    uuid id PK
    text title
    text body
    timestamptz published_at
  }
  EVENTS {
    uuid id PK
    text title
    text description
    timestamptz starts_at
    timestamptz ends_at
    text location
    text cover_url
  }
  COMMITTEE {
    uuid id PK
    text name
    text role
    text photo_url
    text socials
  }
  MEMBERS {
    uuid id PK
    text member_id
    text full_name
    text department
    text batch
    text blood_group
    text status
    date issue_date
    date expire_date
    text photo_url
  }
  CONTACT_MESSAGES {
    uuid id PK
    text name
    text email
    text subject
    text message
    timestamptz created_at
  }
  LEARNING_PROGRESS {
    uuid id PK
    uuid member_id FK
    text device
    int quiz_score
    timestamptz completed_at
  }
  CHAT_MESSAGES {
    uuid id PK
    uuid member_id FK
    text role
    text content
    timestamptz created_at
  }
```

**Verification**
1. `npm run lint` and `npm run build` pass cleanly.
2. Dev server smoke: navbar glassifies on scroll; theme toggle persists; hero animations respect `prefers-reduced-motion`; all sections render in both themes with no contrast regressions.
3. Contact form submits and a row lands in Supabase `contact_messages`; RLS blocks anonymous writes to `members`.
4. `/login` + `/register` work via Supabase; protected routes redirect to `/login`.
5. Lighthouse (mobile) — Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95 in both themes.
6. Cross-browser check: Chrome, Edge, Firefox; keyboard-only nav reaches every interactive element.
