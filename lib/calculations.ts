import type {
  ActivityEntry,
  CategoryId,
  CategoryStats,
  DashboardStats,
  OverallLevelBreakdown,
  UserSkillProgress,
} from "@/types";
import { CATEGORIES } from "@/data/categories";
import { SKILLS, SKILL_MAP } from "@/data/skills";
import { MAX_SKILL_LEVEL } from "@/lib/skill-utils";

type ProgressMap = Record<string, UserSkillProgress>;

export function getTotalXp(progress: ProgressMap): number {
  return Object.values(progress).reduce((sum, p) => sum + p.xp, 0);
}

export function getAverageSkillLevel(progress: ProgressMap): number {
  const levels = SKILLS.map((s) => progress[s.id]?.currentLevel ?? 1);
  return levels.reduce((a, b) => a + b, 0) / levels.length;
}

export function getMasteredSkillsCount(progress: ProgressMap): number {
  return Object.values(progress).filter((p) => p.currentLevel >= MAX_SKILL_LEVEL).length;
}

export function getHighLevelSkillsCount(progress: ProgressMap, minLevel = 7): number {
  return Object.values(progress).filter((p) => p.currentLevel >= minLevel).length;
}

export function getCategoriesWithProgress(progress: ProgressMap): number {
  const touched = new Set<CategoryId>();
  for (const p of Object.values(progress)) {
    const skill = SKILL_MAP[p.skillId];
    if (skill && (p.xp > 0 || p.currentLevel > 1)) {
      touched.add(skill.categoryId);
    }
  }
  return touched.size;
}

export function getSkillsImprovedCount(progress: ProgressMap): number {
  return Object.values(progress).filter((p) => p.xp > 0 || p.currentLevel > 1).length;
}

export function getChallengesCompletedCount(progress: ProgressMap): number {
  return Object.values(progress).reduce(
    (sum, p) => sum + p.completedChallengeIds.length,
    0
  );
}

/**
 * Overall Level (1–100), computed from five weighted components.
 *
 * Each component is normalized to 0–1 and weighted:
 *   - Total XP (30 pts):        totalXp / 60,000  (≈ every skill halfway to max)
 *   - Average level (30 pts):   (avg − 1) / 9
 *   - Category spread (15 pts): categoriesWithProgress / 10
 *   - High-level skills (15):   skills at level 7+ / 30
 *   - Mastered skills (10):     skills at level 10 / 10
 *
 * The spread/high-level/mastery components mean a user can't reach a very
 * high Overall Level by maxing a single skill — balance is rewarded.
 */
export function calculateOverallLevel(progress: ProgressMap): OverallLevelBreakdown {
  const totalXp = getTotalXp(progress);
  const avgLevel = getAverageSkillLevel(progress);
  const categorySpread = getCategoriesWithProgress(progress);
  const highLevel = getHighLevelSkillsCount(progress);
  const mastered = getMasteredSkillsCount(progress);

  const totalXpScore = Math.min(1, totalXp / 60000) * 30;
  const averageLevelScore = Math.min(1, (avgLevel - 1) / 9) * 30;
  const categorySpreadScore = Math.min(1, categorySpread / 10) * 15;
  const highLevelSkillsScore = Math.min(1, highLevel / 30) * 15;
  const masteredSkillsScore = Math.min(1, mastered / 10) * 10;

  const rawScore =
    totalXpScore +
    averageLevelScore +
    categorySpreadScore +
    highLevelSkillsScore +
    masteredSkillsScore;

  const overallLevel = Math.max(1, Math.min(100, Math.round(rawScore)));

  return {
    overallLevel,
    totalXpScore,
    averageLevelScore,
    categorySpreadScore,
    highLevelSkillsScore,
    masteredSkillsScore,
    rawScore,
    maxScore: 100,
  };
}

export function getCategoryStats(progress: ProgressMap): Record<CategoryId, CategoryStats> {
  const result = {} as Record<CategoryId, CategoryStats>;

  for (const category of CATEGORIES) {
    const skills = SKILLS.filter((s) => s.categoryId === category.id);
    let totalLevel = 0;
    let totalXp = 0;
    let skillsAtMaxLevel = 0;
    let strongest: { id: string; level: number; xp: number } | null = null;
    let weakest: { id: string; level: number; xp: number } | null = null;

    for (const skill of skills) {
      const p = progress[skill.id];
      const level = p?.currentLevel ?? 1;
      const xp = p?.xp ?? 0;
      totalLevel += level;
      totalXp += xp;
      if (level >= MAX_SKILL_LEVEL) skillsAtMaxLevel++;

      if (!strongest || level > strongest.level || (level === strongest.level && xp > strongest.xp)) {
        strongest = { id: skill.id, level, xp };
      }
      if (!weakest || level < weakest.level || (level === weakest.level && xp < weakest.xp)) {
        weakest = { id: skill.id, level, xp };
      }
    }

    result[category.id] = {
      categoryId: category.id,
      averageLevel: totalLevel / skills.length,
      totalXp,
      skillsAtMaxLevel,
      strongestSkillId: strongest?.id ?? null,
      weakestSkillId: weakest?.id ?? null,
    };
  }

  return result;
}

export function getStrongestSkills(progress: ProgressMap, count = 5): string[] {
  return [...SKILLS]
    .map((s) => ({
      id: s.id,
      level: progress[s.id]?.currentLevel ?? 1,
      xp: progress[s.id]?.xp ?? 0,
    }))
    .sort((a, b) => b.level - a.level || b.xp - a.xp)
    .slice(0, count)
    .map((s) => s.id);
}

/** Lowest-level skills, preferring ones the user has never touched. */
export function getWeakestSkills(progress: ProgressMap, count = 5): string[] {
  return [...SKILLS]
    .map((s) => ({
      id: s.id,
      level: progress[s.id]?.currentLevel ?? 1,
      xp: progress[s.id]?.xp ?? 0,
    }))
    .sort((a, b) => a.level - b.level || a.xp - b.xp)
    .slice(0, count)
    .map((s) => s.id);
}

export function getMostImprovedSkill(activity: ActivityEntry[], days = 30): string | null {
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  const xpBySkill = new Map<string, number>();

  for (const entry of activity) {
    if (!entry.skillId || !entry.xpGained) continue;
    if (new Date(entry.timestamp).getTime() < cutoff) continue;
    xpBySkill.set(entry.skillId, (xpBySkill.get(entry.skillId) ?? 0) + entry.xpGained);
  }

  let best: string | null = null;
  let bestXp = 0;
  for (const [skillId, xp] of xpBySkill) {
    if (xp > bestXp) {
      best = skillId;
      bestXp = xp;
    }
  }
  return best;
}

export function getRecentlyImprovedSkills(activity: ActivityEntry[], count = 5): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const entry of [...activity].reverse()) {
    if (!entry.skillId || seen.has(entry.skillId)) continue;
    if (entry.type === "requirement-completed" || entry.type === "level-up" || entry.type === "challenge-completed" || entry.type === "daily-challenge-completed") {
      seen.add(entry.skillId);
      result.push(entry.skillId);
      if (result.length >= count) break;
    }
  }
  return result;
}

export function getStaleSkills(progress: ProgressMap, days = 14, count = 5): string[] {
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  return Object.values(progress)
    .filter((p) => (p.xp > 0 || p.currentLevel > 1) && new Date(p.lastUpdated).getTime() < cutoff)
    .sort((a, b) => new Date(a.lastUpdated).getTime() - new Date(b.lastUpdated).getTime())
    .slice(0, count)
    .map((p) => p.skillId);
}

export function getSkillLevelDistribution(progress: ProgressMap): number[] {
  const dist = Array.from({ length: MAX_SKILL_LEVEL }, () => 0);
  for (const skill of SKILLS) {
    const level = progress[skill.id]?.currentLevel ?? 1;
    dist[level - 1]++;
  }
  return dist;
}

export function getXpByDay(activity: ActivityEntry[], days = 7): Array<{ date: string; xp: number }> {
  const result: Array<{ date: string; xp: number }> = [];
  const today = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = toDateKey(d);
    result.push({ date: key, xp: 0 });
  }

  const byDate = new Map(result.map((r) => [r.date, r]));
  for (const entry of activity) {
    if (!entry.xpGained) continue;
    const key = toDateKey(new Date(entry.timestamp));
    const bucket = byDate.get(key);
    if (bucket) bucket.xp += entry.xpGained;
  }

  return result;
}

export function computeDashboardStats(
  progress: ProgressMap,
  activity: ActivityEntry[]
): DashboardStats {
  const categoryStats = getCategoryStats(progress);
  const breakdown = calculateOverallLevel(progress);

  let strongestCategoryId: CategoryId | null = null;
  let weakestCategoryId: CategoryId | null = null;
  let maxAvg = -1;
  let minAvg = Number.MAX_VALUE;
  for (const category of CATEGORIES) {
    const stats = categoryStats[category.id];
    if (stats.averageLevel > maxAvg) {
      maxAvg = stats.averageLevel;
      strongestCategoryId = category.id;
    }
    if (stats.averageLevel < minAvg) {
      minAvg = stats.averageLevel;
      weakestCategoryId = category.id;
    }
  }

  return {
    overallLevel: breakdown.overallLevel,
    overallLevelBreakdown: breakdown,
    totalXp: getTotalXp(progress),
    averageSkillLevel: getAverageSkillLevel(progress),
    skillsImproved: getSkillsImprovedCount(progress),
    challengesCompleted: getChallengesCompletedCount(progress),
    masteredSkillsCount: getMasteredSkillsCount(progress),
    strongestSkillIds: getStrongestSkills(progress),
    weakestSkillIds: getWeakestSkills(progress),
    mostImprovedSkillId: getMostImprovedSkill(activity),
    strongestCategoryId,
    weakestCategoryId,
    categoryStats,
  };
}

export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Days between two yyyy-mm-dd keys (b - a). */
export function daysBetween(a: string, b: string): number {
  const da = new Date(`${a}T00:00:00`);
  const db = new Date(`${b}T00:00:00`);
  return Math.round((db.getTime() - da.getTime()) / (24 * 60 * 60 * 1000));
}
