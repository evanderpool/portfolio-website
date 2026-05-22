# Erick Vanderpool — Portfolio Website

**Owner:** Erick Vanderpool — AI Engineer | Data Analyst  
**Contact:** erick.vanderpool2@outlook.com  
**GitHub:** github.com/evanderpool  
**Repo:** github.com/evanderpool/portfolio-website  
**Live:** portfolio-website-eight-green.vercel.app  
**Location:** Riverview, FL  

---

## Project Overview

A dark-themed, interactive portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion. The site showcases Erick's expertise in AI engineering, data engineering/analytics, and content creation. Every section is animated with scroll-driven reveals, parallax effects, a WebGL shader, Three.js particle constellations, GSAP ScrollTrigger cinema, and a custom spotlight cursor.

**Dev server:** `npm run dev` → http://localhost:5173 (increments if port in use)  
**Build:** `npm run build`  
**Deploy:** `vercel --prod` (auto-deploys on `git push` via Vercel GitHub integration)  
**Stack:** Vite · React 19 · TypeScript · Tailwind CSS v3 · Framer Motion v12 · GSAP v3 · Three.js · Lucide React · React Router DOM v7

---

## Design System

### Colors
| Token | Value | Usage |
|---|---|---|
| Page background | `#0C0C0C` | html, body, #root, all dark sections |
| Light text | `#D7E2EA` | All body text on dark backgrounds |
| White section | `#FFFFFF` | ServicesSection (Skills) background |
| Gradient text | `linear-gradient(180deg, #646973 0%, #BBCCD7 100%)` | `.hero-heading` CSS class |
| Contact button | `linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)` | ContactButton component |
| Spotlight default | `#7621B0` purple | SpotlightCursor default + hero/about/blog |
| Spotlight hover | `#FFDC00` yellow | SpotlightCursor over any `a`, `button`, `[role=button]` |
| Spotlight contact | `#BE4C00` ember | SpotlightCursor over ContactSection |
| Spotlight skills | `#0C0C0C` dark | SpotlightCursor over white Skills section |

### Typography
- **Font:** Kanit (Google Fonts, weights 300–900) — loaded in `index.html`
- **Hero heading:** `text-[16vw] sm:text-[17vw] md:text-[18.5vw] lg:text-[20vw]`
- **Section headings:** `clamp(3rem, 12vw, 160px)` on dark sections; `clamp(3rem, 8vw, 120px)` on Skills (white)
- **Project page h1:** `clamp(2.6rem, 9vw, 110px)`
- **Fluid sizing:** All type uses `clamp()` or vw — never hard px at any breakpoint

### Breakpoints (Tailwind defaults)
`sm: 640px` · `md: 768px` · `lg: 1024px` — mobile-first throughout

### Key CSS class
```css
.hero-heading {
  background: linear-gradient(180deg, #646973 0%, #BBCCD7 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
```
Defined in `src/index.css`. Used on dark-background headings and hero h1.  
**Do NOT use on white backgrounds** — gradient is invisible. Use `text-[#0C0C0C]` instead (Skills section heading).

Also in `index.css`:
```css
@media (pointer: fine) {
  * { cursor: none !important; }
}
```
Hides the default cursor on pointer devices — SpotlightCursor takes over.

---

## File Structure

```
src/
├── index.css                  # Global reset, Kanit font, .hero-heading gradient, cursor:none
├── App.tsx                    # BrowserRouter + ScrollToTop + SpotlightCursor + AnimatePresence + Routes
│
├── pages/
│   ├── HomePage.tsx           # All portfolio sections assembled; ServicesSection + ContactSection lazy-loaded
│   └── ProjectPage.tsx        # Dynamic /projects/:slug detail page
│
├── sections/
│   ├── HeroSection.tsx        # Full-viewport hero: nav (z-30), heading, portrait (Magnet), tagline
│   ├── MarqueeSection.tsx     # Scroll-driven dual-row GIF marquee (direct DOM, no useState)
│   ├── AboutSection.tsx       # Animated character-by-character text + corner decorations
│   ├── ServicesSection.tsx    # WHITE bg, Three.js constellation particles + GSAP ScrollTrigger cinema
│   ├── ProjectsSection.tsx    # Sticky stacking scale-down project cards
│   ├── BlogSection.tsx        # Floating product cards with 3D tilt + spotlight
│   └── ContactSection.tsx     # WebGL shader background + social links (lazy-loaded)
│
├── components/
│   ├── FadeIn.tsx             # whileInView fade/slide wrapper (Framer Motion)
│   ├── Magnet.tsx             # Mouse-following magnetic hover (hero portrait)
│   ├── AnimatedText.tsx       # Char-by-char scroll-reveal opacity animation
│   ├── FloatingCard.tsx       # 3D tilt + float bob + cursor spotlight (blog cards)
│   ├── FloatingOrbs.tsx       # Background colored blur orbs (project pages)
│   ├── FloatingTechBadge.tsx  # Individual bobbing tech stack pill badges
│   ├── ShaderBackground.tsx   # WebGL fragment shader (contact section, paused off-screen, 0.5x res)
│   ├── ContactButton.tsx      # Gradient pill button with outline glow
│   ├── LiveProjectButton.tsx  # Ghost/outline pill button
│   ├── SpotlightCursor.tsx    # Custom cursor — purple radial spotlight, yellow on hover, section-aware
│   └── ScrollToTop.tsx        # Scrolls window to 0,0 on every route change
│
└── data/
    └── projects.ts            # All project data: slugs, copy, features, tech, images
```

---

## Routing

| Route | Component | Notes |
|---|---|---|
| `/` | `HomePage` | Full portfolio, all sections |
| `/projects/artificial-management` | `ProjectPage` | Project 01 detail |
| `/projects/rag-knowledge-base` | `ProjectPage` | Project 02 detail |
| `/projects/ai-research-workflow` | `ProjectPage` | Project 03 detail |

Routing uses `react-router-dom` v7 with `BrowserRouter`. Page transitions handled by Framer Motion `AnimatePresence`. `ScrollToTop` resets scroll position on every route change.

---

## Section Order (HomePage)

1. **HeroSection** — Full viewport, portrait magnet, nav links, gradient heading
2. **MarqueeSection** — 21 GIFs in 2 scroll-driven rows (row1 right, row2 left)
3. **AboutSection** — Character-by-character text reveal, 4 corner 3D props
4. **ServicesSection** — WHITE bg, rounded top, "Skills" heading, Three.js constellation + GSAP ScrollTrigger pin
5. **ProjectsSection** — Dark bg, rounded top, 3 sticky stacking cards
6. **BlogSection** — Dark bg, 3 floating product cards with 3D tilt
7. **ContactSection** — Dark bg, WebGL shader, contact button, social links

ServicesSection and ContactSection are **lazy-loaded** via `React.lazy` + `Suspense`.

---

## Navigation Links (HeroSection)

```
About · Skills · Projects · Blog · Contact
```
`About` → `#about` · `Skills` → `#skills` · `Projects` → `#projects` · `Blog` → `#blog` · `Contact` → `#contact`

Nav wrapper has `relative z-30` to stay above the portrait (`z-10`) and bottom bar (`z-20`).

---

## Key Components — How They Work

### SpotlightCursor
- Fixed `div` overlay, `pointer-events: none`, `z-index: 9999`
- rAF loop with lerp (0.09) for smooth position lag
- `document.elementFromPoint` on `mousemove` to detect section + interactive elements
- **Yellow** `(255,220,0)` on `a`, `button`, `[role=button]` — checked first, overrides section color
- Section colors: purple (default/hero/about/blog/projects), dark (Skills white bg), ember (Contact)
- Color lerps smoothly between sections (0.04 rate)
- Convergence check: skips DOM write when position + color delta < threshold (CPU idle when mouse still)
- Only activates on `(pointer: fine)` devices — touch unaffected

### ServicesSection (Skills)
- **White background** (`bg-white`), rounded top, section id `skills`
- Three.js `OrthographicCamera` particle constellation: 50 particles, connect distance 100px
- Particles stored in screen-space coords (Y=0 top), flipped to THREE Y when writing buffer
- Each particle has a `skillIndex` (0–4); active skill's particles pull toward that row's number + tint to skill accent color
- `IntersectionObserver` pauses the rAF loop when section is off-screen
- GSAP `ScrollTrigger` pins the section for `5 × window.innerHeight` of scroll
- Each skill row animates in: number from left, name from right, desc fade up, line draws left→right
- `scrub: 1`, `invalidateOnRefresh: true`
- Skill accent colors: AI Engineering `#7621B0`, Data Engineering `#00B6A8`, Data Analytics `#4A90E2`, Content Creation `#D4850A`, Web Development `#BE4C00`

### ShaderBackground (Contact)
WebGL fragment shader — paused off-screen via `IntersectionObserver`, renders at **0.5× resolution** (4× cheaper).
- 5-octave fbm with rotated domain + domain warping
- Three drifting glow centres: purple, magenta, ember
- Vignette pass darkens edges

### MarqueeSection
- 21 GIFs tripled for seamless looping
- Scroll handler uses **direct DOM writes** (`row.style.transform`) — no `useState`, no React re-renders
- `sectionTop` cached from `offsetTop`, refreshed on resize only (no `getBoundingClientRect` per scroll)

### FadeIn
Wraps any element. Uses `whileInView` + `viewport={{ once: true }}`. Accepts `delay`, `duration`, `x`, `y`. The `as` prop lets it render as any HTML tag via `motion.create()`.
> **Gotcha:** Never put Tailwind translate classes (`-translate-x-1/2`) on the same element as a `FadeIn`. Framer Motion overwrites the CSS `transform`. Use a plain wrapper div for positioning, FadeIn inside it.

### Magnet
Mouse-following magnetic effect on the hero portrait. Tracks cursor via `window.addEventListener('mousemove')`. Activates within `padding` (150px) of element edge. Applies `translate3d` divided by `strength` (3).

### AnimatedText
Each character gets its own `useTransform(scrollYProgress, [start, end], [0.2, 1])` opacity value. Two `<span>` per character — invisible placeholder (keeps layout) + absolutely-positioned animated one.

### FloatingCard (Blog)
- Outer `motion.div` → continuous `y: [0, -11, 0]` float
- Inner `motion.div` → 3D tilt via `useMotionValue` + `useSpring`
- Radial gradient spotlight chases cursor via `onMouseMove`

---

## Bundle Architecture

| Chunk | Size (gzip) | Loads |
|---|---|---|
| `index.js` | 27 KB | Always (critical path) |
| `react-dom` | 57 KB | Always |
| `framer-motion` | 47 KB | Always |
| `gsap` | 44 KB | Lazy (with ServicesSection) |
| `three` | 128 KB | Lazy (with ServicesSection) |
| `ServicesSection` | 3 KB | Lazy |
| `ContactSection` | 4 KB | Lazy |

---

## Project Data (`src/data/projects.ts`)

Each `ProjectData` object has:
- `slug` — URL segment, matches `/projects/:slug`
- `num` — display number (`'01'`, `'02'`, `'03'`)
- `name`, `category`, `tagline`, `description`
- `githubUrl`, `liveUrl?`
- `features[]` — `{ num, title, desc }` — renders as numbered list
- `tech[]` — renders as floating bobbing badge pills
- `images[]` — 3 images
- `accentColor` — hex colour passed to `FloatingOrbs`

### Projects
| # | Name | Slug | Accent |
|---|---|---|---|
| 01 | Artificial Management | `artificial-management` | `#7621B0` purple |
| 02 | RAG Knowledge Base | `rag-knowledge-base` | `#00B6A8` teal |
| 03 | AI Research Workflow | `ai-research-workflow` | `#BE4C00` ember |

---

## Owner's Background (for copy reference)

**Current role:** Database Analyst @ Envera Systems (Jan 2024–present)  
**Previous:** Web & Cloud Instructor @ Hillsborough Public Schools (2018–2022), Freelance Web Designer  
**Education:** B.S. Finance — University of South Florida, Dec 2015

**Core expertise areas:**
- AI Engineering: multi-agent systems, RAG pipelines, LLM APIs (Anthropic Claude, Groq)
- Data Engineering: ETL pipelines, database admin, SQL Server, data migrations
- Data Analytics: SQL analysis, Power BI, Tableau, data cleaning
- Content Creation: technical curriculum, Adobe Creative Suite, digital assets
- Web Development: React, Next.js, TypeScript, FastAPI

**Flagship projects (from resume):**
- **Artificial Management** — 10-agent AI OS, 8 skills, 6 MCPs, cron briefing (github.com/evanderpool/artificial-management)
- **RAG Knowledge Base** — Live on HuggingFace Spaces (huggingface.co/spaces/evanderpool/rag-knowledge-base)
- **AI Research Workflow** — LangGraph parallel agents (github.com/evanderpool/langchain-research-agent)

---

## Git Restore Points

| Commit | Description |
|---|---|
| `2b7583d` | Original portfolio — Hero, Marquee, About, Services, Projects |
| `33a25c7` | + Blog section, portrait centering fix, Blog nav link |
| `dfe7271` | + Text rewrite — AI/data/content copy across all sections |
| `4484549` | + Contact section with WebGL shader + social links |
| `37b1e58` | + Project subpages + refined copy from resume |
| `3f3d543` | + Nav z-fix, Price→Skills rename |
| `8ec7461` | + Skills Three.js/GSAP cinema + perf fixes |
| `a8766b2` | + Spotlight cursor + scroll-to-top + bundle splitting ← **current** |

**To roll back:** `git reset --hard <commit>`

---

## Things to Know / Watch Out For

1. **Framer Motion + Tailwind transform conflict** — If an element needs both a CSS translate (e.g. `-translate-x-1/2`) and a Framer Motion animation, always use a plain wrapper `div` for the CSS positioning and put `FadeIn`/`motion.div` inside it. Framer Motion overwrites the `transform` property.

2. **Framer Motion v12 `ease` typing** — Cubic bezier arrays must be cast: `[0.25, 0.1, 0.25, 1] as [number, number, number, number]`. Plain `number[]` fails the TS build.

3. **Framer Motion `motion.create()`** — Used in `FadeIn.tsx` for dynamic tag rendering. This is the v12 API; older versions use `motion()`.

4. **WebGL context** — `ShaderBackground` gracefully falls back to the dark `#0C0C0C` background if WebGL is unavailable. No crash. Renders at 0.5× pixel ratio for performance.

5. **Marquee images** — The 21 GIFs in `MarqueeSection` are tripled in-memory for seamless looping. Scroll offset is applied via direct `style.transform` on refs — no React state involved.

6. **GSAP ScrollTrigger + overflow:hidden** — The Skills section uses `overflow: clip` (not `hidden`) to avoid creating a scroll container that would block GSAP's pin spacer.

7. **Three.js Y-axis** — `OrthographicCamera(0, W, H, 0, -1, 1)` means Y=0 is bottom, Y=H is top. Particle positions are stored in screen-space (Y=0 top) and flipped with `H - p.y` when writing to the buffer.

8. **Project page `404`** — If `/projects/:slug` doesn't match any entry in `projects.ts`, the page renders a "Project not found" message. Always add new projects to `projects.ts` AND `ProjectsSection.tsx`'s `PROJECTS` array.

9. **Social links** — GitHub and LinkedIn in `ContactSection.tsx` are wired to real URLs. Instagram, TikTok, and Facebook use placeholder `#` — update when handles are ready.

10. **npm install** — Always use `--legacy-peer-deps` flag locally (lucide-react peer dep conflict with React 19). This is set permanently in `.npmrc` so Vercel builds work automatically.

11. **cursor: none** — Applied globally via `@media (pointer: fine)` in `index.css`. SpotlightCursor replaces it. Do not add `cursor:` classes to individual elements.

---

## Adding a New Project

1. Add a `ProjectData` entry to `src/data/projects.ts` with a new `slug`
2. Add the matching entry to the `PROJECTS` array in `src/sections/ProjectsSection.tsx`
3. The route `/projects/:slug` is dynamic — no routing change needed

## Adding a New Section

1. Create `src/sections/NewSection.tsx`
2. Import and add to `src/pages/HomePage.tsx` (use `React.lazy` + `Suspense` if it imports Three.js or large libs)
3. Add a nav anchor to `NAV_LINKS` in `src/sections/HeroSection.tsx` if needed
4. Add `id="your-anchor"` to the section element

---

*Last updated: 2026-05-22 — commit a8766b2*
