# Shageeth Pratheep · portfolio

My personal site, built from my **Neural Field** design in Figma: black and lime, a Three.js particle
field, a numbered list of selected work with floating previews, my GitHub activity, a git-log style
experience timeline, a research test report and a tap-through demo of the MetaCharge app.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and Three.js. It works on
phones, tablets and desktops.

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
| Shipping activity | My public GitHub contribution calendar, refreshed once a day |
| Experience | Roles as a git log. Open an entry to see what shipped |
| Research | TRACES results as a test report, plus the post-quantum V2I benchmarks |
| About | Education, focus, what I'm working on now, key numbers |
| Contact | Email, GitHub, LinkedIn and my CV |

The MetaCharge page has a working phone demo (sample data) with both the driver and the charger-owner
views, plus the product's parts, stack and roadmap.

## Editing

- **Text:** every word on the site is in `src/content/site.ts`.
- **CV:** `public/Shageeth-Pratheep-CV.pdf` is the public copy (no home address, phone number or
  references). Replace the file to update it.
- **Site address:** `url` in `src/content/site.ts` is used for link previews.

## How it is put together

| Path | What it is |
| --- | --- |
| `src/content/site.ts` | All content |
| `src/app/page.tsx` | Home page with every section |
| `src/app/work/[slug]/page.tsx` | One page per project, prerendered at build time |
| `src/app/{work,shipping,experience,research,about,contact}/page.tsx` | Each section on its own page, linked from the menu |
| `src/app/globals.css` | Colour, type and motion tokens |
| `src/components/NeuralField.tsx` | The Three.js particle field. Pauses off screen and draws once when Reduce Motion is on |
| `src/components/WorkList.tsx` | The project list and its floating preview card |
| `src/components/Simulator.tsx` | The MetaCharge phone demo |
| `src/lib/github.ts` | Reads the public GitHub contribution calendar. If GitHub can't be reached it shows a sample pattern, labelled as one |

Fonts are Inter and JetBrains Mono, bundled through Fontsource, so nothing loads from Google.
Motion respects Reduce Motion on iOS, macOS and Windows.

## Deploy

On vercel.com, choose **Add New → Project**, import this repository and keep the defaults. Vercel
detects Next.js. Pushes to `main` deploy automatically.
