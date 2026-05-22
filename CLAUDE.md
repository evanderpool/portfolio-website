# Erick Vanderpool — Portfolio Website

**Owner:** Erick Vanderpool — AI Engineer | Data Analyst  
**Contact:** erick.vanderpool2@outlook.com  
**GitHub:** github.com/evanderpool  
**Location:** Riverview, FL  

---

## Project Overview

A dark-themed, interactive portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion. The site showcases Erick's expertise in AI engineering, data engineering/analytics, and content creation. Every section is animated with scroll-driven reveals, parallax effects, a WebGL shader, and Framer Motion interactions.

**Dev server:** `npm run dev` → http://localhost:5173  
**Build:** `npm run build`  
**Stack:** Vite · React 18 · TypeScript · Tailwind CSS v3 · Framer Motion v12 · Lucide React · React Router DOM

---

## Design System

### Colors
| Token | Value | Usage |
|---|---|---|
| Page background | `#0C0C0C` | html, body, #root, all dark sections |
| Light text | `#D7E2EA` | All body text on dark backgrounds |
| White sections | `#FFFFFF` | ServicesSection, Features card on project pages |
| Gradient text | `linear-gradient(180deg, #646973 0%, #BBCCD7 100%)` | `.hero-heading` CSS class |
| Contact button | `linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)` | ContactButton component |

### Typography
- **Font:** Kanit (Google Fonts, weights 300–900) — loaded in `index.html`
- **Heading sizes:** `clamp(3rem, 12vw, 160px)` for section headings; `clamp(2.6rem, 9vw, 110px)` for project page h1
- **Fluid sizing:** All type uses `clamp()` — never hard px at any breakpoint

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
Defined in `src/index.css`. Used on every section heading and the hero h1.

---

## File Structure

```
src/
├── index.css                  # Global reset, Kanit font, .hero-heading gradient
├── App.tsx                    # BrowserRouter + AnimatePresence + Routes
│
├── pages/
│   ├── HomePage.tsx           # All portfolio sections assembled
│   └── ProjectPage.tsx        # Dynamic /projects/:slug detail page
│
├── sections/
│   ├── HeroSection.tsx        # Full-viewport hero: nav, heading, portrait, tagline
│   ├── MarqueeSection.tsx     # Scroll-driven dual-row GIF marquee
│   ├── AboutSection.tsx       # Animated character-by-character text + corner decorations
│   ├── ServicesSection.tsx    # White rounded-top numbered services list
│   ├── ProjectsSection.tsx    # Sticky stacking scale-down project cards
│   ├── BlogSection.tsx        # Floating product cards with 3D tilt + spotlight
│   └── ContactSection.tsx     # WebGL shader background + social links
│
├── components/
│   ├── FadeIn.tsx             # whileInView fade/slide wrapper (Framer Motion)
│   ├── Magnet.tsx             # Mouse-following magnetic hover (hero portrait)
│   ├── AnimatedText.tsx       # Char-by-char scroll-reveal opacity animation
│   ├── FloatingCard.tsx       # 3D tilt + float bob + cursor spotlight (blog cards)
│   ├── FloatingOrbs.tsx       # Background colored blur orbs (project pages, contact)
│   ├── FloatingTechBadge.tsx  # Individual bobbing tech stack pill badges
│   ├── ShaderBackground.tsx   # WebGL fragment shader (contact section background)
│   ├── ContactButton.tsx      # Gradient pill button with outline glow
│   └── LiveProjectButton.tsx  # Ghost/outline pill button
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

Routing uses `react-router-dom` with `BrowserRouter`. Page transitions are handled by Framer Motion `AnimatePresence` wrapping `Routes` in `App.tsx`.

---

## Section Order (HomePage)

1. **HeroSection** — Full viewport, portrait magnet, nav links, gradient heading
2. **MarqueeSection** — 21 GIFs in 2 scroll-driven rows (row1 right, row2 left)
3. **AboutSection** — Character-by-character text reveal, 4 corner 3D props
4. **ServicesSection** — White bg, rounded top, 5 numbered services
5. **ProjectsSection** — Dark bg, rounded top, 3 sticky stacking cards
6. **BlogSection** — Dark bg, 3 floating product cards with 3D tilt
7. **ContactSection** — Dark bg, WebGL shader, contact button, social links

---

## Navigation Links (HeroSection)

```
About · Price · Projects · Blog · Contact
```
`About` → `#about` · `Price` → `#price` · `Projects` → `#projects` · `Blog` → `#blog` · `Contact` → `#contact`

---

## Key Components — How They Work

### FadeIn
Wraps any element. Uses `whileInView` + `viewport={{ once: true }}`. Accepts `delay`, `duration`, `x`, `y`. The `as` prop lets it render as any HTML tag via `motion.create()`.
> **Gotcha:** Never put Tailwind translate classes (`-translate-x-1/2`) on the same element as a `FadeIn`. Framer Motion overwrites the CSS `transform`. Use a plain wrapper div for positioning, FadeIn inside it.

### Magnet
Mouse-following magnetic effect on the hero portrait. Tracks cursor via `window.addEventListener('mousemove')`. Activates within `padding` (150px) of the element edge. Applies `translate3d` divided by `strength` (3). Smooth spring in/out via CSS transitions.

### AnimatedText
Each character gets its own `useTransform(scrollYProgress, [start, end], [0.2, 1])` opacity value. Two `<span>` per character — an invisible placeholder (keeps layout) and an absolutely-positioned animated one.

### FloatingCard (Blog)
Two-wrapper pattern:
- Outer `motion.div` → continuous `y: [0, -11, 0]` float animation
- Inner `motion.div` → 3D tilt via `useMotionValue` + `useSpring` for rotateX/rotateY
- Radial gradient spotlight chases the cursor via `onMouseMove`

### ShaderBackground (Contact)
WebGL fragment shader. Key techniques:
- 5-octave fractional Brownian motion (fbm) with rotated domain
- Domain warping (two passes of fbm before the final field)
- Three drifting glow centres using `exp(-distance * k)` falloff
- Brand-palette colours: `#7621B0`, `#B600A8`, `#BE4C00`
- Vignette pass darkens edges to protect text readability

### FloatingOrbs (Project pages)
6 `motion.div` circles with `blur()` filter + different animation durations and phase delays so they never sync. Accepts `accentColor` (hex) to tint the largest orb per project. Purely decorative, `pointer-events: none`.

---

## Project Data (`src/data/projects.ts`)

Each `ProjectData` object has:
- `slug` — URL segment, matches `/projects/:slug`
- `num` — display number (`'01'`, `'02'`, `'03'`)
- `name`, `category`, `tagline`, `description`
- `githubUrl`, `liveUrl?`
- `features[]` — `{ num, title, desc }` — renders as numbered list (same style as Services)
- `tech[]` — renders as floating bobbing badge pills
- `images[]` — 3 images, same layout as the home project cards
- `accentColor` — hex colour passed to `FloatingOrbs` for per-project tinting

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
| `37b1e58` | + Project subpages + refined copy from resume ← **current** |

**To roll back:** `git reset --hard <commit>`

---

## Things to Know / Watch Out For

1. **Framer Motion + Tailwind transform conflict** — If an element needs both a CSS translate (e.g. `-translate-x-1/2`) and a Framer Motion animation, always use a plain wrapper `div` for the CSS positioning and put `FadeIn`/`motion.div` inside it. Framer Motion overwrites the `transform` property.

2. **Framer Motion v12 `ease` typing** — Cubic bezier arrays must be cast: `[0.25, 0.1, 0.25, 1] as [number, number, number, number]`. Plain `number[]` fails the TS build.

3. **Framer Motion `motion.create()`** — Used in `FadeIn.tsx` for dynamic tag rendering. This is the v12 API; older versions use `motion()`.

4. **WebGL context** — `ShaderBackground` gracefully falls back to the dark `#0C0C0C` background if WebGL is unavailable. No crash.

5. **Marquee images** — The 21 GIFs in `MarqueeSection` are tripled in-memory for seamless looping. The scroll offset is calculated from `sectionTop` on each scroll event with a `{ passive: true }` listener.

6. **Project page `404`** — If `/projects/:slug` doesn't match any entry in `projects.ts`, the page renders a "Project not found" message with a back link. Always add new projects to `projects.ts` AND to `ProjectsSection.tsx`'s `PROJECTS` array.

7. **Social links** — GitHub and LinkedIn in `ContactSection.tsx` are wired to real URLs. Instagram, TikTok, and Facebook use placeholder `#` — update when handles are ready.

---

## Adding a New Project

1. Add a `ProjectData` entry to `src/data/projects.ts` with a new `slug`
2. Add the matching entry to the `PROJECTS` array in `src/sections/ProjectsSection.tsx` (same `slug`)
3. The route `/projects/:slug` is dynamic — no routing change needed

## Adding a New Section

1. Create `src/sections/NewSection.tsx`
2. Import and add to `src/pages/HomePage.tsx` in the desired position
3. Add a nav anchor to `NAV_LINKS` in `src/sections/HeroSection.tsx` if needed
4. Add `id="your-anchor"` to the section element

---

*Last updated: 2026-05-22 — commit 37b1e58*
