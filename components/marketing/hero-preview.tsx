import { Flame, Mic, Wallet, Code2, BookOpen, Clock } from "lucide-react";

/**
 * Static mini-dashboard mockup for the landing hero. Pure presentation —
 * real data lives behind onboarding.
 */
export function HeroPreview() {
  const skills = [
    { icon: Mic, name: "Public Speaking", level: 4, pct: 35 },
    { icon: Clock, name: "Time Management", level: 5, pct: 16 },
    { icon: BookOpen, name: "Reading", level: 6, pct: 7 },
    { icon: Code2, name: "Coding", level: 4, pct: 30 },
    { icon: Wallet, name: "Budgeting", level: 2, pct: 40 },
  ];

  return (
    <div className="relative mx-auto mt-16 max-w-4xl" aria-hidden="true">
      <div className="absolute -inset-x-8 -top-8 h-40 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card/90 p-4 text-left shadow-2xl backdrop-blur sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="gradient-brand flex size-14 flex-col items-center justify-center rounded-xl text-white">
              <span className="text-[8px] font-semibold uppercase tracking-wider opacity-80">Level</span>
              <span className="text-xl font-extrabold leading-none">12</span>
            </div>
            <div>
              <p className="font-semibold">Overall Level</p>
              <p className="text-sm text-muted-foreground">4,820 XP total</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-warning/10 px-3 py-1.5 text-warning">
            <Flame className="size-4" />
            <span className="text-sm font-semibold">6-day streak</span>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {skills.slice(0, 4).map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-3 rounded-xl border border-border bg-secondary/30 p-3"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <skill.icon className="size-4.5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="truncate text-sm font-medium">{skill.name}</p>
                  <span className="ml-2 shrink-0 rounded-md bg-primary/15 px-1.5 py-0.5 text-[11px] font-semibold text-primary">
                    Lv {skill.level}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full gradient-brand rounded-full"
                    style={{ width: `${skill.pct}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-end gap-1.5 sm:gap-2">
          {[35, 55, 30, 70, 45, 85, 60].map((h, i) => (
            <div key={i} className="flex-1">
              <div
                className="w-full rounded-t-md bg-chart-1/70"
                style={{ height: `${h * 0.6}px` }}
              />
            </div>
          ))}
        </div>
        <p className="mt-2 text-center text-xs text-muted-foreground">XP earned this week</p>
      </div>
    </div>
  );
}
