import type { AppState, DashboardStats } from "@/types";
import { CATEGORY_MAP } from "@/data/categories";
import { SKILL_MAP } from "@/data/skills";
import { getStaleSkills, getXpByDay } from "@/lib/calculations";

/** Produces short natural-language observations about the user's progress. */
export function generateInsights(state: AppState, stats: DashboardStats): string[] {
  const insights: string[] = [];

  if (stats.strongestCategoryId && stats.weakestCategoryId) {
    const strongest = CATEGORY_MAP[stats.strongestCategoryId];
    const weakest = CATEGORY_MAP[stats.weakestCategoryId];
    if (stats.categoryStats[strongest.id].averageLevel > 1.05) {
      insights.push(
        `You are strongest in ${strongest.shortName}. ${weakest.shortName} has the most room to grow.`
      );
    }
  }

  if (stats.mostImprovedSkillId) {
    const skill = SKILL_MAP[stats.mostImprovedSkillId];
    if (skill) {
      insights.push(
        `${skill.name} is your most improved skill over the last 30 days — keep that momentum going.`
      );
    }
  }

  const weekXp = getXpByDay(state.activity, 7).reduce((sum, d) => sum + d.xp, 0);
  if (weekXp > 0) {
    insights.push(`You've earned ${weekXp.toLocaleString()} XP in the last 7 days.`);
  } else if (state.onboardingComplete) {
    insights.push(
      "No XP earned this week yet. A single daily challenge is an easy way to restart."
    );
  }

  if (state.profile.streak >= 3) {
    insights.push(
      `You're on a ${state.profile.streak}-day streak. ${
        state.profile.streak >= state.profile.longestStreak
          ? "That's your personal best!"
          : `Your record is ${state.profile.longestStreak} days.`
      }`
    );
  }

  const stale = getStaleSkills(state.skillProgress, 14, 3);
  if (stale.length > 0) {
    const names = stale
      .map((id) => SKILL_MAP[id]?.name)
      .filter(Boolean)
      .slice(0, 2)
      .join(" and ");
    insights.push(`${names} ${stale.length === 1 ? "hasn't" : "haven't"} seen progress in over two weeks.`);
  }

  if (stats.masteredSkillsCount > 0) {
    insights.push(
      `You've fully mastered ${stats.masteredSkillsCount} ${
        stats.masteredSkillsCount === 1 ? "skill" : "skills"
      }. Consider mentoring someone else — it's the last step of true mastery.`
    );
  }

  if (insights.length === 0) {
    insights.push(
      "Your journey is just beginning. Complete a requirement in any skill to start building your picture."
    );
  }

  return insights.slice(0, 5);
}
