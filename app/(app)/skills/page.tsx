"use client";

import * as React from "react";
import { Search, LayoutGrid, List, Star, SearchX } from "lucide-react";

import type { CategoryId } from "@/types";
import { CATEGORIES } from "@/data/categories";
import { SKILLS } from "@/data/skills";
import { cn } from "@/lib/utils";
import { xpToNextLevel, MAX_SKILL_LEVEL } from "@/lib/skill-utils";
import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { SkillCard } from "@/components/skills/skill-card";
import { EmptyState } from "@/components/shared/empty-state";

type SortOption =
  | "name"
  | "highest-level"
  | "lowest-level"
  | "recently-updated"
  | "closest-to-level-up"
  | "category";

const SORT_LABELS: Record<SortOption, string> = {
  name: "Name (A–Z)",
  "highest-level": "Highest level",
  "lowest-level": "Lowest level",
  "recently-updated": "Recently updated",
  "closest-to-level-up": "Closest to leveling up",
  category: "Category",
};

export default function SkillsPage() {
  const { getProgress, stats } = useSkillMaxer();

  const [query, setQuery] = React.useState("");
  // This page only mounts after client hydration (OnboardingGuard), so
  // reading the URL directly is safe and avoids a Suspense boundary.
  const [categoryFilter, setCategoryFilter] = React.useState<CategoryId | "all">(() => {
    if (typeof window === "undefined") return "all";
    const param = new URLSearchParams(window.location.search).get("category");
    return CATEGORIES.some((c) => c.id === param) ? (param as CategoryId) : "all";
  });
  const [levelFilter, setLevelFilter] = React.useState<string>("all");
  const [sort, setSort] = React.useState<SortOption>("category");
  const [view, setView] = React.useState<"grid" | "list">("grid");
  const [favoritesOnly, setFavoritesOnly] = React.useState(false);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();

    const result = SKILLS.filter((skill) => {
      if (categoryFilter !== "all" && skill.categoryId !== categoryFilter) return false;
      const progress = getProgress(skill.id);
      if (favoritesOnly && !progress.favorite) return false;
      if (levelFilter !== "all") {
        const level = progress.currentLevel;
        if (levelFilter === "1-3" && (level < 1 || level > 3)) return false;
        if (levelFilter === "4-6" && (level < 4 || level > 6)) return false;
        if (levelFilter === "7-9" && (level < 7 || level > 9)) return false;
        if (levelFilter === "10" && level !== 10) return false;
      }
      if (q && !skill.name.toLowerCase().includes(q) && !skill.description.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });

    const categoryOrder = new Map(CATEGORIES.map((c, i) => [c.id, i]));

    result.sort((a, b) => {
      const pa = getProgress(a.id);
      const pb = getProgress(b.id);
      switch (sort) {
        case "name":
          return a.name.localeCompare(b.name);
        case "highest-level":
          return pb.currentLevel - pa.currentLevel || pb.xp - pa.xp;
        case "lowest-level":
          return pa.currentLevel - pb.currentLevel || pa.xp - pb.xp;
        case "recently-updated":
          return new Date(pb.lastUpdated).getTime() - new Date(pa.lastUpdated).getTime();
        case "closest-to-level-up": {
          const na = pa.currentLevel >= MAX_SKILL_LEVEL ? -1 : xpToNextLevel(pa.xp, pa.currentLevel).percent;
          const nb = pb.currentLevel >= MAX_SKILL_LEVEL ? -1 : xpToNextLevel(pb.xp, pb.currentLevel).percent;
          return nb - na;
        }
        case "category":
        default:
          return (
            (categoryOrder.get(a.categoryId) ?? 0) - (categoryOrder.get(b.categoryId) ?? 0) ||
            a.name.localeCompare(b.name)
          );
      }
    });

    return result;
  }, [query, categoryFilter, levelFilter, sort, favoritesOnly, getProgress]);

  const improvedPct = Math.round((stats.skillsImproved / SKILLS.length) * 100);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">All Skills</h1>
          <p className="mt-1 text-muted-foreground">
            {SKILLS.length} skills across {CATEGORIES.length} categories.
          </p>
        </div>
        <div className="w-full sm:w-64">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{stats.skillsImproved} of {SKILLS.length} improved</span>
            <span className="tabular-nums">{improvedPct}%</span>
          </div>
          <Progress value={improvedPct} className="mt-1.5 h-2" aria-label="Share of skills improved" />
        </div>
      </header>

      {/* Search & filters */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-56 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search skills…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
              aria-label="Search skills"
            />
          </div>

          <Select
            value={categoryFilter}
            onValueChange={(v) => setCategoryFilter(v as CategoryId | "all")}
          >
            <SelectTrigger className="w-44" aria-label="Filter by category">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {CATEGORIES.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.shortName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={levelFilter} onValueChange={setLevelFilter}>
            <SelectTrigger className="w-36" aria-label="Filter by level">
              <SelectValue placeholder="Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All levels</SelectItem>
              <SelectItem value="1-3">Level 1–3</SelectItem>
              <SelectItem value="4-6">Level 4–6</SelectItem>
              <SelectItem value="7-9">Level 7–9</SelectItem>
              <SelectItem value="10">Level 10</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sort} onValueChange={(v) => setSort(v as SortOption)}>
            <SelectTrigger className="w-52" aria-label="Sort skills">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
                <SelectItem key={key} value={key}>
                  {SORT_LABELS[key]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            variant={favoritesOnly ? "default" : "outline"}
            size="icon"
            onClick={() => setFavoritesOnly((f) => !f)}
            aria-pressed={favoritesOnly}
            aria-label="Show favorites only"
          >
            <Star className={cn("size-4", favoritesOnly && "fill-current")} />
          </Button>

          <div className="flex rounded-lg border border-border p-0.5" role="group" aria-label="View mode">
            <Button
              variant={view === "grid" ? "secondary" : "ghost"}
              size="icon-sm"
              onClick={() => setView("grid")}
              aria-pressed={view === "grid"}
              aria-label="Grid view"
            >
              <LayoutGrid className="size-4" />
            </Button>
            <Button
              variant={view === "list" ? "secondary" : "ghost"}
              size="icon-sm"
              onClick={() => setView("list")}
              aria-pressed={view === "list"}
              aria-label="List view"
            >
              <List className="size-4" />
            </Button>
          </div>
        </div>

        <p className="text-sm text-muted-foreground" aria-live="polite">
          Showing {filtered.length} of {SKILLS.length} skills
        </p>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No skills match"
          description="Try a different search term or clear your filters."
          action={
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setCategoryFilter("all");
                setLevelFilter("all");
                setFavoritesOnly(false);
              }}
            >
              Clear filters
            </Button>
          }
        />
      ) : view === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((skill) => (
            <SkillCard key={skill.id} skill={skill} layout="grid" />
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((skill) => (
            <SkillCard key={skill.id} skill={skill} layout="list" />
          ))}
        </div>
      )}
    </div>
  );
}
