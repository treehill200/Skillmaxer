"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Library,
  FolderKanban,
  TrendingUp,
  Trophy,
  User,
  Settings,
  Flame,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Logo } from "@/components/shared/logo";
import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { Progress } from "@/components/ui/progress";

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/skills", label: "All Skills", icon: Library },
  { href: "/categories", label: "Categories", icon: FolderKanban },
  { href: "/progress", label: "Progress", icon: TrendingUp },
  { href: "/achievements", label: "Achievements", icon: Trophy },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
] as const;

export function AppSidebar() {
  const pathname = usePathname();
  const { hydrated, state, stats, displayTotalXp } = useSkillMaxer();

  const nextLevelProgress = hydrated
    ? Math.round((stats.overallLevelBreakdown.rawScore % 1) * 100)
    : 0;

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border bg-card/40 backdrop-blur-xl lg:flex">
      <div className="flex h-16 items-center border-b border-border px-5">
        <Link
          href="/dashboard"
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Logo />
        </Link>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3 scrollbar-thin" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "bg-primary/12 text-primary"
                  : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
              )}
            >
              <item.icon
                className={cn(
                  "size-[18px] transition-colors",
                  active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                )}
              />
              {item.label}
              {active && (
                <span className="ml-auto size-1.5 rounded-full gradient-brand" aria-hidden="true" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-4">
        <div className="rounded-xl border border-border bg-secondary/40 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Overall Level</p>
              <p className="text-2xl font-bold tabular-nums">
                {hydrated ? stats.overallLevel : "–"}
              </p>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-warning/10 px-2.5 py-1 text-warning">
              <Flame className="size-3.5" />
              <span className="text-xs font-semibold tabular-nums">
                {hydrated ? state.profile.streak : 0}
              </span>
            </div>
          </div>
          <Progress
            value={nextLevelProgress}
            className="mt-3 h-1.5"
            aria-label="Progress toward next overall level"
          />
          <p className="mt-2 text-xs text-muted-foreground tabular-nums">
            {hydrated ? displayTotalXp.toLocaleString() : 0} XP total
          </p>
        </div>
      </div>
    </aside>
  );
}
