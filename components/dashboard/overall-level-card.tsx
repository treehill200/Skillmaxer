"use client";

import * as React from "react";
import { Info, Zap, Flame } from "lucide-react";

import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

function BreakdownRow({
  label,
  detail,
  score,
  max,
}: {
  label: string;
  detail: string;
  score: number;
  max: number;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-sm tabular-nums text-muted-foreground">
          {score.toFixed(1)} / {max}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">{detail}</p>
      <Progress value={(score / max) * 100} className="mt-1.5 h-1.5" aria-hidden="true" />
    </div>
  );
}

export function OverallLevelCard() {
  const { stats, displayTotalXp, state } = useSkillMaxer();
  const b = stats.overallLevelBreakdown;

  // Progress toward the next whole overall level (fractional part of the raw score).
  const towardNext = stats.overallLevel >= 100 ? 100 : Math.round((b.rawScore % 1) * 100);

  return (
    <Card className="relative overflow-hidden py-0">
      <div className="bg-radial-fade pointer-events-none absolute inset-0" aria-hidden="true" />
      <CardContent className="relative p-6 px-6">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="gradient-brand flex size-20 shrink-0 flex-col items-center justify-center rounded-2xl text-white shadow-lg shadow-primary/30">
              <span className="text-[10px] font-semibold uppercase tracking-wider opacity-80">
                Level
              </span>
              <span className="text-3xl font-extrabold leading-none tabular-nums">
                {stats.overallLevel}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold">Overall Level</h2>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label="How is my Overall Level calculated?"
                      className="text-muted-foreground"
                    >
                      <Info className="size-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>How your Overall Level works</DialogTitle>
                      <DialogDescription>
                        Your Overall Level (1–100) rewards balanced growth, not just
                        one maxed skill. It’s the sum of five weighted components:
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <BreakdownRow
                        label="Total XP"
                        detail="All XP earned across every skill, out of 60,000."
                        score={b.totalXpScore}
                        max={30}
                      />
                      <BreakdownRow
                        label="Average skill level"
                        detail={`Your average across all 100 skills is ${stats.averageSkillLevel.toFixed(2)}.`}
                        score={b.averageLevelScore}
                        max={30}
                      />
                      <BreakdownRow
                        label="Category spread"
                        detail="How many of the 10 categories you've made progress in."
                        score={b.categorySpreadScore}
                        max={15}
                      />
                      <BreakdownRow
                        label="High-level skills"
                        detail="Skills at Level 7 or higher, out of 30."
                        score={b.highLevelSkillsScore}
                        max={15}
                      />
                      <BreakdownRow
                        label="Mastered skills"
                        detail="Skills at Level 10, out of 10."
                        score={b.masteredSkillsScore}
                        max={10}
                      />
                      <div className="rounded-lg bg-secondary/60 p-3 text-sm">
                        Total score:{" "}
                        <span className="font-semibold tabular-nums">
                          {b.rawScore.toFixed(1)}
                        </span>{" "}
                        → Overall Level{" "}
                        <span className="font-semibold tabular-nums">{stats.overallLevel}</span>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Balanced growth across all 10 categories raises this fastest.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <span className="flex items-center gap-1.5">
                  <Zap className="size-4 text-primary" />
                  <span className="font-semibold tabular-nums">
                    {displayTotalXp.toLocaleString()}
                  </span>
                  <span className="text-muted-foreground">XP</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Flame className="size-4 text-warning" />
                  <span className="font-semibold tabular-nums">{state.profile.streak}</span>
                  <span className="text-muted-foreground">day streak</span>
                </span>
              </div>
            </div>
          </div>

          <div className="w-full min-w-48 sm:w-auto sm:flex-1 sm:max-w-xs">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Progress to Level {Math.min(stats.overallLevel + 1, 100)}</span>
              <span className="tabular-nums">{towardNext}%</span>
            </div>
            <Progress
              value={towardNext}
              className="mt-2 h-2.5"
              aria-label="Progress toward next overall level"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
