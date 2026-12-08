# Project Context & Handoff: Scholastic Expeditions Website (`SEWebsitev6`)

## 1. Business & Brand Identity
- **Company:** Scholastic Expeditions (5610 Scotts Valley Drive, Suite 313, Scotts Valley, CA 95066 | (831) 440-1041 | info@scholasticexpeditions.org)
- **Core Taglines:**
  - "Curiosity is Our Compass"
  - "Curated Connection to our World and its People"
  - "Beyond the classroom."
- **Business Model & Architecture:**
  - Purely static front-end marketing & program showcase site hosted on **GitHub Pages** for free.
  - Individual trip cards and "See Itinerary" buttons link out externally to **Travefy** web itineraries (`scholasticexpeditions.org/discover/trip/...`).
  - Future/optional backend considerations: WeTravel, YouLi, or a custom stack (Supabase/Airtable + Stripe + Make.com) for parent/student sign-ups, group leader dashboards, installment payment tracking, and automated overdue payment reminders.

## 2. Site Structure & Program Offerings
- **Landing Page (`#home`):**
  - Hero section ("Beyond the classroom." / "Scholastic Expeditions") with clear routing to **Youth Programs** and **Adult Programs**.
  - Mission section, Program Themes (Community, Innovation, Environment), Conservation spotlight, Field Destinations (Cuba, Santa Barbara Channel Islands), Featured Alumni ("Meet Rachel" — Costa Rica expedition), and Core Pillars (Safety, Network, Professionalism, Unique).
- **About Page (`#about-page`):**
  - Editorial brand story ("Curiosity Is Our Compass"), interdisciplinary connections, lifelong learning mission, beliefs, local knowledge partners, tribe habits, and future explorations.
- **Youth Trips Page (`#youth-trips`):**
  - Costa Rica Endangered Species Expedition
  - Costa Rica Caribbean Adventure
  - The Epic Expedition: Costa Rica
  - Channel Islands: Santa Rosa & Catalina (Marine Science Exploration)
  - Future/additional offerings noted: High School Expedition to Portugal and Morocco; middle school STEM & milestone graduation trips (e.g., 15-day Costa Rica & Panama rafting/surfing).
- **Adult Trips Page (`#adult-trips`):**
  - Costa Rica: Top of the World (Cerro Chirripó 10-day summit & Southern Pacific coast)
  - Portugal & Morocco
  - Costa Rica: Tamarindo (9 days / 8 nights, Arenal to Tamarindo)
  - Borderlands: Germany & Alsace (12 days through Bavaria & Alsace)
- **Contact Page (`#contact-page`):**
  - Direct contact info + static inquiry form (`mailto:` draft).

## 3. Tech Stack & Deployment Configuration
- **Framework:** React + Vite + TypeScript + Tailwind CSS (`@tailwindcss/vite`), managed with `pnpm`.
- **GitHub Repository & Live URL:**
  - Repo: `bunkhousfattt/SEWebsitev6` (must remain **Public** for free GitHub Pages).
  - Live Subpath URL: `https://bunkhousfattt.github.io/SEWebsitev6/` (custom domain planned later, which will switch `base` back to `'/'`).
- **`vite.config.ts` Requirement:**
  - Must set `base` so production assets resolve under the repository subpath:
    `base: process.env.FIGMA_PUBLIC_URL ? `${process.env.FIGMA_PUBLIC_URL}/` : '/SEWebsitev6/',`
- **GitHub Actions Workflow (`.github/workflows/deploy-pages.yml`):**
  - Automated CI/CD workflow using `pnpm install --frozen-lockfile`, `actions/configure-pages@v4` (passing `steps.pages.outputs.base_path` into `FIGMA_PUBLIC_URL`), `pnpm build`, `actions/upload-pages-artifact@v3` (`./dist`), and `actions/deploy-pages@v4`.
  - GitHub Pages Source in Repo Settings must be set to **GitHub Actions**.

## 4. Strict Image, Asset & Git Rules (DO NOT BREAK THESE)
1. **Use Vite's `BASE_URL` for all public assets:**
   - Never use hardcoded leading slashes like `"/assets/..."` (which break on GitHub Pages by resolving against the root domain instead of `/SEWebsitev6/assets/...`).
   - Always define: `const assets = `${import.meta.env.BASE_URL}assets`` (or helper `const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}``).
2. **Copyright-Free Real Photography & Aerial Drone Footage Only (No AI Images, No CC BY-SA Restrictions):**
   - Keep only Scholastic Expeditions' own brand/alumni media (`public/assets/89cbf.png`, `public/assets/real/rachel-alumni-interview.avif`, `public/assets/about/cuba-field-trip.jpg`), UI `.svg` icons (`public/assets/*.svg`), Unsplash/royalty-free real photos (`public/assets/real/`, `public/assets/about/`), and strictly **CC0 1.0 Universal (Public Domain / zero copyright)** Wikimedia Commons photos & aerial drone loops:
     - `public/assets/real/alsace-colmar.jpg` — `Colorful façades, Rue de la Poissonnerie, Colmar, 2026.jpg` (CC0 1.0)
     - `public/assets/real/sf-bay-innovation.jpg` — `Golden Gate Bridge, San Francisco Bay.jpg` (CC0 1.0)
     - `public/assets/videos/hero-home-coast.mp4` — `Aerial Shot Of Sea With Speedboat.webm` (CC0 1.0)
     - `public/assets/videos/hero-about-azores.mp4` — `Pakri 2023 aprill.webm` (CC0 1.0)
     - `public/assets/videos/hero-youth-forest.mp4` — `Hills range around Rohtasgarh Fort.webm` (CC0 1.0)
     - `public/assets/videos/hero-adult-alps.mp4` — `Fresh Powder coats the forests of Gallagher's Canyon, British Columbia.webm` (CC0 1.0)
     - `public/assets/videos/hero-contact-catalina.mp4` — `Garip large island looking out across the sea.webm` (CC0 1.0)
   - Reference real photos and videos with their exact subfolder and case-sensitive lowercase filename.
   - Never reference deleted Figma/AI placeholder images (`01b3e.png`, `3cb59.png`, `91627.png`, `91642.png`, `c7326.png`, `de9f4.png`, `ea05d.png`, `hero-turtle-unsplash.jpg`, `outdoor-learning-unsplash.jpg`).
3. **No Git LFS (`.gitattributes`):**
   - Do not add Git LFS `filter=lfs` rules in `.gitattributes`; GitHub Pages requires standard binary image commits rather than LFS pointer files.
4. **Design Language:**
   - Keep corners crisp and architectural (`4px` border radius — not overly rounded).

## 5. Instructions for Future Sessions
Keep all existing `vite.config.ts` base path settings, `.github/workflows/deploy-pages.yml`, `import.meta.env.BASE_URL` asset paths, and `public/assets/real/` + `public/assets/about/` real-photo references intact whenever modifying or refactoring components.
