"use client";

import { RotateCcw, Swords, Check } from "lucide-react";

import type { SkillLevel } from "@/types";
import { cn } from "@/lib/utils";
import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function RequirementChecklist({
  skillId,
  level,
  locked,
}: {
  skillId: string;
  level: SkillLevel;
  locked: boolean;
}) {
  const { getProgress, toggleRequirement, toggleSkillChallenge } = useSkillMaxer();
  const progress = getProgress(skillId);

  return (
    <div className="space-y-2">
      <ul className="space-y-1.5">
        {level.requirements.map((req) => {
          const done = progress.completedRequirementIds.includes(req.id);
          const checkboxId = `req-${req.id}`;
          return (
            <li
              key={req.id}
              className={cn(
                "flex items-start gap-3 rounded-lg border border-transparent px-3 py-2.5 transition-colors",
                done ? "bg-success/5" : "hover:bg-secondary/50",
                locked && "opacity-60"
              )}
            >
              <Checkbox
                id={checkboxId}
                checked={done}
                disabled={locked}
                onCheckedChange={() => toggleRequirement(skillId, req.id)}
                className="mt-0.5"
                aria-describedby={`${checkboxId}-xp`}
              />
              <label
                htmlFor={checkboxId}
                className={cn(
                  "flex-1 cursor-pointer text-sm leading-snug",
                  done && "text-muted-foreground line-through",
                  locked && "cursor-not-allowed"
                )}
              >
                {req.text}
                {req.repeatable && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <RotateCcw className="ml-1.5 inline size-3 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>Repeatable requirement</TooltipContent>
                  </Tooltip>
                )}
              </label>
              <span
                id={`${checkboxId}-xp`}
                className={cn(
                  "shrink-0 text-xs font-semibold tabular-nums",
                  done ? "text-success" : "text-primary"
                )}
              >
                +{req.xpReward} XP
              </span>
            </li>
          );
        })}
      </ul>

      {level.challenge && (
        <div
          className={cn(
            "flex items-start gap-3 rounded-lg border border-dashed border-primary/30 bg-primary/5 px-3 py-3",
            locked && "opacity-60"
          )}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Swords className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">{level.challenge.title}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {level.challenge.description}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <Badge className="tabular-nums">+{level.challenge.xpReward} XP</Badge>
            {progress.completedChallengeIds.includes(level.challenge.id) ? (
              <Button
                size="sm"
                variant="ghost"
                disabled={locked}
                onClick={() => toggleSkillChallenge(skillId, level.challenge!.id)}
                className="text-success"
              >
                <Check className="size-3.5" />
                Done
              </Button>
            ) : (
              <Button
                size="sm"
                variant="outline"
                disabled={locked}
                onClick={() => toggleSkillChallenge(skillId, level.challenge!.id)}
              >
                Complete
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
