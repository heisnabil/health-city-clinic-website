# AI Search & Crawler Discoverability — Health City Clinic

**Domain:** `https://ourclinic.in`

## 1. Crawler Access Policy (`src/app/robots.ts`)
- **`*` (Googlebot, Bingbot, etc.)**: `Allow: /` — full access to HTML, CSS, JavaScript, and images required for rendering.
- **`OAI-SearchBot`**: `Allow: /` — permits ChatGPT Search / OpenAI search indexing of live clinic schedules, treatments, and contact routes.
- **`GPTBot`**: `Disallow: /` — blocks bulk model-training scraping by default unless the clinic explicitly approves it later.
- **Sitemap**: `https://ourclinic.in/sitemap.xml`

## 2. `public/llms.txt` (`https://ourclinic.in/llms.txt`)
- Provides a concise, factual Markdown summary of Health City Clinic, its three WhatsApp desks, all 8 doctors' verified schedules, 5 dental offers, 10 diagnostic facilities, and consultation fees.
- **Important nuance**: Google Search documentation notes that Google does not use `llms.txt` for search ranking or AI Overviews; however, maintaining an accurate `llms.txt` helps AI assistants and third-party agents parse verified clinic facts cleanly without hallucinating phone numbers or hours.
- **Maintenance rule**: Update `public/llms.txt` alongside `src/data/` whenever timings, fees, or phone numbers change.

## 3. Medical Content Trustworthiness
- All copy strictly reflects clinic-supplied timetables, rate sheets, and posters.
- No unverified medical advice, fabricated clinical claims, or unreviewed clinician attributions are published.
- Any schedule or fee discrepancy is transparently noted for reception confirmation.
