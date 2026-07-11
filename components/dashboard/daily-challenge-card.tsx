"use client";

import Link from "next/link";
import { Check, RefreshCw, SkipForward, Zap } from "lucide-react";
import { motion } from "framer-motion";

import type { DailyChallengeInstance } from "@/types";
import { cn } from "@/lib/utils";
import { SKILL_MAP } from "@/data/skills";
import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SkillIcon } from "@/components/shared/skill-icon";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function DailyChallengeCard({ challenge }: { challenge: DailyChallengeInstance }) {
  const { completeDailyChallenge, skipDailyChallenge, replaceDailyChallenge } =
    useSkillMaxer();
  const skill = SKILL_MAP[challenge.skillId];
  const done = challenge.status === "completed";
  const skipped = challenge.status === "skipped";

  return (
    <motion.div
      layout
      initial={false}
      className={cn(
        "flex items-start gap-3 rounded-xl border border-border bg-secondary/30 p-4 transition-colors",
        done && "border-success/30 bg-success/5",
        skipped && "opacity-50"
      )}
    >
      <div
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-lg",
          done ? "bg-success/15 text-success" : "bg-primary/10 text-primary"
        )}
      >
        {done ? <Check className="size-4.5" /> : skill ? (
          <SkillIcon name={skill.icon} className="size-4.5" />
        ) : (
          <Zap className="size-4.5" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className={cn("text-sm font-medium leading-snug", done && "line-through opacity-70")}>
          {challenge.title}
        </p>
        <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
          {challenge.description}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Badge className="tabular-nums">+{challenge.xpReward} XP</Badge>
          {skill && (
            <Link
              href={`/skills/${skill.id}`}
              className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              {skill.name}
            </Link>
          )}
          {skipped && <span className="text-xs text-muted-foreground">Skipped</span>}
        </div>
      </div>

      {challenge.status === "active" && (
        <div className="flex shrink-0 flex-col gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon-sm"
                variant="brand"
                onClick={() => completeDailyChallenge(challenge.id)}
                aria-label={`Complete challenge: ${challenge.title}`}
              >
                <Check className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Complete</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon-sm"
                variant="ghost"
                onClick={() => replaceDailyChallenge(challenge.id)}
                aria-label={`Replace challenge: ${challenge.title}`}
                className="text-muted-foreground"
              >
                <RefreshCw className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Replace</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon-sm"
                variant="ghost"
                onClick={() => skipDailyChallenge(challenge.id)}
                aria-label={`Skip challenge: ${challenge.title}`}
                className="text-muted-foreground"
              >
                <SkipForward className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Skip</TooltipContent>
          </Tooltip>
        </div>
      )}
    </motion.div>
  );
}
