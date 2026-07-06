# ThePath — Your Journey Begins Here.

An AI-powered discovery platform for colleges, universities, skill centres,
vocational institutes, scholarships, online courses, and career opportunities.

This repository is built module by module. Each module is self-contained and
documented; check the module notes below for what's implemented so far.

---

## Module 1 — Project Foundation & Design System ✅

**Status:** Complete

### What's in this module

- **Tooling**: Vite 8 + React 19 + TypeScript (strict mode), Tailwind CSS v4.
- **Feature-based architecture** under `src/`: `pages`, `components`,
  `hooks`, `services`, `contexts`, `types`, `utils`, `lib`, `config`, `styles`.
- **Design system** (`src/styles/globals.css`): every color, font, radius,
  and shadow from the brief is defined once as a Tailwind `@theme` token and
  consumed via utility classes (`bg-primary`, `text-muted`, `font-heading`,
  etc.) — never hardcoded in a component.
- **Typography**: Poppins (headings) + Inter (body), loaded in
  `src/styles/fonts.css`.
- **Path alias**: `@/*` → `src/*`, mirrored in both `tsconfig.app.json` and
  `vite.config.ts`.
- **Routing shell**: React Router with lazy-loaded, code-split routes
  (`src/App.tsx`). A `PageLoader` fallback and a `NotFoundPage` are wired up.
- **Data layer scaffolding**:
  - `src/lib/supabase.ts` — a guarded Supabase client that returns `null`
    until real credentials are supplied (via `.env.local`), so the app runs
    in mock mode until you connect a project.
  - `src/lib/query-client.ts` — shared TanStack Query client.
  - `src/config/env.ts` — typed, fail-fast environment variable access.
- **Shared domain types** (`src/types/index.ts`) mirroring the planned
  Postgres schema, so later modules don't invent inconsistent shapes.
- **First UI primitive**: `src/components/ui/Button.tsx` — a `cva`-based
  button with `primary/secondary/accent/outline/ghost/danger` variants and
  `sm/md/lg/icon` sizes, fully driven by design tokens.
- **Accessibility baseline**: visible focus rings app-wide, `prefers-reduced-motion`
  respected globally in `globals.css`.

### What's intentionally *not* in this module

Every other page, component, API route, and the database schema are separate
modules, per the project's delivery plan. This module only proves the
foundation is solid before anything is built on top of it.

### Folder structure

```
src/
├── assets/          # images, icons, fonts
├── components/
│   ├── ui/          # base primitives (Button, Input, Card, ...)
│   ├── layout/      # Navbar, Footer, Sidebar
│   ├── shared/      # PageLoader, ErrorBoundary, etc.
│   ├── cards/       # InstituteCard, CourseCard, ReviewCard
│   ├── forms/       # form building blocks
│   └── charts/      # analytics/admin charts
├── config/          # site.ts, env.ts
├── contexts/        # React context providers (auth, theme, etc.)
├── hooks/           # shared custom hooks
├── lib/             # supabase client, query client, utils (cn)
├── pages/           # one folder per route group
├── services/
│   └── api/         # REST/Supabase query functions per resource
├── styles/          # globals.css (design tokens), fonts.css
├── types/           # shared domain types
├── utils/           # pure helper functions
├── App.tsx
└── main.tsx
```

### Running it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build, includes a full type check
npm run preview   # preview the production build locally
npm run lint      # oxlint
```

### Testing instructions for this module

1. `npm install && npm run dev`, open the printed local URL.
2. Confirm the page shows "ThePath" in Poppins bold, the tagline in Inter,
   and two buttons (primary blue, outlined) — this validates fonts, colors,
   and the Button primitive together.
3. Tab through the page with keyboard only — both buttons should show a
   visible blue focus ring.
4. Resize to a mobile width — layout should stay centered and readable.
5. `npm run build` should complete with zero TypeScript errors.
6. Navigate to a nonexistent path (e.g. `/does-not-exist`) — the 404 page
   should render with a working "Back to home" link.

### Connecting a real Supabase project later

Copy `.env.example` to `.env.local` and fill in `VITE_SUPABASE_URL` and
`VITE_SUPABASE_ANON_KEY` from your Supabase project settings. No code changes
are needed — `src/lib/supabase.ts` will start returning a real client
automatically.

---

## Roadmap (upcoming modules)

- [ ] Database schema (PostgreSQL/Supabase — users, institutes, courses,
      scholarships, reviews, applications, bookmarks, notifications, blogs)
- [ ] Layout module (Navbar, Footer, responsive shell)
- [ ] Home page (hero, search, featured institutes, testimonials, FAQ, etc.)
- [ ] Explore & Search (filters, sorting, pagination)
- [ ] Institute Detail page
- [ ] Courses & Course Detail
- [ ] Scholarships & Scholarship Detail
- [ ] Auth (login/signup/forgot password) + user Dashboard/Profile
- [ ] Compare Institutes, Saved Institutes
- [ ] Career Guidance + AI features (recommendations, chatbot, roadmap)
- [ ] Blog, About, Contact, Privacy, Terms
- [ ] Admin Dashboard (institutes/courses/scholarships/CMS/analytics/roles)

Say the word and I'll start the next module — recommend **Database Schema**
next, since the Layout and Home Page modules will read from the types it
defines.
