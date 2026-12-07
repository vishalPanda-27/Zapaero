<div align="center">

# ZAPAERO

### Autonomous Drone Charging Infrastructure

*Extending the range of autonomous flight.*

![Status](https://img.shields.io/badge/status-in%20development-orange)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TanStack Start](https://img.shields.io/badge/TanStack%20Start-1.168-FF4154)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-package%20manager-000000?logo=bun&logoColor=white)
![Vitest](https://img.shields.io/badge/tested%20with-Vitest-6E9F18?logo=vitest&logoColor=white)

</div>

---

## Table of Contents

1. [Overview](#overview)
2. [Project Preview](#project-preview)
3. [Key Features](#key-features)
4. [Technology Stack](#technology-stack)
5. [Project Architecture](#project-architecture)
6. [Installation and Setup](#installation-and-setup)
7. [Running the Application](#running-the-application)
8. [Application Routes](#application-routes)
9. [UI Components and Reusability](#ui-components-and-reusability)
10. [Assets and Styling](#assets-and-styling)
11. [Configuration](#configuration)
12. [Development Guidelines](#development-guidelines)
13. [Deployment](#deployment)
14. [Troubleshooting](#troubleshooting)
15. [Future Enhancements](#future-enhancements)
16. [Contributing](#contributing)
17. [License](#license)
18. [Author and Acknowledgements](#author-and-acknowledgements)

---

## Overview

**Zapaero** is the marketing and investor-facing website for an early-stage company building **autonomous charging infrastructure for drones (UAVs)**.

**The problem:** commercial drones are limited by battery life. Most missions end not because the task is done, but because the battery is — the site's own tagline is *"Infrastructure ends batteries."* Every return-to-base cycle needs a human to swap or recharge packs.

**The proposed solution**, as presented on the site:

- **Autonomous Charging Pad** — a weatherproof landing platform with contact-based fast charging and computer-vision aided precision landing.
- **UAV Integration Kit** — a retrofit module (landing beacon, contact array and flight-stack SDK, MAVLink / ROS2) so third-party drones can dock automatically.
- **Hop-Mode Range Network** — a distributed network of pads that plans multi-hop missions, extending single-flight range by 3–8x.

> [!NOTE]
> This repository contains the **website only**: a single, server-rendered landing page. It does not contain drone firmware, a fleet dashboard, an API or a database. The hardware products described on the page are presented as in development.

---

## Project Preview

The page uses four images, served from the Lovable CDN and referenced through pointer files in `src/assets/`:

| Asset pointer | Used in |
| --- | --- |
| `hero-drone-pad.jpg.asset.json` | Hero section background |
| `tech-charging-pad.jpg.asset.json` | Technology → Autonomous Charging Pad |
| `tech-uav.jpg.asset.json` | Technology → UAV Integration Kit |
| `tech-network.jpg.asset.json` | Technology → Hop-Mode Range Network |

### Screenshots

> [!TIP]
> Screenshots have not been added yet. Save them under `docs/screenshots/` and replace the placeholders below.

| Section | Screenshot |
| --- | --- |
| Hero | `<!-- TODO: docs/screenshots/hero.png -->` |
| Technology | `<!-- TODO: docs/screenshots/technology.png -->` |
| Roadmap | `<!-- TODO: docs/screenshots/roadmap.png -->` |
| Request a demo form | `<!-- TODO: docs/screenshots/contact.png -->` |
| Mobile view | `<!-- TODO: docs/screenshots/mobile.png -->` |

---

## Key Features

Everything below is implemented in the current code.

| Feature | Where | What it does |
| --- | --- | --- |
| Fixed navigation bar | `Nav` | Translucent, blurred header with the Zapaero logo mark and anchor links to Mission, Technology, Roadmap, Partners and Contact, plus a "Request Demo" button. Links collapse on small screens. |
| Hero with live telemetry | `Hero`, `useLiveCoords` | Full-width hero image with a HUD-style overlay. A small hook updates a **UTC clock every second** next to fixed coordinates (12.9716° N, 77.5946° E). |
| Mission strip | `MissionStrip` | Headline metrics: charge cycle, range extension, network nodes. |
| About | `About` | Problem statement, a founder note and the founding team block (Aerogrid Technologies). |
| Technology showcase | `Technology` | Three product cards with image, description, status badge (e.g. *IN DEVELOPMENT*) and spec rows such as charge time, landing accuracy, dock success and node spacing. |
| Roadmap timeline | `Roadmap` | Four phases: Bench Prototype → Field Prototype → Pilot Deployment → Network Scale. |
| Trust & partners | `Trust` | Partner slots (currently marked *TBD*) and four engineering commitments. |
| Request a demo form | `Contact` | Name, organization, email and message fields with built-in browser validation. On submit it shows a confirmation state. |
| Footer | `Footer` | Brand, links and copyright. |
| SEO metadata | `__root.tsx` | Page title, description and Open Graph tags. |
| 404 and error pages | `__root.tsx` | Styled "Page not found" page and a "This page didn't load" page with a retry button. |
| Error reporting | `src/lib/` | Runtime and server-render errors are captured and reported to the Lovable editor. |

> [!WARNING]
> **The demo form does not send or store anything.** Its submit handler only calls `e.preventDefault()` and switches the form to its "submitted" state. No email is sent and no data is saved. See [Future Enhancements](#future-enhancements).

---

## Technology Stack

### Core

| Technology | Version | Purpose |
| --- | --- | --- |
| [React](https://react.dev) | 19 | UI library |
| [TanStack Start](https://tanstack.com/start) | 1.168 | Full-stack React framework: server-side rendering and the server entry |
| [TanStack Router](https://tanstack.com/router) | 1.170 | Type-safe, file-based routing |
| [TanStack Query](https://tanstack.com/query) | 5 | Data-fetching cache; a `QueryClient` is created in the router context (no queries are used yet) |
| [TypeScript](https://www.typescriptlang.org) | 5.8 | Strict static typing |
| [Vite](https://vite.dev) | 8 | Dev server and bundler |
| [Nitro](https://nitro.build) | 3 (beta) | Builds the production server bundle |

### Styling and UI

| Technology | Purpose |
| --- | --- |
| [Tailwind CSS v4](https://tailwindcss.com) + `@tailwindcss/vite` | Utility-first styling with theme tokens in CSS |
| `tw-animate-css` | Animation utilities |
| [shadcn/ui](https://ui.shadcn.com) on [Radix UI](https://www.radix-ui.com) | Accessible component library in `src/components/ui/` |
| `class-variance-authority`, `clsx`, `tailwind-merge` | Component variants and class merging (`cn()` helper) |
| [lucide-react](https://lucide.dev) | Icons (ArrowRight, BatteryCharging, Radio, Network, Cpu, ShieldCheck, Gauge, Waypoints…) |
| Google Fonts | Inter (body), Space Grotesk (display), JetBrains Mono (technical labels) |

Libraries installed for the UI kit but **not used by the landing page today**: `react-hook-form`, `@hookform/resolvers`, `zod`, `date-fns`, `react-day-picker`, `recharts`, `embla-carousel-react`, `cmdk`, `vaul`, `sonner`, `input-otp`, `react-resizable-panels`.

### Tooling

| Tool | Purpose |
| --- | --- |
| [Bun](https://bun.sh) | Package manager (`bun.lock`, `bunfig.toml`) |
| `@lovable.dev/vite-tanstack-config` | Preconfigured Vite setup (plugins, `@` alias, env injection) |
| ESLint 9 + typescript-eslint + react-hooks plugin | Linting |
| Prettier 3 | Formatting |
| Vitest 4 + Testing Library + jsdom | Tests |

---

## Project Architecture

### Overview

```mermaid
flowchart LR
    B[Browser] -->|HTTP request| S[src/server.ts<br/>SSR entry + error wrapper]
    S --> R[src/router.tsx<br/>createRouter + QueryClient]
    R --> T[src/routeTree.gen.ts<br/>generated]
    T --> Root[src/routes/__root.tsx<br/>HTML shell, head, fonts, 404, errors]
    Root --> Index[src/routes/index.tsx<br/>landing page]
    Index --> Sections[Nav · Hero · MissionStrip · About · Technology · Roadmap · Trust · Contact · Footer]
    Index --> Assets[src/assets/*.asset.json<br/>CDN image URLs]
    Root --> CSS[src/styles.css<br/>theme tokens]
```

The server renders the page to HTML, then React hydrates it in the browser so the clock and form become interactive.

### Directory tree

```text
zapaero/
├── public/
│   ├── favicon.ico            # Browser tab icon
│   └── robots.txt             # Search-engine crawl rules
├── src/
│   ├── assets/                # *.asset.json pointers to CDN-hosted images
│   ├── components/
│   │   └── ui/                # shadcn/ui components (button, dialog, input, ...)
│   ├── hooks/
│   │   └── use-mobile.tsx     # useIsMobile() viewport hook
│   ├── lib/
│   │   ├── utils.ts           # cn() class-name helper
│   │   ├── error-capture.ts   # Captures runtime errors
│   │   ├── error-page.ts      # Fallback HTML for server-render failures
│   │   └── lovable-error-reporting.ts
│   ├── routes/
│   │   ├── __root.tsx         # Root layout: <html>, head, providers, 404, error view
│   │   └── index.tsx          # The landing page and all its sections
│   ├── test/
│   │   ├── setup.ts           # jest-dom matchers
│   │   └── app-routing.test.tsx
│   ├── routeTree.gen.ts       # AUTO-GENERATED route tree — do not edit
│   ├── router.tsx             # Router factory
│   ├── server.ts              # Server entry (wraps SSR with error handling)
│   ├── start.ts               # TanStack Start instance config
│   └── styles.css             # Tailwind import, theme tokens, custom utilities
├── AGENTS.md                  # Rules for AI coding agents / Lovable
├── bunfig.toml                # Bun install settings
├── components.json            # shadcn/ui configuration
├── eslint.config.js
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

### Key files

| File | Responsibility |
| --- | --- |
| `src/routes/__root.tsx` | Document shell, `<head>` metadata, font links, `QueryClientProvider`, not-found and error components |
| `src/routes/index.tsx` | Composes the landing page from section components defined in the same file |
| `src/router.tsx` | Creates the router with the generated route tree and a fresh `QueryClient` |
| `src/server.ts` | Production/SSR request handler; shows a fallback error page if rendering fails |
| `src/routeTree.gen.ts` | Generated by the TanStack Router plugin on dev and build |

### Routing and component organization

Routing is **file-based**: each file in `src/routes/` is a route, and the plugin generates `routeTree.gen.ts`. The landing page keeps its sections as local functions in `index.tsx`, separated by banner comments (`/* ---- HERO ---- */`), so each section is easy to find.

### Hooks and utilities

| Module | Export | Description |
| --- | --- | --- |
| `src/hooks/use-mobile.tsx` | `useIsMobile()` | `true` when the viewport is under the mobile breakpoint (used by the sidebar component) |
| `src/routes/index.tsx` | `useLiveCoords()` | Returns fixed coordinates plus a UTC time string refreshed every second |
| `src/lib/utils.ts` | `cn(...classes)` | Merges Tailwind classes with `clsx` + `tailwind-merge` |

---

## Installation and Setup

### Prerequisites

- **Git**
- **Bun** (recommended — the repo ships a `bun.lock`)
- Node.js 20+ is useful for editor tooling, though Bun alone is enough to install and run

### Install Bun

```bash
# macOS / Linux
curl -fsSL https://bun.sh/install | bash

# Windows (PowerShell)
powershell -c "irm bun.sh/install.ps1 | iex"

bun --version
```

### Clone and install

```bash
git clone <your-repository-url> zapaero
cd zapaero
bun install
```

> [!NOTE]
> `bunfig.toml` sets `minimumReleaseAge = 86400`, so Bun skips package versions published less than 24 hours ago. This is an intentional supply-chain safeguard.

---

## Running the Application

All scripts below come from `package.json`.

| Command | Runs | Description |
| --- | --- | --- |
| `bun run dev` | `vite dev` | Start the development server with hot reload |
| `bun run build` | `vite build` | Production build |
| `bun run build:dev` | `vite build --mode development` | Build in development mode (easier debugging) |
| `bun run preview` | `vite preview` | Serve the last production build locally |
| `bun run lint` | `eslint .` | Lint the project |
| `bun run format` | `prettier --write .` | Format all files |
| `bun run test` | `vitest run` | Run the tests once |
| `bun run test:watch` | `vitest` | Run tests in watch mode |

```bash
bun run dev          # then open the URL printed in the terminal
bun run build && bun run preview
```

---

## Application Routes

| Path | File | Description |
| --- | --- | --- |
| `/` | `src/routes/index.tsx` | The Zapaero landing page |
| any other path | `__root.tsx` → `NotFoundComponent` | Styled 404 page with a "Go home" link |

In-page navigation uses anchors rather than routes:

| Anchor | Section |
| --- | --- |
| `#top` | Hero |
| `#mission` | Mission / About |
| `#technology` | Technology |
| `#roadmap` | Roadmap |
| `#partners` | Trust & partners |
| `#contact` | Request a demo |

---

## UI Components and Reusability

**Page sections** (`src/routes/index.tsx`): `Nav`, `Hero`, `MissionStrip`, `About`, `Technology`, `Roadmap`, `Trust`, `Contact`, `Footer`, plus small helpers such as `LogoMark` and the form `Field`. Content like product specs and roadmap phases is written as arrays and rendered with `.map()`, so adding an item means adding one object.

**Component library** (`src/components/ui/`) — shadcn/ui components you own and can edit:

| Category | Components |
| --- | --- |
| Forms | `button`, `input`, `textarea`, `label`, `checkbox`, `radio-group`, `select`, `switch`, `slider`, `form`, `input-otp`, `calendar`, `toggle`, `toggle-group` |
| Overlays | `dialog`, `alert-dialog`, `sheet`, `drawer`, `popover`, `hover-card`, `tooltip`, `dropdown-menu`, `context-menu`, `menubar` |
| Layout & navigation | `card`, `separator`, `tabs`, `accordion`, `collapsible`, `scroll-area`, `resizable`, `aspect-ratio`, `sidebar`, `navigation-menu`, `breadcrumb`, `pagination` |
| Feedback & data | `alert`, `badge`, `progress`, `skeleton`, `sonner`, `table`, `chart`, `avatar`, `carousel`, `command` |

```tsx
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
```

The landing page itself is built mostly with plain Tailwind classes and the project's custom utilities rather than these components.

---

## Assets and Styling

### Assets

Images are not stored in the repository. Each `src/assets/*.asset.json` file holds a CDN URL and metadata, and is imported like this:

```tsx
import heroImgAsset from "@/assets/hero-drone-pad.jpg.asset.json";
const heroImg = heroImgAsset.url;
```

Files that must keep a fixed URL (`favicon.ico`, `robots.txt`) live in `public/`.

### Styling approach

`src/styles.css` is the single source of design truth:

- **Tailwind v4** imported directly, with theme tokens declared in `@theme inline`.
- **Colour tokens** as CSS variables — `background`, `foreground`, `surface`, `surface-elev`, `primary`, `muted`, `border`, `border-strong`, and the accent `signal` / `signal-dim` — available as classes like `bg-surface` or `text-signal`.
- **Fonts**: `font-sans` (Inter), `font-display` (Space Grotesk), `font-mono` (JetBrains Mono).
- **Sharp radii** (2–6 px) for an engineering / aerospace look.
- **Custom utilities** (`@utility`): `mono` (monospace telemetry labels), `hair` / `hair-strong` (hairline borders), `grid-bg`, `radial-fade` and `glow-primary`.

To restyle the site, change the variables in `styles.css` rather than individual classes.

---

## Configuration

| File | Purpose |
| --- | --- |
| `vite.config.ts` | Uses `@lovable.dev/vite-tanstack-config`, which already includes TanStack Start, React, Tailwind, tsconfig paths and Nitro. Points the server entry at `src/server.ts`. **Do not add those plugins again.** |
| `tsconfig.json` | Strict TypeScript, including `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` and `noPropertyAccessFromIndexSignature`; `@/*` maps to `src/*` |
| `vitest.config.ts` | Test runner config (jsdom, `src/test/setup.ts`) |
| `eslint.config.js` | ESLint flat config |
| `.prettierrc` / `.prettierignore` | Formatting rules |
| `components.json` | shadcn/ui paths and aliases |
| `bunfig.toml` | Text lockfile and the 24-hour release-age guard |
| `AGENTS.md` | Instructions for AI agents working on the repo |

### Environment variables

**None are required.** The application code does not read any environment variables, so no `.env` file is needed.

---

## Development Guidelines

### Conventions

- TypeScript everywhere; import from `src` with the `@/` alias.
- Keep page sections as clearly labelled functions; move one to `src/components/` once it is reused.
- Use theme tokens (`bg-background`, `text-signal`) instead of hard-coded colours.
- Never edit `src/routeTree.gen.ts`.
- Run `bun run lint` and `bun run test` before pushing.

### Add a new page

Create `src/routes/about.tsx`:

```tsx
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About — Zapaero" }] }),
  component: AboutPage,
});

function AboutPage() {
  return <main className="mx-auto max-w-3xl p-8">About Zapaero</main>;
}
```

The route tree updates automatically. Link to it with `<Link to="/about">` from `@tanstack/react-router`.

### Add a component

```bash
# a shadcn/ui component
bunx shadcn@latest add <component>
```

Your own reusable components go in `src/components/` (e.g. `src/components/SpecCard.tsx`).

### Add an asset

When working in Lovable, upload the image there and it becomes a `.asset.json` pointer. Outside Lovable you can place a file in `src/assets/` and import it directly — Vite will bundle it.

### Git workflow

- `main` stays deployable; work on branches like `feature/roadmap-update` or `fix/nav-mobile`.
- Use clear commit messages, e.g. [Conventional Commits](https://www.conventionalcommits.org) (`feat:`, `fix:`, `docs:`).
- If the repo is connected to Lovable, **do not force-push or rewrite pushed history** — commits sync with the Lovable editor.

---

## Deployment

```bash
bun run build
```

This builds both a client bundle and a server bundle. Because the site uses **server-side rendering**, it needs a host that can run server code — it is not a plain static folder.

| Option | Notes |
| --- | --- |
| **Lovable (recommended)** | Click **Publish** in the Lovable editor. No configuration needed. |
| **Cloudflare Workers** | The build targets Cloudflare by default (per the Lovable Vite config), so this is the closest match for self-hosting. |
| **Vercel / Netlify** | Possible through Nitro presets, but requires changing the build target in `vite.config.ts` and testing. Not configured today. |

---

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `bun: command not found` | Install Bun (see above) and restart your terminal. |
| `bun install` can't find a very new version | That's the 24-hour guard in `bunfig.toml`; wait a day or pin an older version. |
| Errors about duplicate plugins | Remove any manually added TanStack/React/Tailwind plugins from `vite.config.ts` — the shared config already includes them. |
| New page shows 404 or a blank screen | The string in `createFileRoute("/x")` must match the file path. Restart `bun run dev` to regenerate the route tree. |
| Edits to `routeTree.gen.ts` disappear | Expected — it is regenerated. Change files in `src/routes/` instead. |
| A Tailwind class does nothing | Tailwind v4 renamed some classes (e.g. `bg-gradient-to-*` → `bg-linear-to-*`). Custom colours need a token in `@theme inline`. |
| `window is not defined` | Code runs on the server first; move browser-only code into `useEffect`. |
| Port already in use | Stop the other process, or run `bun run dev -- --port 3000`. |
| Type errors like TS4111 or "possibly undefined" | Caused by the strict options in `tsconfig.json`; use bracket access or handle the `undefined` case. |

---

## Future Enhancements

> These are **not implemented**.

- Make the "Request a demo" form save submissions and email the team.
- Replace the *TBD* partner slots with real partners and logos.
- Add real screenshots to this README.
- Dedicated pages (e.g. per-product or careers) with their own metadata.
- Social share image (`og:image`) and a sitemap.
- Tests for the landing page sections and the form.

---

## Contributing

1. **Fork** the repository.
2. **Create a branch**: `git checkout -b feature/your-change`
3. **Make your changes**, then run `bun run lint` and `bun run test`.
4. **Commit**: `git commit -m "feat: describe your change"`
5. **Push**: `git push origin feature/your-change`
6. **Open a pull request** describing what changed and why, with screenshots for visual changes.

---

## License

Licensing information has not yet been specified. No `LICENSE` file is included, so all rights are reserved by the owner until one is added.

---

## Author and Acknowledgements

The site names **Aerogrid Technologies** as the founding team behind Zapaero. No individual author details are included in the repository.

Built with:
[Lovable](https://lovable.dev) ·
[TanStack](https://tanstack.com) ·
[React](https://react.dev) ·
[Vite](https://vite.dev) ·
[Tailwind CSS](https://tailwindcss.com) ·
[shadcn/ui](https://ui.shadcn.com) ·
[Radix UI](https://www.radix-ui.com) ·
[Lucide](https://lucide.dev) ·
[Bun](https://bun.sh) ·
[Vitest](https://vitest.dev)
