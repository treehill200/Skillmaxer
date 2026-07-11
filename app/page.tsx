import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Flame,
  Sparkles,
  Swords,
  Target,
  Trophy,
  Zap,
} from "lucide-react";

import { CATEGORIES } from "@/data/categories";
import { Logo, LogoMark } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SkillIcon } from "@/components/shared/skill-icon";
import { HeroPreview } from "@/components/marketing/hero-preview";

const FEATURES = [
  {
    icon: Target,
    title: "100 real-life skills",
    description:
      "From public speaking to budgeting to first aid — organized into 10 categories that cover your whole life.",
  },
  {
    icon: BarChart3,
    title: "10 levels per skill",
    description:
      "Every skill has a clear roadmap from Beginner to Master, with concrete requirements at each level.",
  },
  {
    icon: Swords,
    title: "Daily challenges",
    description:
      "Three fresh, personalized challenges every day keep you moving on the skills that matter to you.",
  },
  {
    icon: Zap,
    title: "XP that means something",
    description:
      "Check off real requirements to earn XP. No busywork — every point maps to something you actually did.",
  },
  {
    icon: Trophy,
    title: "Achievements & streaks",
    description:
      "Unlock achievements, protect your streak, and watch your consistency compound over time.",
  },
  {
    icon: Sparkles,
    title: "One Overall Level",
    description:
      "A single 1–100 number that rewards balanced growth across every part of your life — not just one specialty.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Assess where you are",
    description:
      "A two-minute self-assessment sets honest starting levels across all 10 life categories.",
  },
  {
    number: "02",
    title: "Complete real requirements",
    description:
      "Each level lists measurable, real-world requirements. Check them off as you actually do them.",
  },
  {
    number: "03",
    title: "Level up and stay balanced",
    description:
      "Earn XP, level up skills, and grow your Overall Level — which rewards breadth, not just depth.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-dvh">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex" aria-label="Landing page">
            <a href="#how-it-works" className="transition-colors hover:text-foreground">
              How it works
            </a>
            <a href="#categories" className="transition-colors hover:text-foreground">
              Categories
            </a>
            <a href="#features" className="transition-colors hover:text-foreground">
              Features
            </a>
          </nav>
          <Button asChild variant="brand">
            <Link href="/onboarding">
              Start Leveling Up
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-radial-fade pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 text-center sm:px-6 sm:pt-24">
          <Badge className="mx-auto">
            <Sparkles className="size-3" />
            Master the skills that shape your life
          </Badge>
          <h1 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-extrabold tracking-tight sm:text-6xl">
            Level Up Every Part of{" "}
            <span className="gradient-brand-text">Your Life</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
            Track 100 essential skills, complete real-world challenges, and build a
            clear picture of who you are becoming.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild variant="brand" size="lg">
              <Link href="/onboarding">
                Start Leveling Up
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#how-it-works">See how it works</a>
            </Button>
          </div>

          {/* Dashboard preview */}
          <HeroPreview />
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-t border-border py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight">
            A progression system for real life
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
            The clarity of a role-playing game, applied to the skills that actually matter.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.number} className="relative rounded-xl border border-border bg-card p-6 card-glow">
                <span className="gradient-brand-text text-3xl font-extrabold">{step.number}</span>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="border-t border-border py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight">
            10 categories. 100 skills. One you.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
            Every skill has 10 levels with concrete, measurable requirements — from
            Beginner all the way to Master.
          </p>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="flex flex-col items-center rounded-xl border border-border bg-card p-5 text-center transition-colors hover:border-primary/40"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <SkillIcon name={category.icon} className="size-5" />
                </span>
                <h3 className="mt-3 text-sm font-semibold leading-tight">
                  {category.shortName}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">10 skills</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-border py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight">
            Built to keep you moving
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-border bg-card p-6 card-glow transition-colors hover:border-primary/40"
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <feature.icon className="size-5" />
                </span>
                <h3 className="mt-4 font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overall level + achievements preview strip */}
      <section className="border-t border-border py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-8 card-glow">
            <div className="flex items-center gap-4">
              <div className="gradient-brand flex size-16 flex-col items-center justify-center rounded-2xl text-white shadow-lg shadow-primary/30">
                <span className="text-[9px] font-semibold uppercase tracking-wider opacity-80">Level</span>
                <span className="text-2xl font-extrabold leading-none">27</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold">One Overall Level</h3>
                <p className="text-sm text-muted-foreground">
                  A transparent 1–100 score that rewards balance — you can’t max it
                  by grinding a single skill.
                </p>
              </div>
            </div>
            <div className="mt-6 space-y-2.5">
              {(
                [
                  ["Total XP", 62],
                  ["Average skill level", 48],
                  ["Category spread", 90],
                  ["High-level skills", 33],
                ] as const
              ).map(([label, pct]) => (
                <div key={label}>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{label}</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full gradient-brand rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-8 card-glow">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-warning/10 text-warning">
                <Trophy className="size-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold">Achievements worth earning</h3>
                <p className="text-sm text-muted-foreground">
                  From your first improved skill to a 100-day streak.
                </p>
              </div>
            </div>
            <ul className="mt-6 space-y-3">
              {(
                [
                  ["First Step", "Improve your first skill", true],
                  ["Consistent", "Maintain a 7-day streak", true],
                  ["Well Rounded", "Reach Level 3 in 10 different skills", true],
                  ["Master", "Reach Level 10 in one skill", false],
                  ["Century Club", "Earn 10,000 total XP", false],
                ] as const
              ).map(([name, desc, unlocked]) => (
                <li key={name} className="flex items-center gap-3">
                  <span
                    className={
                      unlocked
                        ? "flex size-8 items-center justify-center rounded-full gradient-brand text-white"
                        : "flex size-8 items-center justify-center rounded-full bg-secondary text-muted-foreground"
                    }
                  >
                    {unlocked ? <CheckCircle2 className="size-4" /> : <Flame className="size-4" />}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{name}</p>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden border-t border-border py-24">
        <div className="bg-radial-fade pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
          <LogoMark className="mx-auto size-14" />
          <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Your future self is built one level at a time
          </h2>
          <p className="mt-4 text-muted-foreground">
            Free to use. Your data stays on your device. Start in under two minutes.
          </p>
          <Button asChild variant="brand" size="lg" className="mt-8">
            <Link href="/onboarding">
              Start Leveling Up
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <Logo />
          <p className="text-sm text-muted-foreground">
            Master the skills that shape your life.
          </p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} SkillMaxer
          </p>
        </div>
      </footer>
    </div>
  );
}
