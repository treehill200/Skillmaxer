"use client";

import * as React from "react";
import { Lightbulb, TrendingUp, TrendingDown, Hourglass, Flame } from "lucide-react";

import { CATEGORIES } from "@/data/categories";
import {
  getSkillLevelDistribution,
  getStaleSkills,
  getXpByDay,
} from "@/lib/calculations";
import { generateInsights } from "@/lib/insights";
import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { XPChart } from "@/components/progress/xp-chart";
import { CategoryRadarChart } from "@/components/progress/category-radar-chart";
import { LevelDistributionChart } from "@/components/progress/level-distribution-chart";
import { StreakCalendar } from "@/components/progress/streak-calendar";
import { SkillMiniList } from "@/components/dashboard/skill-mini-list";
import { EmptyState } from "@/components/shared/empty-state";

export default function ProgressPage() {
  const { state, stats } = useSkillMaxer();

  const insights = React.useMemo(
    () => generateInsights(state, stats),
    [state, stats]
  );
  const distribution = getSkillLevelDistribution(state.skillProgress);
  const staleSkills = getStaleSkills(state.skillProgress, 14, 5);
  const mostImproved = stats.mostImprovedSkillId
    ? [stats.mostImprovedSkillId]
    : [];

  const monthXp = getXpByDay(state.activity, 30).reduce((sum, d) => sum + d.xp, 0);
  const weekXp = getXpByDay(state.activity, 7).reduce((sum, d) => sum + d.xp, 0);

  const rankedCategories = [...CATEGORIES].sort(
    (a, b) =>
      stats.categoryStats[b.id].averageLevel - stats.categoryStats[a.id].averageLevel
  );

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Progress &amp; Analytics
        </h1>
        <p className="mt-1 text-muted-foreground">
          The full picture of how you’re growing.
        </p>
      </header>

      {/* Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="size-4.5 text-warning" />
            Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {insights.map((insight, i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-lg bg-secondary/40 px-4 py-3 text-sm"
              >
                <span className="mt-1 size-1.5 shrink-0 rounded-full gradient-brand" aria-hidden="true" />
                {insight}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* XP over time */}
      <Card>
        <CardHeader>
          <CardTitle>XP earned over time</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="week">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <TabsList>
                <TabsTrigger value="week">Last 7 days</TabsTrigger>
                <TabsTrigger value="month">Last 30 days</TabsTrigger>
              </TabsList>
              <div className="flex gap-4 text-sm text-muted-foreground">
                <span>
                  Week: <span className="font-semibold text-foreground tabular-nums">{weekXp.toLocaleString()} XP</span>
                </span>
                <span>
                  Month: <span className="font-semibold text-foreground tabular-nums">{monthXp.toLocaleString()} XP</span>
                </span>
              </div>
            </div>
            <TabsContent value="week" className="mt-4">
              <XPChart activity={state.activity} days={7} />
            </TabsContent>
            <TabsContent value="month" className="mt-4">
              <XPChart activity={state.activity} days={30} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Category balance</CardTitle>
          </CardHeader>
          <CardContent>
            <CategoryRadarChart categoryStats={stats.categoryStats} height={300} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Skill level distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <LevelDistributionChart distribution={distribution} />
            <p className="mt-3 text-center text-sm text-muted-foreground">
              Average level:{" "}
              <span className="font-semibold text-foreground tabular-nums">
                {stats.averageSkillLevel.toFixed(2)}
              </span>{" "}
              · Mastered:{" "}
              <span className="font-semibold text-foreground tabular-nums">
                {stats.masteredSkillsCount}
              </span>
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Category ranking */}
      <Card>
        <CardHeader>
          <CardTitle>Strongest to weakest categories</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="grid gap-2 sm:grid-cols-2">
            {rankedCategories.map((category, i) => {
              const catStats = stats.categoryStats[category.id];
              return (
                <li
                  key={category.id}
                  className="flex items-center gap-3 rounded-lg border border-border px-4 py-2.5"
                >
                  <span className="w-6 text-center text-sm font-bold text-muted-foreground tabular-nums">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-medium">
                    {category.name}
                  </span>
                  {i === 0 && (
                    <TrendingUp className="size-4 shrink-0 text-success" aria-label="Strongest" />
                  )}
                  {i === rankedCategories.length - 1 && (
                    <TrendingDown className="size-4 shrink-0 text-warning" aria-label="Weakest" />
                  )}
                  <Badge variant="secondary" className="tabular-nums">
                    Lv {catStats.averageLevel.toFixed(1)}
                  </Badge>
                </li>
              );
            })}
          </ol>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="size-4.5 text-success" />
              Most improved (30 days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {mostImproved.length > 0 ? (
              <SkillMiniList skillIds={mostImproved} />
            ) : (
              <EmptyState
                icon={TrendingUp}
                title="No improvements yet this month"
                description="Earn XP in any skill and it will show up here."
                className="py-8"
              />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Hourglass className="size-4.5 text-warning" />
              No recent progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            {staleSkills.length > 0 ? (
              <SkillMiniList skillIds={staleSkills} />
            ) : (
              <EmptyState
                icon={Hourglass}
                title="Nothing going stale"
                description="All your active skills have seen recent progress."
                className="py-8"
              />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Streak calendar */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flame className="size-4.5 text-warning" />
            Activity calendar
          </CardTitle>
        </CardHeader>
        <CardContent>
          <StreakCalendar activity={state.activity} />
          <p className="mt-4 text-sm text-muted-foreground">
            Current streak:{" "}
            <span className="font-semibold text-foreground tabular-nums">
              {state.profile.streak} days
            </span>{" "}
            · Longest:{" "}
            <span className="font-semibold text-foreground tabular-nums">
              {state.profile.longestStreak} days
            </span>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
