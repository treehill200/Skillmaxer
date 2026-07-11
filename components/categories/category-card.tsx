"use client";

import Link from "next/link";
import { ArrowUpRight, TrendingDown, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

import type { CategoryStats, SkillCategory } from "@/types";
import { SKILL_MAP, getSkillsByCategory } from "@/data/skills";
import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkillIcon } from "@/components/shared/skill-icon";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function CategoryCard({
  category,
  stats,
}: {
  category: SkillCategory;
  stats: CategoryStats;
}) {
  const { getProgress } = useSkillMaxer();
  const skills = getSkillsByCategory(category.id);
  // With zero progress every skill ties, so strongest/weakest is meaningless.
  const hasProgress = stats.totalXp > 0 || stats.averageLevel > 1;
  const strongest =
    hasProgress && stats.strongestSkillId ? SKILL_MAP[stats.strongestSkillId] : null;
  const weakest =
    hasProgress && stats.weakestSkillId && stats.weakestSkillId !== stats.strongestSkillId
      ? SKILL_MAP[stats.weakestSkillId]
      : null;

  return (
    <motion.div initial={false} whileHover={{ y: -3 }} transition={{ duration: 0.15 }}>
      <Card id={category.id} className="h-full scroll-mt-20 py-0 transition-colors hover:border-primary/40">
        <CardContent className="flex h-full flex-col p-6 px-6">
          <div className="flex items-start justify-between gap-3">
            <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <SkillIcon name={category.icon} className="size-6" />
            </span>
            <Badge variant="secondary" className="tabular-nums">
              Avg Lv {stats.averageLevel.toFixed(1)}
            </Badge>
          </div>

          <h3 className="mt-4 text-lg font-semibold leading-tight">{category.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{category.description}</p>

          {/* Per-skill level bars */}
          <div
            className="mt-4 flex h-14 items-end gap-1"
            role="img"
            aria-label={`Level of each skill in ${category.name}`}
          >
            {skills.map((skill) => {
              const level = getProgress(skill.id).currentLevel;
              return (
                <Tooltip key={skill.id}>
                  <TooltipTrigger asChild>
                    <Link
                      href={`/skills/${skill.id}`}
                      aria-label={`${skill.name}: Level ${level}`}
                      className="group flex h-full flex-1 items-end rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span
                        className="w-full rounded-t-sm gradient-brand opacity-70 transition-opacity group-hover:opacity-100"
                        style={{ height: `${Math.max(level * 10, 6)}%` }}
                      />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    {skill.name} · Lv {level}
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </div>

          <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="text-muted-foreground">Total XP</span>
              <span className="font-semibold tabular-nums">
                {stats.totalXp.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-muted-foreground">Mastered</span>
              <span className="font-semibold tabular-nums">
                {stats.skillsAtMaxLevel}/10
              </span>
            </div>
            {strongest && (
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <TrendingUp className="size-3.5 text-success" />
                  Strongest
                </span>
                <Link
                  href={`/skills/${strongest.id}`}
                  className="truncate font-medium hover:text-primary"
                >
                  {strongest.name}
                </Link>
              </div>
            )}
            {weakest && (
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <TrendingDown className="size-3.5 text-warning" />
                  Weakest
                </span>
                <Link
                  href={`/skills/${weakest.id}`}
                  className="truncate font-medium hover:text-primary"
                >
                  {weakest.name}
                </Link>
              </div>
            )}
          </div>

          <Link
            href={`/skills?category=${category.id}`}
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            View all 10 skills
            <ArrowUpRight className="size-3.5" />
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}
