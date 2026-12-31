# UI/UX & Content Audit — Health City Clinic (Second Pass)

**Audited URL:** Local build (`http://localhost:3010`) & codebase (`src/`)  
**Target Domain:** `https://ourclinic.in`  
**Audit Date:** 2026-12-31

---

## 1. Visual & Structural Weaknesses Identified

| Area | Issue Observed in Pass 1 | Planned Correction |
|---|---|---|
| **Hero Section** | Displayed three competing rectangular WhatsApp action cards in the left column plus a secondary card with logo, two poster modal buttons, and a separate "Compose Enquiry" trigger on the right. Felt busy and template-like. | Rebuild into a typography-led editorial hero with the H1 *"Healthcare, dental care and diagnostics in Badarpur."*, concise supporting copy, **one unified interactive booking control** with clear department selection (`General OPD`, `Dental`, `Diagnostics`), and a clean brand visual anchor on the right without competing buttons. |
| **Repetition of Working Hours & Disclaimers** | `8:00 AM – 10:30 PM` and *"appointments confirmed by reception"* were repeated across Hero, Navbar mobile sheet, Doctors, Dental, Pricing, Contact, and Footer. | Consolidate clinic hours to the Hero metadata strip and Contact/Footer. Keep confirmation note once in the booking modal and footer. |
| **Rate List & Timetable Duplication** | The original timetable and rate list posters were triggered in Hero, Doctors, Pricing, AND Gallery. | Keep readable HTML tables/directory as primary in their sections, and keep original poster viewing inside the **Gallery** (plus optional inline timetable reference). |
| **Department Navigation vs. Medical Departments** | Two consecutive sections with card-like grids right below the Hero created visual monotony. | Convert **Department Navigation** into a crisp 3-column ruled architectural index bar (`01 / 02 / 03`) and **Medical Departments** into a clean hairline-ruled 8-speciality directory without redundant fee pills. |
| **Dental Cards** | Featured card + 4 cards each had two separate "View Poster" triggers (image + footer link) and verbose bullets. | Streamline each treatment into a balanced image-led layout with click-to-zoom on the artwork itself, clear price, concise summary, and one WhatsApp enquiry link. |
| **Diagnostics Layout** | Flat list of 10 identical rows with repetitive descriptions. | Group the 10 confirmed facilities into 3 clear clinical categories (*Pathology & Sample Collection*, *Imaging & Cardiac*, *Urology & ENT Endoscopy*) alongside the 3 original diagnostic posters. |
| **Mobile Pricing Table** | Procedures & Nursing Care forced horizontal scrolling (`min-w-[640px]`) on 375px–390px screens. | Keep the clean comparison table on desktop (`md:block`) and render an accessible Radix `Accordion` on mobile (`md:hidden`) showing At-Clinic vs At-Home charges and notes clearly. |
| **SEO & Domain** | `sitemap.ts` used `healthcityclinic.example`, no `metadataBase`, no `opengraph-image.tsx`, no `llms.txt`, and `robots.ts` lacked `OAI-SearchBot` / `GPTBot` rules. | Configure `https://ourclinic.in` across `layout.tsx`, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `icon.tsx`, `public/llms.txt`, and `@graph` JSON-LD. |
