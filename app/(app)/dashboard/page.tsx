"use client";

import Link from "next/link";
import {
  Zap,
  Flame,
  TrendingUp,
  CheckCircle2,
  Trophy,
  ArrowRight,
  Swords,
  AlertTriangle,
  Clock,
} from "lucide-react";

import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { ACHIEVEMENTS } from "@/data/achievements";
import { getRecentlyImprovedSkills } from "@/lib/calculations";
import { Card, CardContent, CardHeader, CardTitle, CardAction } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatsCard } from "@/components/shared/stats-card";
import { OverallLevelCard } from "@/components/dashboard/overall-level-card";
import { DailyChallengeCard } from "@/components/dashboard/daily-challenge-card";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { SkillMiniList } from "@/components/dashboard/skill-mini-list";
import { AchievementCard } from "@/components/achievements/achievement-card";
import { XPChart } from "@/components/progress/xp-chart";
import { CategoryRadarChart } from "@/components/progress/category-radar-chart";
import { EmptyState } from "@/components/shared/empty-state";

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 5) return "Up late";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const { state, stats, displayTotalXp } = useSkillMaxer();

  const recentlyImproved = getRecentlyImprovedSkills(state.activity, 5);
  const unlockedAchievements = ACHIEVEMENTS.filter(
    (a) => state.achievements[a.id]?.unlockedAt
  ).slice(0, 6);
  const activeChallenges = state.dailyChallenges;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {greeting()}, {state.profile.name || "there"} 👋
        </h1>
        <p className="mt-1 text-muted-foreground">
          Here’s where your skills stand today.
        </p>
      </header>

      <OverallLevelCard />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatsCard
          label="Total XP"
          value={displayTotalXp.toLocaleString()}
          icon={Zap}
        />
        <StatsCard
          label="Current streak"
          value={`${state.profile.streak} days`}
          icon={Flame}
          iconClassName="bg-warning/10 text-warning"
          hint={`Longest: ${state.profile.longestStreak} days`}
        />
        <StatsCard
          label="Skills improved"
          value={stats.skillsImproved}
          icon={TrendingUp}
          iconClassName="bg-success/10 text-success"
        />
        <StatsCard
          label="Challenges done"
          value={stats.challengesCompleted}
          icon={CheckCircle2}
          iconClassName="bg-chart-2/10 text-chart-2"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Swords className="size-4.5 text-primary" />
                Today’s challenges
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeChallenges.length > 0 ? (
                activeChallenges.map((c) => (
                  <DailyChallengeCard key={c.id} challenge={c} />
                ))
              ) : (
                <EmptyState
                  icon={Swords}
                  title="No challenges today"
                  description="Fresh challenges arrive every day."
                />
              )}
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Weekly XP</CardTitle>
              </CardHeader>
              <CardContent>
                <XPChart activity={state.activity} days={7} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Category balance</CardTitle>
              </CardHeader>
              <CardContent>
                <CategoryRadarChart categoryStats={stats.categoryStats} height={224} />
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="size-4.5 text-primary" />
                Recent activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ActivityFeed activity={state.activity} limit={8} />
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {recentlyImproved.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Recently improved</CardTitle>
              </CardHeader>
              <CardContent>
                <SkillMiniList skillIds={recentlyImproved} />
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="size-4.5 text-success" />
                Strongest skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SkillMiniList skillIds={stats.strongestSkillIds} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="size-4.5 text-warning" />
                Needs attention
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SkillMiniList skillIds={stats.weakestSkillIds} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="size-4.5 text-warning" />
                Achievements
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
                  {unlockedAchievements.map((a) => (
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
                  description="Complete requirements to earn your first achievement."
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
