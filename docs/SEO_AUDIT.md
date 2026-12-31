# Technical & On-Page SEO Audit — Health City Clinic

**Canonical Domain:** `https://ourclinic.in`  
**Brand Name:** Health City Clinic (Badarpur, South Delhi, New Delhi)

## 1. Technical SEO Implemented
- **Canonical & Metadata Base**: `metadataBase: new URL("https://ourclinic.in")` and `alternates: { canonical: "/" }` in `src/app/layout.tsx`.
- **Host Redirect**: `next.config.ts` configures a permanent `301/308` redirect from `www.ourclinic.in` to `https://ourclinic.in/:path*`. HTTPS enforcement is handled at Vercel/CDN edge.
- **Sitemap**: `src/app/sitemap.ts` outputs `https://ourclinic.in/` cleanly with no preview, staging, or private routes.
- **Robots**: `src/app/robots.ts` allows `*` and `OAI-SearchBot`, disallows `GPTBot`, and references `https://ourclinic.in/sitemap.xml`.
- **Open Graph & App Icons**: `src/app/opengraph-image.tsx` (1200×630) and `src/app/icon.tsx` (64×64) provide branded social previews and favicon.
- **Structured Data**: `@graph` JSON-LD linking `WebSite`, `MedicalClinic`, `Dentist` (Health City Dental Clinic), and `DiagnosticLab` (Scanhealth Diagnostics). Only verified fields are included (no invented `geo` coordinates, `postalCode`, `aggregateRating`, or `review`).

## 2. On-Page SEO Structure
- **Title Tag**: `Health City Clinic, Badarpur, New Delhi | Doctors, Dental & Diagnostics`
- **Meta Description**: Concise, patient-focused summary covering Badarpur, consultations, Health City Dental Clinic, Scanhealth Diagnostics, and WhatsApp appointments.
- **Single H1**: `Healthcare, dental care and diagnostics in Badarpur.`
- **Semantic Hierarchy**: `H2` per major section (`#departments`, `#doctors`, `#dental`, `#diagnostics`, `#services`, `#rates`, `#gallery`, `#contact`) and `H3` for individual doctors, treatments, and rate tables.
- **Server-Rendered Content**: All doctor schedules, dental treatments, diagnostic services, rates, and contact details are rendered in initial HTML for full crawlability.

## 3. Single-Page Architecture Limitation & Future Phase
Because this release is a single-page application (`https://ourclinic.in/`), there is **one primary indexable URL**. If the clinic later wants stronger organic search visibility for specific high-intent services (for example, Root Canal Treatment, Uroflowmetry, or ENT Endoscopy in Badarpur), we recommend adding **dedicated, genuinely informative service pages** in Phase 2 rather than doorway or thin location pages.
