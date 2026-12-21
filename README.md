# Shageeth Pratheep · portfolio

My personal site, built from my **Neural Field** design in Figma: black with MetaSyntax blue
(`#0ECBF7`), a Three.js particle field, a numbered list of selected work with a pinned preview, my
GitHub activity and public repositories, a git-log style experience timeline, my stack, a research
test report, my engineering decisions and a tap-through demo of the MetaCharge app. Project pages
show real screenshots of the live sites and apps, and the bigger projects have a case study with an
architecture diagram.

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
| Selected work | Seven projects. The preview card stays pinned while the list scrolls, and shows the project in line with it. Each opens its own page at `/work/<slug>` |
| Shipping activity | My GitHub contribution calendar, refreshed once a day, and my public repositories with language, stars and last update. Private work is counted when "Include private contributions" is on in my GitHub profile settings |
| Experience | Roles as a git log. Open an entry to see what shipped |
| Stack | What I work with, by area, with the projects that use it |
| Research | TRACES results as a test report, plus the post-quantum V2I benchmarks |
| Engineering decisions | TruckETA's 22 architecture decision records, one line each, linked to the full records on GitHub |
| About | Education, focus, what I'm working on now, key numbers and short answers to common questions |
| Contact | Email, GitHub, LinkedIn and my CV |

On the SplashPlay Villa, MEDUSA and metasyntax.io pages, the browser and phone frames scroll into
view, stay pinned, and the pages inside them scroll from top to bottom.

TruckETA and MetaCharge have a case study: the problem, constraints, approach, trade-offs and result,
then an architecture diagram with numbered steps and a key. Each diagram has two drawings, a wide one
for desktops and a tall one for phones and tablets, so the text never gets too small to read.

The MetaCharge page has a working phone demo (sample data) with both the driver and the charger-owner
views, plus the product's parts, stack and roadmap.

## Editing

- **Text:** every word on the site is in `src/content/site.ts`, including the stack, the decision
  records, the case studies and which repositories are shown (`openSource`).
- **Diagrams:** `src/content/diagrams.ts`. Boxes and routes are placed by hand in SVG units, once
  for the wide drawing and once for the tall one (`tall`).
- **Colour:** `--accent` in `src/app/globals.css`.
- **CV:** `public/Shageeth-Pratheep-CV.pdf` is the public copy (no phone number). Replace the file
  to update it.
- **Screenshots:** WebP files in `src/assets/work/<project>/`, listed with their alt text in
  `src/content/media.ts`. Next.js sizes them and adds blur placeholders at build time.
- **Logos:** `src/content/brand.ts`. The MetaSyntax M mark is in `src/assets/brand/`, the full logo
  in `public/brand/`: `metasyntax-logo-white.png` (white wordmark) on the site,
  `metasyntax-logo.png` (original colours) in the structured data.
- **Site address:** `url` in `src/content/site.ts` is used for link previews, the sitemap and
  structured data. Change `updated` there when the content changes.

## Search engines and AI answers

- Every page has its own title, description, canonical URL and link-preview image. The home page
  and each project have generated cards (`opengraph-image.tsx`).
- Structured data (JSON-LD) describes me as a Person, MetaSyntax as an Organization with its
  logo, the home page as a ProfilePage with an FAQ, and each project with breadcrumbs.
- `/robots.txt` allows every crawler and names the main ones (search engines, AI search and
  assistants, link previews) so it is plain they are welcome. `/sitemap.xml` lists every page with its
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
| `src/app/{work,shipping,experience,stack,research,decisions,about,contact}/page.tsx` | Each section on its own page, linked from the menu |
| `src/app/globals.css` | Colour, type and motion tokens |
| `src/components/NeuralField.tsx` | The Three.js particle field. Pauses off screen and draws once when Reduce Motion is on |
| `src/components/WorkList.tsx` | The project list and its pinned preview card |
| `src/components/Simulator.tsx` | The MetaCharge phone demo |
| `src/components/Showcase.tsx` | The screenshots on each project page, in browser, phone and tablet frames |
| `src/components/Stack.tsx`, `Decisions.tsx` | The stack and engineering decisions sections |
| `src/components/CaseStudy.tsx`, `Diagram.tsx` | A project's case study and its architecture diagram |
| `src/components/motion/` | Smooth scrolling (Lenis), parallax, pinned frames (`PinScroll`), letter and word animations, count-ups and the marquee |
| `src/lib/seo.ts` | Page metadata and structured data |
| `src/lib/llms.ts`, `src/app/llms.txt/` | The plain-text summaries for AI assistants |
| `src/app/robots.ts`, `sitemap.ts`, `manifest.ts` | Crawler rules, sitemap and web app manifest |
| `src/lib/og.ts`, `src/app/**/opengraph-image.tsx` | The link-preview cards |
| `src/lib/fit.ts` | Sizes the big project titles so they never break mid-word on phones |
| `src/lib/github.ts` | Reads the GitHub contribution calendar and the public repositories. If GitHub can't be reached it shows a sample pattern, labelled as one, and the repository list without the numbers |

Fonts are Inter and JetBrains Mono, bundled through Fontsource, so nothing loads from Google.
With Reduce Motion on (iOS, macOS, Windows), smooth scrolling, parallax, pinning and the animations
are turned off and everything is shown at once; the screenshot frames scroll by hand instead.

## Deploy

On vercel.com, choose **Add New → Project**, import this repository and keep the defaults. Vercel
detects Next.js. Pushes to `main` deploy automatically.
