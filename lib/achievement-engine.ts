import type {
  AchievementProgress,
  AppState,
  UserSkillProgress,
} from "@/types";
import { ACHIEVEMENTS } from "@/data/achievements";
import {
  calculateOverallLevel,
  getCategoriesWithProgress,
  getMasteredSkillsCount,
  getSkillsImprovedCount,
  getTotalXp,
} from "@/lib/calculations";

type ProgressMap = Record<string, UserSkillProgress>;

function highestSkillLevel(progress: ProgressMap): number {
  return Object.values(progress).reduce(
    (max, p) => Math.max(max, p.currentLevel),
    1
  );
}

function skillsAtLevelCount(progress: ProgressMap, level: number): number {
  return Object.values(progress).filter((p) => p.currentLevel >= level).length;
}

/** Current raw value for an achievement's criteria. */
function criteriaValue(
  state: Pick<AppState, "skillProgress" | "profile">,
  type: string,
  level?: number
): number {
  const progress = state.skillProgress;
  switch (type) {
    case "skills-improved-count":
      return getSkillsImprovedCount(progress);
    case "any-skill-level":
      return highestSkillLevel(progress);
    case "skills-at-level-count":
      return skillsAtLevelCount(progress, level ?? 1);
    case "skill-mastered-count":
      return getMasteredSkillsCount(progress);
    case "streak-days":
      return Math.max(state.profile.streak, state.profile.longestStreak);
    case "total-xp":
      return getTotalXp(progress);
    case "categories-opened":
      return getCategoriesWithProgress(progress);
    case "overall-level":
      return calculateOverallLevel(progress).overallLevel;
    default:
      return 0;
  }
}

export interface AchievementEvaluation {
  achievements: Record<string, AchievementProgress>;
  newlyUnlocked: string[];
  xpAwarded: number;
}

/**
 * Re-evaluates every achievement against current state. Already-unlocked
 * achievements stay unlocked (and never re-award XP).
 */
export function evaluateAchievements(
  state: Pick<AppState, "skillProgress" | "profile" | "achievements">
): AchievementEvaluation {
  const result: Record<string, AchievementProgress> = {};
  const newlyUnlocked: string[] = [];
  let xpAwarded = 0;

  for (const achievement of ACHIEVEMENTS) {
    const existing = state.achievements[achievement.id];
    if (existing?.unlockedAt) {
      result[achievement.id] = existing;
      continue;
    }

    const value = criteriaValue(
      state,
      achievement.criteria.type,
      achievement.criteria.level
    );
    const progress = Math.min(1, value / achievement.criteria.threshold);
    const unlocked = value >= achievement.criteria.threshold;

    result[achievement.id] = {
      achievementId: achievement.id,
      unlockedAt: unlocked ? new Date().toISOString() : null,
      progress: unlocked ? 1 : progress,
    };

    if (unlocked) {
      newlyUnlocked.push(achievement.id);
      xpAwarded += achievement.xpReward;
    }
  }

  return { achievements: result, newlyUnlocked, xpAwarded };
}
