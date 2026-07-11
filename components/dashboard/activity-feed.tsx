"use client";

import Link from "next/link";
import {
  CheckCircle2,
  ArrowUpCircle,
  Trophy,
  Zap,
  Settings2,
  History,
} from "lucide-react";

import type { ActivityEntry } from "@/types";
import { SKILL_MAP } from "@/data/skills";
import { EmptyState } from "@/components/shared/empty-state";

function iconFor(type: ActivityEntry["type"]) {
  switch (type) {
    case "level-up":
      return { Icon: ArrowUpCircle, className: "bg-primary/12 text-primary" };
    case "achievement-unlocked":
      return { Icon: Trophy, className: "bg-warning/12 text-warning" };
    case "daily-challenge-completed":
    case "challenge-completed":
      return { Icon: Zap, className: "bg-chart-2/12 text-chart-2" };
    case "manual-level-change":
      return { Icon: Settings2, className: "bg-secondary text-muted-foreground" };
    default:
      return { Icon: CheckCircle2, className: "bg-success/12 text-success" };
  }
}

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function ActivityFeed({
  activity,
  limit = 8,
}: {
  activity: ActivityEntry[];
  limit?: number;
}) {
  const items = [...activity].reverse().slice(0, limit);

  if (items.length === 0) {
    return (
      <EmptyState
        icon={History}
        title="No activity yet"
        description="Complete a requirement or daily challenge and it will show up here."
      />
    );
  }

  return (
    <ol className="space-y-1">
      {items.map((entry) => {
        const { Icon, className } = iconFor(entry.type);
        const skill = entry.skillId ? SKILL_MAP[entry.skillId] : undefined;
        return (
          <li
            key={entry.id}
            className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-secondary/40"
          >
            <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${className}`}>
              <Icon className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm">
                {skill ? (
                  <Link
                    href={`/skills/${skill.id}`}
                    className="hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    {entry.description}
                  </Link>
                ) : (
                  entry.description
                )}
              </p>
              <p className="text-xs text-muted-foreground">{relativeTime(entry.timestamp)}</p>
            </div>
            {entry.xpGained ? (
              <span className="shrink-0 text-xs font-semibold text-primary tabular-nums">
                +{entry.xpGained} XP
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
