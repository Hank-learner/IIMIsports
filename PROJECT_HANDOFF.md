# IIM Indore Sports — Project Handoff

> **Read this first.** This single document is the full context for the project so a
> new session (human or LLM) can continue without prior history. It covers what the
> site is, how it's built, every key decision, how to run/edit/deploy it, what's still
> placeholder, and the recommended next steps.

---

## 1. What this is

A **sports portal website for IIM Indore** (Indian Institute of Management Indore).

It is a **student/demo project**, *not* an official IIM Indore site. It presents the
institute's sporting community: featured stories, live "match day" fixtures, events,
achievements, a photo gallery, embedded media, campus facilities with a map, and
sports-business case studies. It is installable as a **PWA** and is built to be hosted
free on **GitHub Pages**, with **all content editable from one JSON file** via the
GitHub web UI.

It originated from a WhatsApp brief (see §10) listing desired features.

---

## 2. Tech stack

- **React 19** + **Vite 6** (JavaScript, not TypeScript)
- **Tailwind CSS v4** via the `@tailwindcss/vite` plugin (theme defined with `@theme`
  in `src/index.css` — **no `tailwind.config.js`**)
- **react-router-dom** using **HashRouter**
- **vite-plugin-pwa** (manifest + service worker, installable, offline)
- **Node 24 / npm 11** locally; package manager is npm (there is a
  `package-lock.json`)
- Platform developed on **Windows (PowerShell)**

### Commands

```bash
npm install      # install deps
npm run dev      # dev server at http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # serve the built dist/ locally
npm run lint     # eslint
```

---

## 3. Key decisions (and WHY) — do not undo without reason

1. **`base: './'` in `vite.config.js`**
   - relative asset paths so the build works under a GitHub Pages
     "project subpath" (`https://<user>.github.io/<repo>/`)
     without hardcoding the repo name.
   - If deploying to a custom domain or a `<user>.github.io`
     root repo, change this to `'/'`.

2. **HashRouter (not BrowserRouter)**
   - routes live under `/#/events`, `/#/gallery`, etc.
   - GitHub Pages has no SPA server-rewrite/404 fallback,
     so hash routing keeps deep links and page refreshes
     working with zero server config.
   - Switching to BrowserRouter will break refresh/deep-links
     on Pages unless a 404.html hack is added.

3. **All content in `src/content.json`**
   - every editable dataset is there so non-technical editors
     can change it in the GitHub UI and commit.
   - `src/data.js` imports that JSON and re-exports named values.
   - Navigation (`navLinks`) stays in code in `data.js`
     because each entry maps to a route/component.

4. **`imageOf(item, w, h)` helper (in `data.js`)**
   - returns `item.image` if the editor pasted a real photo URL,
     else a deterministic placeholder from `picsum.photos`
     built from `item.seed`.
   - Every image-bearing component uses this.

5. **Count-agnostic layouts**
   - no component assumes a fixed number of entries.
   - Home stats & medal tally use auto-fit CSS grids.
   - Carousel guards an empty list and hides arrows/dots
     when only one slide exists.
   - Everything else maps over whatever is in the JSON.

6. **PWA**
   - via `vite-plugin-pwa`
   - `registerType: 'autoUpdate'`
   - `injectRegister: 'auto'`
   - `devOptions.enabled: false`
   - Icons are SVG (`public/icon.svg`,
     `public/icon-maskable.svg`)
   - Install prompt lives in
     `src/components/PwaPrompt.jsx`

7. **Responsiveness is mobile-first**
   - required explicitly by the requester.
   - See §7.

---

## 4. Branding / theme

Derived from IIM Indore's real identity (researched from iimidr.ac.in):

- **Founded 1996** (6th IIM)
- campus **Prabandh Shikhar**, Rau-Pithampur Road,
  Indore 453556, MP
- Motto:
  **"Siddhi Moolam Prabandhanam"**
  — "the root of all achievement is management"
- Programmes:
  **IPM, PGP/MBA, EPGP, DPM, FPM**
- IIM Indore logo is a blue four-segment circle
- brand palette includes **Jazzberry magenta**
  `#8E0E6D`

The site uses an original, vibrant multi-color theme
defined as Tailwind tokens in `src/index.css`:

- `brand`
- `magenta`
- `pink`
- `gold`
- `accent`
- `teal`
- `pitch`
- `ink`
- dark mode surface tokens:
  `night`, `surface`, `surface-2`, `hair`

Fonts:
- **Barlow Condensed** (display)
- **Barlow** (body)

Helper classes:
- `.bg-brand-gradient`
- `.text-gradient`
- `.surface`
- `.scrollbar-thin`
- `.snap-x-strip`
- `.embed-16x9`
- `.reveal`
- `.animate-float-slow`
- `.animate-ticker`

Design refresh includes:
- custom dark mode
- `Hero.jsx`
- `ScrollProgress.jsx`
- `Reveal.jsx`
- `Icon.jsx`
- back-to-top button
- SVG icon set replacing emoji UI icons

---

## 5. File / architecture map

Website/

├── index.html  
├── vite.config.js  
├── package.json  
├── .github/workflows/deploy.yml  
├── CONTENT_EDITING.md  
├── PROJECT_HANDOFF.md  
├── public/  
│   ├── icon.svg  
│   ├── icon-maskable.svg  
│   ├── favicon.svg  
│   └── icons.svg  
│
└── src/

```
main.jsx
App.jsx
index.css
content.json
data.js

components/
├── TopBar.jsx
├── Header.jsx
├── Footer.jsx
├── Sidebar.jsx
├── Logo.jsx
├── Carousel.jsx
├── MatchDay.jsx
├── NewsGrid.jsx
├── StandingsTable.jsx
├── EventCard.jsx
├── Crest.jsx
├── PageHeader.jsx
├── SectionTitle.jsx
└── PwaPrompt.jsx

pages/
├── Home.jsx
├── Events.jsx
├── Achievements.jsx
├── Gallery.jsx
├── Media.jsx
├── Facilities.jsx
├── CaseStudies.jsx
└── NotFound.jsx
```

### Routes (HashRouter)

- `/`
- `/events`
- `/achievements`
- `/gallery`
- `/media`
- `/facilities`
- `/case-studies`
- NotFound

Navigation targets defined in `src/data.js`.

---

## 6. Editing content (the whole point)

`src/content.json` is the single source of content.

| JSON key | Renders in |
|-----------|------------|
| institute | site name, motto, address, inventory button, map |
| homeStats | home stat tiles |
| programs | footer programme list |
| slides | featured carousel |
| fixtures | Match Day |
| events | event cards |
| achievements | results table |
| medalTally | medal tiles |
| facilities | facilities page |
| videos | media YouTube embeds |
| reels | Instagram embeds |
| gallery | gallery |
| caseStudies | case study cards |
| standings | section wars table |
| news | home news |

Image fields:
paste a real URL into `"image"` or leave blank
for automatic placeholders.

JSON rules:
- double quotes
- comma separated items
- no trailing commas
- do not remove `{}`, `[]`

---

## 7. Responsiveness (required)

Mobile-first.

- Header:
  full nav appears at xl,
  below that uses hamburger drawer.
- Sidebar:
  hidden below lg.
- Grids:
  responsive breakpoints.
- Tables:
  horizontal scroll.
- Carousel:
  aspect ratio adapts.
- Match Day:
  horizontal scrolling strip.
- Gallery:
  CSS columns.
- Media/Facilities:
  responsive embeds/maps.

When adding UI, keep this pattern.

---

## 8. GitHub Pages hosting + auto-deploy

Already GitHub-Pages-ready.

Production build uses relative paths and HashRouter.

Auto-deploy workflow:

`.github/workflows/deploy.yml`

runs:

```bash
npm ci
npm run build
deploy-pages
```

Every push republishes the site.

One-time setup:

1. Create GitHub repo
2. Push project
3. Settings → Pages
4. Source = GitHub Actions

Alternative:

```bash
npm i -D gh-pages
```

Add:

```json
"deploy": "npm run build && gh-pages -d dist"
```

---

## 9. Git state

- Local git repo
- branch: `master`
- no remote yet

Commits:

1. Initial scaffold
2. Move all content to editable content.json + auto-deploy workflow

Author auto-detected as:

John Britto <jerry.john.britto@accenture.com>

---

## 10. Original brief (WhatsApp) → status

✅ Carousel  
✅ Match Day below featured  
✅ Events page  
✅ Section Wars  
✅ Achievements page  
✅ Gallery (masonry + lightbox)  
✅ Google Maps embed  
🟡 YouTube embeds need real IDs  
🟡 Instagram reels need real public URLs  
✅ PWA support  
✅ MBA sports-business case studies  
🟡 Inventory form placeholder

⬜ Contributor workflow not built

Reference sites:

- sportsnitt.github.io
- gymkhana.iitb.ac.in

---

## 11. Placeholders to replace with real data/assets

All in `src/content.json` unless noted.

- `institute.inventoryFormUrl`
- `videos[].id`
- `reels[]`
- `slides`
- `events`
- `news`
- `gallery`
- `facilities`
- `caseStudies`
- image fields
- fixtures
- standings
- achievements
- medalTally
- homeStats

Social links in `Footer.jsx`.

PWA icons in `public/`.

---

## 12. Suggested next steps

1. Push to GitHub and enable Pages.
2. Replace placeholders.
3. Configure custom domain if needed.
4. Add `.claude/` to `.gitignore` if desired.
5. Add real photos and contributor workflow.

---

## 13. Gotchas

- Tailwind v4 has no config file.
- HMR may occasionally require restarting dev server.
- Service worker caching may delay visible updates.
- Windows line-ending warnings are harmless.
- Don't render navLink objects directly;
  use `.label` and `.to`.