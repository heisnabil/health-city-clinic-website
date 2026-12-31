# SEO & Analytics Launch Checklist — `ourclinic.in`

> Note: Do not mark Search Console, Bing Webmaster, or Google Business Profile items as complete until the clinic owner or administrator executes them on the live domain.

## 1. Domain & Hosting (Vercel / DNS)
- [ ] Add `ourclinic.in` and `www.ourclinic.in` in the hosting dashboard.
- [ ] Set `ourclinic.in` as the **primary production domain** and confirm `www.ourclinic.in` redirects (`301/308`) to `https://ourclinic.in`.
- [ ] Verify SSL/TLS certificate is active and HTTP redirects to HTTPS.
- [ ] Confirm `https://ourclinic.in/robots.txt`, `https://ourclinic.in/sitemap.xml`, and `https://ourclinic.in/llms.txt` return `200 OK`.

## 2. Google Search Console
- [ ] Create a **Domain Property** for `ourclinic.in`.
- [ ] Add the DNS `TXT` verification record at the domain registrar and complete verification.
- [ ] Submit `https://ourclinic.in/sitemap.xml` under *Sitemaps*.
- [ ] Run *URL Inspection* on `https://ourclinic.in/` and request indexing.
- [ ] Check *Mobile Usability*, *Core Web Vitals* (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1), and *Search Queries / AI Insights* after crawl.

## 3. Bing Webmaster Tools & IndexNow
- [ ] Add `https://ourclinic.in` to Bing Webmaster Tools (import from GSC or verify via DNS/meta).
- [ ] Submit `https://ourclinic.in/sitemap.xml`.
- [ ] Optionally configure an IndexNow key file in `public/` for instant update pings.

## 4. Schema & Rich Results Validation
- [ ] Validate `https://ourclinic.in/` in **Google Rich Results Test** and **Schema Markup Validator**.
- [ ] Confirm zero warnings/errors on `MedicalClinic`, `Dentist`, and `DiagnosticLab` `@graph` nodes.

## 5. Optional Analytics (GA4)
- [ ] If GA4 is enabled later, supply the measurement ID via an environment variable (e.g. `NEXT_PUBLIC_GA_MEASUREMENT_ID`) — never hardcode private tokens.
- [ ] Add a consent/privacy notice if tracking cookies are introduced.
