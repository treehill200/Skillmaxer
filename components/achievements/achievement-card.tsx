"use client";

import { Lock } from "lucide-react";
import { motion } from "framer-motion";

import type { Achievement, AchievementProgress } from "@/types";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { SkillIcon } from "@/components/shared/skill-icon";

export function AchievementCard({
  achievement,
  progress,
  compact = false,
}: {
  achievement: Achievement;
  progress?: AchievementProgress;
  compact?: boolean;
}) {
  const unlocked = Boolean(progress?.unlockedAt);
  const pct = Math.round((progress?.progress ?? 0) * 100);

  if (compact) {
    return (
      <div
        className={cn(
          "flex flex-col items-center gap-1.5 rounded-xl border border-border p-3 text-center transition-colors",
          unlocked ? "bg-warning/5 border-warning/25" : "opacity-55"
        )}
        title={`${achievement.name}: ${achievement.description}`}
      >
        <span
          className={cn(
            "flex size-10 items-center justify-center rounded-full",
            unlocked ? "gradient-brand text-white" : "bg-secondary text-muted-foreground"
          )}
        >
          {unlocked ? (
            <SkillIcon name={achievement.icon} className="size-5" />
          ) : (
            <Lock className="size-4" />
          )}
        </span>
        <span className="line-clamp-1 text-xs font-medium">{achievement.name}</span>
      </div>
    );
  }

  return (
    <motion.div initial={false} whileHover={{ y: -2 }} transition={{ duration: 0.15 }}>
      <Card
        className={cn(
          "h-full py-0 transition-colors",
          unlocked ? "border-warning/30" : "opacity-75"
        )}
      >
        <CardContent className="flex h-full flex-col p-5 px-5">
          <div className="flex items-start justify-between gap-3">
            <span
              className={cn(
                "flex size-12 shrink-0 items-center justify-center rounded-xl",
                unlocked
                  ? "gradient-brand text-white shadow-lg shadow-primary/25"
                  : "bg-secondary text-muted-foreground"
              )}
            >
              {unlocked ? (
                <SkillIcon name={achievement.icon} className="size-6" />
              ) : (
                <Lock className="size-5" />
              )}
            </span>
            <Badge variant={unlocked ? "warning" : "secondary"} className="tabular-nums">
              +{achievement.xpReward} XP
            </Badge>
          </div>

          <h3 className="mt-3 font-semibold">{achievement.name}</h3>
          <p className="mt-1 flex-1 text-sm text-muted-foreground">
            {achievement.description}
          </p>

          {unlocked && progress?.unlockedAt ? (
            <p className="mt-3 text-xs text-success">
              Unlocked{" "}
              {new Date(progress.unlockedAt).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          ) : (
            <div className="mt-3">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Progress</span>
                <span className="tabular-nums">{pct}%</span>
              </div>
              <Progress value={pct} className="mt-1.5 h-1.5" aria-label={`${achievement.name} progress`} />
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
