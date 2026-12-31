# Health City Clinic — Badarpur, New Delhi

Official single-page website for **Health City Clinic**, **Health City Dental Clinic**, and **Scanhealth Diagnostics** in Badarpur, New Delhi (`https://ourclinic.in`).

## Overview

Built with Next.js App Router, TypeScript, Tailwind CSS, Radix UI, Lucide React, and Motion, the site presents verified doctor duty schedules, dental treatment offers, diagnostic facilities, official clinic rates, an original poster archive, and direct department-routed WhatsApp appointment enquiries.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 with shadcn CSS variables (Black + Deep Maroon + Burgundy theme)
- **UI Primitives:** Radix UI (Dialog, Accordion) & Lucide React
- **Motion:** `motion/react` with `prefers-reduced-motion` support
- **Typography:** `Newsreader` (editorial display) & `Geist` (UI/body) via `next/font/google`

## Features

- **Department-Routed WhatsApp Appointments:** Separate pre-filled WhatsApp enquiries for General OPD (`+91 98703 26962`), Health City Dental Clinic (`+91 70680 35272`), and Scanhealth Diagnostics (`+91 96259 75569`).
- **Doctors Duty Schedule:** Filterable directory of all 8 clinic and visiting doctors with responsive layouts (desktop table, 2-column tablet cards, mobile accordions).
- **Health City Dental Clinic & Scanhealth Diagnostics:** Editorial showcases with click-to-zoom original clinic posters.
- **Official Clinic Rate List:** Procedures & nursing care (At Clinic vs. At Home), specialised procedures, and consultation fees.
- **Location & Directions:** Google Maps area search integration (`Dharamvir Market, Badarpur, New Delhi`) and WhatsApp location confirmation.
- **Technical & AI SEO:** Canonical metadata for `https://ourclinic.in`, `@graph` Schema.org JSON-LD (`MedicalClinic`, `Dentist`, `DiagnosticLab`), `robots.ts` (`OAI-SearchBot` allowed, `GPTBot` disallowed), `sitemap.ts`, `opengraph-image.tsx`, `icon.tsx`, and `public/llms.txt`.

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Typecheck and build for production
npm run typecheck
npm run build
npm run start
```

## Documentation

Audit and SEO documentation is located in `docs/`:
- `docs/ASSET_INVENTORY.md`
- `docs/CONTENT_AUDIT.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/UI_UX_AUDIT.md`
- `docs/SEO_AUDIT.md`
- `docs/SEO_KEYWORD_MAP.md`
- `docs/SEO_LAUNCH_CHECKLIST.md`
- `docs/LOCAL_SEO_PLAN.md`
- `docs/AI_DISCOVERABILITY.md`
