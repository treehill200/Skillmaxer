"use client";

import * as React from "react";
import { ChevronDown, Lock, CircleCheck, CircleDot } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import type { Skill } from "@/types";
import { cn } from "@/lib/utils";
import { levelStatusForIndex } from "@/lib/skill-utils";
import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { Badge } from "@/components/ui/badge";
import { RequirementChecklist } from "@/components/skills/requirement-checklist";

export function LevelRoadmap({ skill }: { skill: Skill }) {
  const { getProgress } = useSkillMaxer();
  const progress = getProgress(skill.id);
  const [openLevel, setOpenLevel] = React.useState<number>(progress.currentLevel);

  // When the skill levels up/down, expand the new active level
  // (state-adjustment-during-render pattern, avoids an effect).
  const [prevLevel, setPrevLevel] = React.useState(progress.currentLevel);
  if (prevLevel !== progress.currentLevel) {
    setPrevLevel(progress.currentLevel);
    setOpenLevel(progress.currentLevel);
  }

  return (
    <ol className="space-y-2">
      {skill.levels.map((level) => {
        const status = levelStatusForIndex(level.level, progress.currentLevel);
        const open = openLevel === level.level;
        const requirementsDone = level.requirements.filter((r) =>
          progress.completedRequirementIds.includes(r.id)
        ).length;

        return (
          <li key={level.level}>
            <div
              className={cn(
                "overflow-hidden rounded-xl border transition-colors",
                status === "active"
                  ? "border-primary/40 bg-primary/[0.04]"
                  : status === "completed"
                    ? "border-success/25 bg-success/[0.03]"
                    : "border-border bg-card/50"
              )}
            >
              <button
                type="button"
                onClick={() => setOpenLevel(open ? 0 : level.level)}
                aria-expanded={open}
                aria-controls={`level-panel-${skill.id}-${level.level}`}
                className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-secondary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full border text-sm font-bold tabular-nums",
                    status === "completed" &&
                      "border-success/40 bg-success/15 text-success",
                    status === "active" &&
                      "gradient-brand border-transparent text-white shadow-md shadow-primary/25",
                    status === "locked" &&
                      "border-border bg-secondary text-muted-foreground"
                  )}
                >
                  {status === "completed" ? (
                    <CircleCheck className="size-4.5" />
                  ) : status === "locked" ? (
                    <Lock className="size-3.5" />
                  ) : (
                    level.level
                  )}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">
                      Level {level.level} · {level.title}
                    </span>
                    {status === "active" && (
                      <Badge className="gap-1">
                        <CircleDot className="size-3" />
                        Current
                      </Badge>
                    )}
                  </span>
                  <span className="mt-0.5 block truncate text-sm text-muted-foreground">
                    {level.description}
                  </span>
                </span>

                <span className="hidden shrink-0 text-xs text-muted-foreground tabular-nums sm:block">
                  {requirementsDone}/{level.requirements.length} done ·{" "}
                  {level.xpRequired.toLocaleString()} XP
                </span>
                <ChevronDown
                  className={cn(
                    "size-4 shrink-0 text-muted-foreground transition-transform",
                    open && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    id={`level-panel-${skill.id}-${level.level}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    <div className="border-t border-border px-4 py-4">
                      {status === "locked" && (
                        <p className="mb-3 flex items-center gap-2 rounded-lg bg-secondary/60 px-3 py-2 text-xs text-muted-foreground">
                          <Lock className="size-3.5" />
                          Reach {level.xpRequired.toLocaleString()} XP in this skill to
                          unlock this level. You can preview its requirements below.
                        </p>
                      )}
                      <RequirementChecklist
                        skillId={skill.id}
                        level={level}
                        locked={status === "locked"}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
