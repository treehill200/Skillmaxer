# SkillMaxer

**Master the skills that shape your life.**

SkillMaxer is a personal growth and skill-tracking platform: 100 essential life
skills across 10 categories, each with a 10-level roadmap from Beginner to
Master. Complete real-world requirements and challenges, earn XP, keep a
streak, unlock achievements, and watch a single balanced **Overall Level
(1–100)** grow with you.

## Features

- **100 skills, 10 categories** — Physical Health, Mental & Emotional Health,
  Communication, Relationships, Learning, Productivity, Career, Finance,
  Technology, and Practical Life Skills.
- **10-level roadmaps** — every skill has concrete, measurable requirements per
  level (20+ skills fully hand-authored, the rest generated from a
  skill-aware template system that's easy to refine per skill).
- **Working XP economy** — requirements and challenges award XP; completing a
  level's requirements always carries you to the next level.
- **Overall Level (1–100)** — a transparent five-component formula that rewards
  balanced growth across categories, explained in-app.
- **Daily challenges** — three personalized suggestions per day based on your
  goals, skills close to leveling up, and neglected categories, with
  complete / skip / replace.
- **Achievements, streaks, activity feed, analytics** — radar chart, XP
  charts, level distribution, activity heat calendar, natural-language
  insights.
- **Local-first persistence** — everything is stored in `localStorage`
  (hydration-safe), with JSON export/import and a guarded full reset.

## Tech stack

Next.js (App Router) · TypeScript (strict) · Tailwind CSS v4 · shadcn/ui-style
components (Radix primitives) · lucide-react · Recharts · Framer Motion ·
sonner · canvas-confetti

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000, walk through onboarding, and pick **demo data**,
**start from zero**, or the **self-assessment**.

## Project structure

```
app/                 Routes (landing, onboarding, and the (app) shell)
components/
  layout/            Sidebar, mobile nav, guards, transitions
  dashboard/ …       Feature components per area
  ui/                Base UI primitives (button, card, dialog, …)
data/                Categories, skills, custom level content, achievements,
                     challenge templates — all static content lives here
hooks/               use-skillmaxer (central store/provider), use-local-storage
lib/                 XP/level math, Overall Level formula, engines
                     (achievements, daily challenges), storage, insights
types/               Shared domain types
```

The state layer is a single provider (`hooks/use-skillmaxer.tsx`) persisting
one versioned `AppState` object — designed so a Supabase/Postgres backend can
replace `lib/storage.ts` without touching the UI.
