"use client";

import type { ActivityEntry } from "@/types";
import { cn } from "@/lib/utils";
import { toDateKey } from "@/lib/calculations";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

/** GitHub-style 12-week activity heat strip based on XP earned per day. */
export function StreakCalendar({ activity }: { activity: ActivityEntry[] }) {
  const xpByDay = new Map<string, number>();
  for (const entry of activity) {
    if (!entry.xpGained) continue;
    const key = toDateKey(new Date(entry.timestamp));
    xpByDay.set(key, (xpByDay.get(key) ?? 0) + entry.xpGained);
  }

  const weeks: Array<Array<{ date: string; xp: number }>> = [];
  const today = new Date();
  // Start from the Sunday 11 weeks back so columns align to weeks.
  const start = new Date(today);
  start.setDate(start.getDate() - 76 - start.getDay());

  for (let w = 0; w < 12; w++) {
    const week: Array<{ date: string; xp: number }> = [];
    for (let d = 0; d < 7; d++) {
      const day = new Date(start);
      day.setDate(start.getDate() + w * 7 + d);
      if (day > today) break;
      const key = toDateKey(day);
      week.push({ date: key, xp: xpByDay.get(key) ?? 0 });
    }
    weeks.push(week);
  }

  const intensity = (xp: number) => {
    if (xp === 0) return "bg-secondary/70";
    if (xp < 40) return "bg-primary/30";
    if (xp < 100) return "bg-primary/55";
    if (xp < 200) return "bg-primary/80";
    return "bg-primary";
  };

  return (
    <div>
      <div
        className="flex gap-1 overflow-x-auto pb-1 scrollbar-thin"
        role="img"
        aria-label="Daily activity over the last 12 weeks"
      >
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((day) => (
              <Tooltip key={day.date}>
                <TooltipTrigger asChild>
                  <span
                    className={cn("size-3.5 rounded-[4px]", intensity(day.xp))}
                    tabIndex={-1}
                  />
                </TooltipTrigger>
                <TooltipContent>
                  {new Date(`${day.date}T00:00:00`).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                  })}
                  {" · "}
                  {day.xp > 0 ? `${day.xp} XP` : "No activity"}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
        <span>Less</span>
        <span className="size-3 rounded-[4px] bg-secondary/70" />
        <span className="size-3 rounded-[4px] bg-primary/30" />
        <span className="size-3 rounded-[4px] bg-primary/55" />
        <span className="size-3 rounded-[4px] bg-primary/80" />
        <span className="size-3 rounded-[4px] bg-primary" />
        <span>More</span>
      </div>
    </div>
  );
}
