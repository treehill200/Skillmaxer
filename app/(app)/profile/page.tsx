"use client";

import Link from "next/link";
import { Calendar, Crown, Target, Trophy, Zap, ArrowRight, Star } from "lucide-react";

import { ACHIEVEMENTS } from "@/data/achievements";
import { SKILLS } from "@/data/skills";
import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatsCard } from "@/components/shared/stats-card";
import { AchievementCard } from "@/components/achievements/achievement-card";
import { SkillMiniList } from "@/components/dashboard/skill-mini-list";
import { EmptyState } from "@/components/shared/empty-state";

function initials(name: string): string {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "SM"
  );
}

export default function ProfilePage() {
  const { state, stats, displayTotalXp, getProgress } = useSkillMaxer();

  const unlockedAchievements = ACHIEVEMENTS.filter(
    (a) => state.achievements[a.id]?.unlockedAt
  );
  const favorites = SKILLS.filter((s) => getProgress(s.id).favorite).map((s) => s.id);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Profile</h1>
      </header>

      {/* Identity card */}
      <Card className="py-0">
        <CardContent className="flex flex-wrap items-center gap-5 p-6 px-6">
          <Avatar className="size-20 text-2xl">
            <AvatarFallback>{initials(state.profile.name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold">{state.profile.name || "SkillMaxer"}</h2>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
              <Calendar className="size-3.5" />
              Member since{" "}
              {new Date(state.profile.joinDate).toLocaleDateString(undefined, {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {state.profile.goals.map((goal) => (
                <Badge key={goal} variant="secondary" className="gap-1">
                  <Target className="size-3" />
                  {goal}
                </Badge>
              ))}
            </div>
          </div>
          <div className="gradient-brand flex size-16 flex-col items-center justify-center rounded-2xl text-white shadow-lg shadow-primary/25">
            <span className="text-[9px] font-semibold uppercase tracking-wider opacity-80">
              Level
            </span>
            <span className="text-2xl font-extrabold leading-none tabular-nums">
              {stats.overallLevel}
            </span>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatsCard label="Total XP" value={displayTotalXp.toLocaleString()} icon={Zap} />
        <StatsCard
          label="Skills mastered"
          value={stats.masteredSkillsCount}
          icon={Crown}
          iconClassName="bg-warning/10 text-warning"
        />
        <StatsCard
          label="Achievements"
          value={`${unlockedAchievements.length}/${ACHIEVEMENTS.length}`}
          icon={Trophy}
          iconClassName="bg-warning/10 text-warning"
        />
        <StatsCard
          label="Skills improved"
          value={stats.skillsImproved}
          icon={Target}
          iconClassName="bg-success/10 text-success"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="size-4.5 text-warning" />
              Favorite skills
            </CardTitle>
          </CardHeader>
          <CardContent>
            {favorites.length > 0 ? (
              <SkillMiniList skillIds={favorites.slice(0, 8)} />
            ) : (
              <EmptyState
                icon={Star}
                title="No favorites yet"
                description="Star skills you want quick access to and they'll appear here."
                className="py-8"
              />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="size-4.5 text-warning" />
              Latest achievements
            </CardTitle>
            <CardAction>
              <Button asChild variant="ghost" size="sm">
                <Link href="/achievements">
                  All
                  <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            {unlockedAchievements.length > 0 ? (
              <div className="grid grid-cols-3 gap-2">
                {unlockedAchievements.slice(0, 6).map((a) => (
                  <AchievementCard
                    key={a.id}
                    achievement={a}
                    progress={state.achievements[a.id]}
                    compact
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Trophy}
                title="Nothing unlocked yet"
                description="Your first achievement is one completed requirement away."
                className="py-8"
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
