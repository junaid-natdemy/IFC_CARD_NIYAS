# Obsidian Executive — Premium NFC Digital Business Card

A luxury NFC Digital Business Card platform built on Next.js App Router, strict TypeScript, and Tailwind CSS.

> **Current Phase:** Project Foundation & Design System Setup. UI sections, dynamic profile pages, vCard generation, and database schemas are intentionally deferred to subsequent phases.

---

## Technology Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS v4 + Centralized CSS Design Tokens
- **Animation:** Motion for React (`motion`)
- **Icons:** Lucide React (`lucide-react`)
- **Forms & Validation:** React Hook Form (`react-hook-form`) + Zod (`zod`)
- **Linting:** ESLint (`eslint-config-next`)
- **Package Manager:** `pnpm`

---

## Getting Started

### Prerequisites

- Node.js `>= 20.x`
- `pnpm` `>= 10.x`

### Setup

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Create a local environment file from the example:
   ```bash
   cp .env.example .env.local
   ```

3. Start the development server:
   ```bash
   pnpm dev
   ```

---

## Available Scripts

| Script | Description |
| :--- | :--- |
| `pnpm dev` | Starts the Next.js development server |
| `pnpm build` | Builds the production bundle |
| `pnpm start` | Runs the compiled production server |
| `pnpm lint` | Runs ESLint across the codebase |
| `pnpm typecheck` | Runs TypeScript type checking (`tsc --noEmit`) |

---

## Folder Architecture

```text
src/
├── app/                  # App Router pages, layouts, global CSS, and future API/dynamic routes
│   ├── api/              # Future API route handlers (e.g., vCard download, health)
│   ├── globals.css       # Tailwind CSS v4 @theme mapping & base styles
│   ├── layout.tsx        # Root layout with Next.js font optimization
│   └── page.tsx          # Foundation placeholder page
├── components/
│   ├── layout/           # Shared structural layout components
│   └── ui/               # Reusable primitive UI components
├── config/               # Centralized app, theme, route, and env configuration
│   ├── env.ts            # Zod-validated environment variables
│   ├── routes.ts         # Route builders (including future /[slug] NFC profile routes)
│   ├── site.ts           # Site metadata and brand configuration
│   └── theme.ts          # Programmatic Obsidian Executive theme constants
├── data/                 # Centralized static/demo business data (separated from UI)
├── features/             # Feature-specific modules
│   ├── admin/            # Future admin dashboard & profile management
│   ├── profile/          # Future NFC profile presentation components
│   ├── qr/               # Future QR code generation & sharing
│   └── vcard/            # Future downloadable vCard (.vcf) generation
├── lib/                  # Shared utilities and validation schemas
│   ├── validation/       # Reusable Zod schemas (e.g., profile slug validation)
│   └── cn.ts             # Conditional class name helper
├── server/               # Future server-only integrations
│   ├── db/               # Future PostgreSQL + Prisma client & repositories
│   └── services/         # Future server-side business services
├── styles/
│   └── tokens.css        # Centralized Obsidian Executive CSS custom properties
└── types/                # Shared TypeScript domain contracts (profiles, contacts, services)

public/
├── icons/                # Static icon assets
└── images/               # Static image assets
```

### Dynamic NFC Profile Route Readiness

Future public profile routes such as `/johndoe` will live under `src/app/[slug]/page.tsx`. Route builders (`APP_ROUTES.profile`), reserved system slugs (`RESERVED_PROFILE_SLUGS`), and Zod slug validation (`profileSlugSchema`) are pre-configured in `src/config/routes.ts` and `src/lib/validation/slug.ts`.

---

## Design System — Obsidian Executive

### Brand Palette

| Token | CSS Variable | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Midnight Black** | `--brand-midnight-black` | `#08090B` | Primary dark-first canvas background |
| **Soft White** | `--brand-soft-white` | `#F5F3EF` | Primary editorial text and high-contrast foreground |
| **Champagne Gold** | `--brand-champagne-gold` | `#C6A76A` | Restrained luxury accents, hairlines, and key highlights |

### Typography

- **Headings (`--font-serif`):** `Cormorant Garamond` via `next/font/google`
- **Body & UI (`--font-sans`):** `Plus Jakarta Sans` via `next/font/google`

### Design Guardrails

- **Embrace:** Classic editorial hierarchy, refined spacing, minimal borders, restrained champagne gold, dark-first sophistication, and mobile-first ergonomics.
- **Avoid:** Neon colors, excessive gradients, pervasive glassmorphism, unnecessary glow effects, and generic SaaS dashboard aesthetics.

---

## Coding Conventions

1. **Strict TypeScript:** `strict`, `noUncheckedIndexedAccess`, `noImplicitOverride`, and `noFallthroughCasesInSwitch` are enabled. Avoid `any` (enforced as an ESLint error).
2. **Server Components by Default:** Keep components as React Server Components unless client-side interactivity, browser APIs, or Motion animations require `"use client"`.
3. **Separation of Concerns:** Keep business data in `src/data/` or `src/server/`, configuration in `src/config/`, and pure domain contracts in `src/types/`.
4. **Type-Only Imports:** Use `import type` for TypeScript types and interfaces.
5. **Centralized Tokens:** Always reference semantic Tailwind theme classes (`bg-background`, `text-foreground`, `text-accent`, `border-border`) rather than hardcoding hex values in components.
