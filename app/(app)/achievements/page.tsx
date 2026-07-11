"use client";

import { Trophy } from "lucide-react";

import { ACHIEVEMENTS } from "@/data/achievements";
import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { Progress } from "@/components/ui/progress";
import { AchievementCard } from "@/components/achievements/achievement-card";

export default function AchievementsPage() {
  const { state, achievementXp } = useSkillMaxer();

  const unlocked = ACHIEVEMENTS.filter((a) => state.achievements[a.id]?.unlockedAt);
  const locked = ACHIEVEMENTS.filter((a) => !state.achievements[a.id]?.unlockedAt);
  const pct = Math.round((unlocked.length / ACHIEVEMENTS.length) * 100);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Achievements</h1>
          <p className="mt-1 text-muted-foreground">
            {unlocked.length} of {ACHIEVEMENTS.length} unlocked ·{" "}
            {achievementXp.toLocaleString()} bonus XP earned
          </p>
        </div>
        <div className="w-full sm:w-64">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Trophy className="size-3.5 text-warning" />
              Collection
            </span>
            <span className="tabular-nums">{pct}%</span>
          </div>
          <Progress value={pct} className="mt-1.5 h-2" aria-label="Achievements unlocked" />
        </div>
      </header>

      {unlocked.length > 0 && (
        <section aria-labelledby="unlocked-heading">
          <h2 id="unlocked-heading" className="mb-3 text-lg font-semibold">
            Unlocked
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {unlocked.map((achievement) => (
              <AchievementCard
                key={achievement.id}
                achievement={achievement}
                progress={state.achievements[achievement.id]}
              />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="locked-heading">
        <h2 id="locked-heading" className="mb-3 text-lg font-semibold">
          Still locked
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {locked.map((achievement) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              progress={state.achievements[achievement.id]}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
