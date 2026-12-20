# Shageeth Pratheep · portfolio

My personal site, built from my **Neural Field** design in Figma: black and lime, a Three.js particle
field, a numbered list of selected work with floating previews, my GitHub activity, a git-log style
experience timeline, a research test report and a tap-through demo of the MetaCharge app. Project
pages show real screenshots of the live sites and apps, with parallax and scroll animations.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Three.js, GSAP
(ScrollTrigger) and Lenis. It works on phones, tablets and desktops.

**Live:** https://shageeths-portfolio.vercel.app

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## What's on the site

| Section | What it shows |
| --- | --- |
| Hero | Name, intro, what I'm building now, over a particle field that reacts to the pointer |
| Selected work | Seven projects. Each opens its own page at `/work/<slug>` |
| Shipping activity | My GitHub contribution calendar, refreshed once a day. Private work is counted when "Include private contributions" is on in my GitHub profile settings |
| Experience | Roles as a git log. Open an entry to see what shipped |
| Research | TRACES results as a test report, plus the post-quantum V2I benchmarks |
| About | Education, focus, what I'm working on now, key numbers and short answers to common questions |
| Contact | Email, GitHub, LinkedIn and my CV |

The MetaCharge page has a working phone demo (sample data) with both the driver and the charger-owner
views, plus the product's parts, stack and roadmap.

## Editing

- **Text:** every word on the site is in `src/content/site.ts`.
- **CV:** `public/Shageeth-Pratheep-CV.pdf` is the public copy (no phone number). Replace the file
  to update it.
- **Screenshots:** WebP files in `src/assets/work/<project>/`, listed with their alt text in
  `src/content/media.ts`. Next.js sizes them and adds blur placeholders at build time.
- **Logos:** `src/content/brand.ts`. The MetaSyntax M mark is in `src/assets/brand/`, the full logo
  (transparent PNG) in `public/brand/`.
- **Site address:** `url` in `src/content/site.ts` is used for link previews, the sitemap and
  structured data. Change `updated` there when the content changes.

## Search engines and AI answers

- Every page has its own title, description, canonical URL and link-preview image. The home page
  and each project have generated cards (`opengraph-image.tsx`).
- Structured data (JSON-LD) describes me as a Person, MetaSyntax as an Organization with its
  logo, the home page as a ProfilePage with an FAQ, and each project with breadcrumbs.
- `/robots.txt` allows search engines and AI crawlers, `/sitemap.xml` lists every page with its
  images, and `/llms.txt` and `/llms-full.txt` give a plain-text summary for AI assistants.
- The favicon, Apple touch icon and app icons are cut from my photo.
- After a deploy, submit `https://shageeths-portfolio.vercel.app/sitemap.xml` in Google Search
  Console and Bing Webmaster Tools.

## How it is put together

| Path | What it is |
| --- | --- |
| `src/content/site.ts` | All content |
| `src/content/media.ts`, `src/content/brand.ts` | Screenshots and logos |
| `src/app/page.tsx` | Home page with every section |
| `src/app/work/[slug]/page.tsx` | One page per project, prerendered at build time |
| `src/app/{work,shipping,experience,research,about,contact}/page.tsx` | Each section on its own page, linked from the menu |
| `src/app/globals.css` | Colour, type and motion tokens |
| `src/components/NeuralField.tsx` | The Three.js particle field. Pauses off screen and draws once when Reduce Motion is on |
| `src/components/WorkList.tsx` | The project list and its floating preview card |
| `src/components/Simulator.tsx` | The MetaCharge phone demo |
| `src/components/Showcase.tsx` | The screenshots on each project page, in browser, phone and tablet frames |
| `src/components/motion/` | Smooth scrolling (Lenis), parallax, letter and word animations, count-ups and the marquee |
| `src/lib/seo.ts` | Page metadata and structured data |
| `src/lib/llms.ts`, `src/app/llms.txt/` | The plain-text summaries for AI assistants |
| `src/app/robots.ts`, `sitemap.ts`, `manifest.ts` | Crawler rules, sitemap and web app manifest |
| `src/lib/og.ts`, `src/app/**/opengraph-image.tsx` | The link-preview cards |
| `src/lib/fit.ts` | Sizes the big project titles so they never break mid-word on phones |
| `src/lib/github.ts` | Reads the public GitHub contribution calendar. If GitHub can't be reached it shows a sample pattern, labelled as one |

Fonts are Inter and JetBrains Mono, bundled through Fontsource, so nothing loads from Google.
With Reduce Motion on (iOS, macOS, Windows), smooth scrolling, parallax and the animations are
turned off and everything is shown at once.

## Deploy

On vercel.com, choose **Add New → Project**, import this repository and keep the defaults. Vercel
detects Next.js. Pushes to `main` deploy automatically.
