"use client";

import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import type { Skill } from "@/types";
import { cn } from "@/lib/utils";
import { CATEGORY_MAP } from "@/data/categories";
import { xpToNextLevel, MAX_SKILL_LEVEL } from "@/lib/skill-utils";
import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SkillIcon } from "@/components/shared/skill-icon";

export function SkillCard({
  skill,
  layout = "grid",
}: {
  skill: Skill;
  layout?: "grid" | "list";
}) {
  const { getProgress, toggleFavorite } = useSkillMaxer();
  const progress = getProgress(skill.id);
  const category = CATEGORY_MAP[skill.categoryId];
  const next = xpToNextLevel(progress.xp, progress.currentLevel);
  const maxed = progress.currentLevel >= MAX_SKILL_LEVEL;

  const favoriteButton = (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={(e) => {
        e.preventDefault();
        toggleFavorite(skill.id);
      }}
      aria-label={progress.favorite ? `Remove ${skill.name} from favorites` : `Add ${skill.name} to favorites`}
      aria-pressed={progress.favorite}
      className="text-muted-foreground hover:text-warning"
    >
      <Star
        className={cn("size-4", progress.favorite && "fill-warning text-warning")}
      />
    </Button>
  );

  if (layout === "list") {
    return (
      <motion.div layout initial={false}>
        <Card className="py-0 transition-all hover:border-primary/40">
          <CardContent className="flex items-center gap-4 p-4 px-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <SkillIcon name={skill.icon} className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Link
                  href={`/skills/${skill.id}`}
                  className="truncate font-semibold hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  {skill.name}
                </Link>
                <Badge variant="secondary" className="hidden sm:inline-flex">
                  {category.shortName}
                </Badge>
              </div>
              <div className="mt-1.5 flex items-center gap-3">
                <Progress
                  value={next.percent}
                  className="h-1.5 max-w-48"
                  aria-label={`${skill.name} progress to next level`}
                />
                <span className="whitespace-nowrap text-xs text-muted-foreground tabular-nums">
                  {maxed ? "Mastered" : `${next.current}/${next.needed} XP`}
                </span>
              </div>
            </div>
            <Badge
              variant={maxed ? "success" : "default"}
              className="shrink-0 tabular-nums"
            >
              Lv {progress.currentLevel}
            </Badge>
            {favoriteButton}
            <Button asChild variant="ghost" size="icon-sm" aria-label={`Open ${skill.name}`}>
              <Link href={`/skills/${skill.id}`}>
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div layout initial={false} whileHover={{ y: -3 }} transition={{ duration: 0.15 }}>
      <Card className="group h-full py-0 transition-all hover:border-primary/40">
        <CardContent className="flex h-full flex-col p-5 px-5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <SkillIcon name={skill.icon} className="size-5" />
            </div>
            <div className="flex items-center gap-1">
              <Badge variant={maxed ? "success" : "default"} className="tabular-nums">
                Lv {progress.currentLevel}
              </Badge>
              {favoriteButton}
            </div>
          </div>

          <h3 className="mt-3 font-semibold leading-tight">
            <Link
              href={`/skills/${skill.id}`}
              className="hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              {skill.name}
            </Link>
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{category.shortName}</p>
          <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">
            {skill.description}
          </p>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{maxed ? "Mastered" : `Level ${progress.currentLevel} → ${progress.currentLevel + 1}`}</span>
              <span className="tabular-nums">
                {maxed ? `${progress.xp.toLocaleString()} XP` : `${next.current}/${next.needed} XP`}
              </span>
            </div>
            <Progress
              value={next.percent}
              className="mt-1.5"
              aria-label={`${skill.name} progress to next level`}
            />
          </div>

          <Button
            asChild
            variant="secondary"
            size="sm"
            className="mt-4 w-full opacity-90 transition-opacity group-hover:opacity-100"
          >
            <Link href={`/skills/${skill.id}`}>
              Open skill
              <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
