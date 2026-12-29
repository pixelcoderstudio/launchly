# Launchly — Premium SaaS & Startup Website Template

**Template 33 · Category: SaaS / Landing Page · Creator: PixelCoderStudio**

Launchly is a complete, multi-page React + Tailwind CSS frontend for a fictional SaaS platform that helps businesses organize projects, automate workflows, manage teams and understand performance. It includes a marketing website, a fully interactive product-demo dashboard, demo authentication and account settings. No backend required.

> All company names, people, testimonials, metrics, integrations and results are **fictional sample content**. Replace them with your own verified information before going live.

---

## Technology stack

| Area | Tool |
| --- | --- |
| UI | React 19 + TypeScript |
| Build | Vite 7 (single-file output via `vite-plugin-singlefile`) |
| Styling | Tailwind CSS v4 (CSS-first config in `src/index.css`) |
| Routing | React Router (HashRouter — works on any static host) |
| Icons | Lucide React |
| State | React Context API |
| Persistence | `localStorage` (non-sensitive demo data only) |

No backend, database, Firebase, Supabase, CMS, paid API, payment gateway or auth provider is used.

---

## Getting started

```bash
npm install        # install dependencies
npm run dev        # start the dev server (http://localhost:5173)
npm run build      # production build → dist/index.html
npm run preview    # preview the production build
```

### Deployment

`npm run build` produces a self-contained `dist/index.html`. Upload the `dist/` folder to any static host — Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3, or shared hosting. Because the app uses `HashRouter` (`/#/pricing`), no server rewrites are needed.

To use clean URLs instead, switch `HashRouter` → `BrowserRouter` in `src/App.tsx` and configure your host to rewrite all paths to `index.html`.

---

## Pages (16 + detail pages)

| # | Page | Route |
| --- | --- | --- |
| 01 | Homepage | `/#/` |
| 02 | Product overview | `/#/product` |
| 03 | Features (8 features, sticky nav, tabs) | `/#/features` |
| 04 | Interactive product demo | `/#/demo`, `/demo/projects`, `/demo/projects/:id`, `/demo/tasks`, `/demo/analytics`, `/demo/team` |
| 05 | Solutions (6 audiences) | `/#/solutions` |
| 06 | Industries (7, filter + modal) | `/#/industries` |
| 07 | Pricing (toggle, comparison, plan selection) | `/#/pricing` |
| 08 | About us | `/#/about` |
| 09 | Customer stories + detail | `/#/customers`, `/#/customers/:slug` |
| 10 | Integrations directory | `/#/integrations` |
| 11 | Resources / blog | `/#/blog` |
| 12 | Article details | `/#/blog/:slug` |
| 13 | FAQ & support | `/#/faq` |
| 14 | Contact / demo request | `/#/contact` |
| 15 | Sign in / Sign up (demo) | `/#/signin`, `/#/signup` |
| 16 | User settings | `/#/settings` |
| — | 404 | any unknown route |

---

## Project structure

```
src/
  components/
    ui.tsx               Logo, Button, Img, Avatar, Modal, SearchBar, FilterDropdown, FilterChips,
                         EmptyState, LoadingState, ThemeToggle, ScrollToTop, FAQAccordion, Counter, Field, Toggle
    Navbar.tsx           Navbar + MobileNavigation
    Footer.tsx
    marketing.tsx        PageHero, FeatureCard, FeatureShowcase, PricingCard, PricingToggle, IntegrationCard,
                         TestimonialCard, CaseStudyCard, ArticleCard, TeamMemberCard, LogoStrip, CTASection
    mockups.tsx          ProductPreview (UI-built dashboard mockup) and feature previews
    charts.tsx           AnalyticsChart, DonutChart, Sparkline (pure SVG)
    dashboard/
      DashboardLayout.tsx  DashboardLayout, DashboardSidebar, DashboardHeader
      widgets.tsx          StatCard, ProjectCard, ProjectForm, ProjectTable, TaskCard, TaskForm,
                           ActivityTimeline, StatusBadge, PriorityBadge, ConfirmDialog
  context/               ThemeContext, ToastContext (ToastNotification), AuthContext (demo account), DemoDataContext
  data/                  content.ts, blog.ts, caseStudies.ts, integrations.ts, dashboard.ts, images.ts
  hooks/                 useSEO, useRevealAll, useInView, useCountUp
  layouts/               MainLayout
  pages/                 one file per page (+ pages/demo/Demo.tsx for dashboard views)
  utils/                 storage.ts (LocalStorage helpers), cn.ts
  index.css              Tailwind v4 theme, design tokens, animations
  App.tsx / main.tsx
```

---

## Editing content

All copy and sample data live in `src/data/`:

- **`content.ts`** — features, solutions, industries, testimonials, pricing plans & prices, comparison table, FAQs, team, statistics, trust indicators, values, timeline, demo brand names.
- **`blog.ts`** — 8 articles (title, category, author, date, reading time, body blocks: `p`, `h2`, `quote`, `list`).
- **`caseStudies.ts`** — 4 fictional case studies.
- **`integrations.ts`** — 12 simulated integrations and categories.
- **`dashboard.ts`** — 8 projects, 20 tasks, 6 team members, activity, notifications, analytics datasets per date range.

### Updating images

Every image URL is centralized in `src/data/images.ts`. Replace URLs with your own CDN links or files placed in `public/` (e.g. `/images/hero.jpg`). The `Img` component lazy-loads images, fades them in, and shows a branded gradient fallback if a URL fails.

### Changing colors and typography

Open `src/index.css`:

- Brand colors are in `@theme` (`--color-midnight`, `--color-indigo`, `--color-violet`, `--color-mint`, …).
- Theme-aware tokens (`--color-page`, `--color-surface`, `--color-ink`, `--color-muted`, `--color-line`, `--color-soft`, `--color-tint`) are overridden in the `.dark` block — change both to restyle light and dark modes.
- Fonts: replace the Google Fonts `@import` and `--font-sans` / `--font-display`.

### Adding features or pages

1. Add an entry to `FEATURES` in `content.ts` (choose a `preview` type or create a new preview in `mockups.tsx`).
2. For a new page: create `src/pages/MyPage.tsx`, call `useSEO(title, description)`, and register a `<Route>` in `src/App.tsx`. Add it to `NAV` in `Navbar.tsx` and/or `COLS` in `Footer.tsx`.

---

## Managing demo projects & tasks

- Seed data: `PROJECTS` and `TASKS` in `src/data/dashboard.ts`.
- Runtime state & CRUD actions: `src/context/DemoDataContext.tsx` (`addProject`, `updateProject`, `deleteProject`, `addTask`, `updateTask`, `toggleTask`, `deleteTask`).
- Project progress auto-recalculates from task completion.
- Statuses, priorities and categories are exported constants (`STATUSES`, `PRIORITIES`, `CATEGORIES`) — edit to customize.

## LocalStorage behavior

All keys are prefixed with `launchly:`:

| Key | Contents |
| --- | --- |
| `theme` | light / dark / system |
| `session` | demo user `{ name, email, avatar }` (only when "Remember me" is checked; otherwise sessionStorage) |
| `plan`, `billing` | selected demo plan & billing period |
| `prefs` | notification preferences |
| `projects`, `tasks` | demo workspace data |
| `integrations` | IDs of "connected" demo integrations |
| `notifications` | demo notifications |

**Settings → Reset demo data** restores all sample content. Clearing site data has the same effect.

## Demo authentication

Sign in / sign up are **frontend simulations**. Validation runs in the browser, then a simulated session (display name + email only) is created. **Passwords are never stored anywhere.** There are no real accounts, tokens or auth providers. After demo sign-in the user is redirected to the dashboard. The dashboard can also be explored as a guest.

## Demo integrations

Integration names are fictional placeholders. "Connect Demo" only toggles a local flag after a short simulated delay — no third-party accounts, OAuth flows or network requests are involved.

## Pricing & forms

Prices are editable demonstration values (`PLANS` and `ANNUAL_DISCOUNT` in `content.ts`). Selecting a plan updates the demo account locally — no subscription or payment is processed. Contact, newsletter and demo-request forms validate input and show a frontend confirmation only; nothing is sent.

## Premium touches

- **Favicon & social meta** — branded SVG favicon (`public/favicon.svg`, also inlined in `index.html` so the single-file build works anywhere), web manifest, Open Graph and Twitter tags. Edit the SVG to rebrand.
- **First-visit preloader** — animated logo draw + progress bar, shown once per session (`Preloader` in `src/components/enhancements.tsx`).
- **Command palette** — press `⌘K` / `Ctrl+K` (or the navbar search button) to jump to pages, features, solutions and articles, or run actions (toggle theme, new project).
- **Announcement bar** — dismissible top banner (dismissal saved in LocalStorage). Edit text in `AnnouncementBar`.
- **Cookie notice (demo)** — explains LocalStorage usage; choice is remembered.
- **Scroll progress bar, cursor spotlight cards, 3D tilt mockup, cursor-following hero glow** — all disabled or reduced under `prefers-reduced-motion`. Add the `spotlight` class to any card to get the glowing border effect.
- **Homepage sections** — "How it works" (3 steps) and "Before vs. With Launchly" comparison.
- **Footer** — operational status pill and oversized outlined wordmark.
- **Dashboard** — drag-and-drop Kanban board for tasks (List/Board toggle, preference saved), onboarding checklist that tracks real demo actions, and keyboard shortcuts (`?` for help, `N` new project, `D`/`P`/`T`/`A`/`M` to navigate).

### Round 2 additions (`src/components/premium.tsx`)

- **ProductTour** — auto-playing 6-chapter guided tour modal (hero "Watch 30-sec tour" and Product page). Edit `CHAPTERS`.
- **TrustBadges** — sample award badges under the hero (clearly labelled fictional).
- **TestimonialWall** — rating summary + two infinite testimonial rows scrolling in opposite directions (pause on hover).
- **ROICalculator** — interactive savings estimator (team size, admin hours, hourly cost). Assumption constant `SAVING_RATE`; uses Growth plan price. Shown on the homepage and Pricing page.
- **EnterpriseBanner** — "Talk to sales" strip on the Pricing page.
- **Mega-menus** — navbar dropdowns now include a featured image card (edit `featured` in `NAV`).
- **Article sidebar** — sticky table of contents with active-section highlighting, share actions and a newsletter card.
- **Dashboard Calendar** (`/demo/calendar`, shortcut `C`) — monthly grid of tasks by due date, day details, and add-task-on-date.
- **Mobile dashboard tab bar** — thumb-friendly bottom navigation below 1024px.
- **Integration request card**, richer final CTA with floating UI cards and social proof.

## Accessibility & performance

Semantic landmarks, skip link, labelled form controls, visible focus rings, keyboard-operable menus/modals (Esc to close), ARIA states on tabs/accordions/toggles, alt text on all images, lazy loading, and full `prefers-reduced-motion` support.

---

Designed by PixelCoderStudio at Megamart.
"# launchly" 
