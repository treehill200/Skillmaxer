"use client";

import * as React from "react";
import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Crown, Star, History, StickyNote, SlidersHorizontal } from "lucide-react";

import { SKILL_MAP, getRelatedSkills } from "@/data/skills";
import { CATEGORY_MAP } from "@/data/categories";
import { cn } from "@/lib/utils";
import { xpToNextLevel, MAX_SKILL_LEVEL, LEVEL_TITLES } from "@/lib/skill-utils";
import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SkillIcon } from "@/components/shared/skill-icon";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { LevelRoadmap } from "@/components/skills/level-roadmap";
import { SkillMiniList } from "@/components/dashboard/skill-mini-list";
import { EmptyState } from "@/components/shared/empty-state";

export default function SkillDetailPage({
  params,
}: {
  params: Promise<{ skillId: string }>;
}) {
  const { skillId } = use(params);
  const skill = SKILL_MAP[skillId];

  const { getProgress, updateNotes, toggleFavorite, setSkillLevel } = useSkillMaxer();

  const progress = getProgress(skillId);
  const [notes, setNotes] = React.useState(progress.notes);
  const [pendingLevel, setPendingLevel] = React.useState<number | null>(null);

  // Debounced notes persistence.
  React.useEffect(() => {
    if (notes === progress.notes) return;
    const t = setTimeout(() => updateNotes(skillId, notes), 600);
    return () => clearTimeout(t);
  }, [notes, progress.notes, skillId, updateNotes]);

  if (!skill) notFound();

  const category = CATEGORY_MAP[skill.categoryId];
  const next = xpToNextLevel(progress.xp, progress.currentLevel);
  const maxed = progress.currentLevel >= MAX_SKILL_LEVEL;
  const related = getRelatedSkills(skillId);

  const completedChallenges = skill.levels
    .filter(
      (l) => l.challenge && progress.completedChallengeIds.includes(l.challenge.id)
    )
    .map((l) => ({ level: l.level, challenge: l.challenge! }));

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm" className="-ml-2 text-muted-foreground">
        <Link href="/skills">
          <ArrowLeft className="size-4" />
          All skills
        </Link>
      </Button>

      {/* Header */}
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <SkillIcon name={skill.icon} className="size-7" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{skill.name}</h1>
              {maxed && (
                <Badge variant="warning" className="gap-1">
                  <Crown className="size-3.5" />
                  Mastered
                </Badge>
              )}
            </div>
            <Link
              href={`/categories#${category.id}`}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {category.name}
            </Link>
            <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">
              {skill.description}
            </p>
          </div>
        </div>
        <Button
          variant={progress.favorite ? "secondary" : "outline"}
          onClick={() => toggleFavorite(skillId)}
          aria-pressed={progress.favorite}
        >
          <Star className={cn("size-4", progress.favorite && "fill-warning text-warning")} />
          {progress.favorite ? "Favorited" : "Favorite"}
        </Button>
      </header>

      {/* Progress summary */}
      <Card className="py-0">
        <CardContent className="p-5 px-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="gradient-brand flex size-14 flex-col items-center justify-center rounded-xl text-white shadow-md shadow-primary/25">
                <span className="text-[9px] font-semibold uppercase tracking-wider opacity-80">
                  Level
                </span>
                <span className="text-xl font-extrabold leading-none tabular-nums">
                  {progress.currentLevel}
                </span>
              </div>
              <div>
                <p className="font-semibold">
                  {LEVEL_TITLES[progress.currentLevel - 1]}
                </p>
                <p className="text-sm text-muted-foreground tabular-nums">
                  {progress.xp.toLocaleString()} XP earned in this skill
                </p>
              </div>
            </div>
            <div className="w-full sm:w-72">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>
                  {maxed
                    ? "Maximum level reached"
                    : `${next.needed - next.current} XP to Level ${progress.currentLevel + 1}`}
                </span>
                <span className="tabular-nums">{next.percent}%</span>
              </div>
              <Progress
                value={next.percent}
                className="mt-2 h-2.5"
                aria-label={`Progress toward level ${Math.min(progress.currentLevel + 1, 10)}`}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Roadmap */}
        <div className="lg:col-span-2">
          <h2 className="mb-3 text-lg font-semibold">Level roadmap</h2>
          <LevelRoadmap skill={skill} />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <SlidersHorizontal className="size-4 text-primary" />
                Adjust level manually
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Already at a different level in real life? Set it here — XP snaps
                to the new level’s floor.
              </p>
              <Select
                value={String(progress.currentLevel)}
                onValueChange={(v) => {
                  const level = Number(v);
                  if (level !== progress.currentLevel) setPendingLevel(level);
                }}
              >
                <SelectTrigger className="mt-3 w-full" aria-label="Set skill level">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {skill.levels.map((l) => (
                    <SelectItem key={l.level} value={String(l.level)}>
                      Level {l.level} · {l.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <StickyNote className="size-4 text-primary" />
                Notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={`Your private notes about ${skill.name}…`}
                className="min-h-28"
                aria-label={`Notes for ${skill.name}`}
              />
              <p className="mt-2 text-xs text-muted-foreground">
                Saved automatically to this device.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <History className="size-4 text-primary" />
                Challenge history
              </CardTitle>
            </CardHeader>
            <CardContent>
              {completedChallenges.length > 0 ? (
                <ul className="space-y-2">
                  {completedChallenges.map(({ level, challenge }) => (
                    <li
                      key={challenge.id}
                      className="flex items-center justify-between gap-2 rounded-lg bg-success/5 px-3 py-2"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{challenge.title}</p>
                        <p className="text-xs text-muted-foreground">Level {level} challenge</p>
                      </div>
                      <span className="shrink-0 text-xs font-semibold text-success tabular-nums">
                        +{challenge.xpReward} XP
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState
                  icon={History}
                  title="No challenges yet"
                  description="Complete a level challenge and it will be recorded here."
                  className="py-8"
                />
              )}
            </CardContent>
          </Card>

          {related.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Related skills</CardTitle>
              </CardHeader>
              <CardContent>
                <SkillMiniList skillIds={related.map((s) => s.id)} />
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <ConfirmationDialog
        open={pendingLevel !== null}
        onOpenChange={(open) => !open && setPendingLevel(null)}
        title={`Set ${skill.name} to Level ${pendingLevel}?`}
        description={
          pendingLevel !== null && pendingLevel < progress.currentLevel
            ? `This lowers your level from ${progress.currentLevel} to ${pendingLevel} and adjusts XP down to match. Completed requirements stay checked.`
            : `This raises your level from ${progress.currentLevel} to ${pendingLevel} and adjusts XP up to match. Use it to reflect ability you already have.`
        }
        confirmLabel="Change level"
        onConfirm={() => {
          if (pendingLevel !== null) setSkillLevel(skillId, pendingLevel);
        }}
      />
    </div>
  );
}
