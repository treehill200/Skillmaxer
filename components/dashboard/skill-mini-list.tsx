"use client";

import Link from "next/link";

import { SKILL_MAP } from "@/data/skills";
import { CATEGORY_MAP } from "@/data/categories";
import { xpToNextLevel } from "@/lib/skill-utils";
import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { SkillIcon } from "@/components/shared/skill-icon";

export function SkillMiniList({ skillIds }: { skillIds: string[] }) {
  const { getProgress } = useSkillMaxer();

  return (
    <ul className="space-y-1">
      {skillIds.map((id) => {
        const skill = SKILL_MAP[id];
        if (!skill) return null;
        const progress = getProgress(id);
        const next = xpToNextLevel(progress.xp, progress.currentLevel);
        return (
          <li key={id}>
            <Link
              href={`/skills/${id}`}
              className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <SkillIcon name={skill.icon} className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{skill.name}</span>
                <span className="flex items-center gap-2">
                  <Progress value={next.percent} className="h-1 max-w-24" aria-hidden="true" />
                  <span className="text-[11px] text-muted-foreground">
                    {CATEGORY_MAP[skill.categoryId].shortName}
                  </span>
                </span>
              </span>
              <Badge variant="secondary" className="shrink-0 tabular-nums">
                Lv {progress.currentLevel}
              </Badge>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
