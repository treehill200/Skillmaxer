import type { ActivityEntry, AppState, UserSkillProgress } from "@/types";
import { SKILL_MAP } from "@/data/skills";
import { levelFromXp } from "@/lib/skill-utils";
import { createEmptyState } from "@/lib/storage";
import { toDateKey } from "@/lib/calculations";
import { evaluateAchievements } from "@/lib/achievement-engine";

/**
 * Builds realistic demo progress for a skill by actually "completing"
 * its requirements/challenges in order until the target XP is reached.
 * This keeps XP totals, levels, and checked-off requirements consistent.
 */
function buildDemoProgress(
  skillId: string,
  targetXp: number,
  lastUpdatedDaysAgo: number,
  favorite = false
): UserSkillProgress {
  const skill = SKILL_MAP[skillId];
  const completedRequirementIds: string[] = [];
  const completedChallengeIds: string[] = [];
  let xp = 0;

  outer: for (const level of skill.levels) {
    for (const req of level.requirements) {
      if (xp >= targetXp) break outer;
      completedRequirementIds.push(req.id);
      xp += req.xpReward;
    }
    if (level.challenge && xp < targetXp) {
      completedChallengeIds.push(level.challenge.id);
      xp += level.challenge.xpReward;
    }
  }

  const lastUpdated = new Date();
  lastUpdated.setDate(lastUpdated.getDate() - lastUpdatedDaysAgo);

  return {
    skillId,
    currentLevel: levelFromXp(xp),
    xp,
    completedRequirementIds,
    completedChallengeIds,
    notes: "",
    lastUpdated: lastUpdated.toISOString(),
    favorite,
  };
}

function demoActivity(): ActivityEntry[] {
  const entries: Array<{
    daysAgo: number;
    hour: number;
    type: ActivityEntry["type"];
    skillId?: string;
    xpGained?: number;
    description: string;
  }> = [
    { daysAgo: 6, hour: 9, type: "requirement-completed", skillId: "reading", xpGained: 25, description: "Completed a requirement in Reading" },
    { daysAgo: 6, hour: 19, type: "level-up", skillId: "reading", description: "Reading reached Level 6" },
    { daysAgo: 5, hour: 8, type: "daily-challenge-completed", skillId: "focus", xpGained: 45, description: "Completed daily challenge: One deep focus block" },
    { daysAgo: 5, hour: 18, type: "requirement-completed", skillId: "time-management", xpGained: 50, description: "Completed a requirement in Time Management" },
    { daysAgo: 4, hour: 12, type: "requirement-completed", skillId: "coding", xpGained: 50, description: "Completed a requirement in Coding" },
    { daysAgo: 4, hour: 20, type: "challenge-completed", skillId: "cooking", xpGained: 80, description: "Completed challenge: Balanced Plate" },
    { daysAgo: 3, hour: 10, type: "requirement-completed", skillId: "public-speaking", xpGained: 25, description: "Completed a requirement in Public Speaking" },
    { daysAgo: 3, hour: 17, type: "level-up", skillId: "public-speaking", description: "Public Speaking reached Level 4" },
    { daysAgo: 2, hour: 9, type: "daily-challenge-completed", skillId: "reading", xpGained: 40, description: "Completed daily challenge: Read for 20 focused minutes" },
    { daysAgo: 2, hour: 14, type: "requirement-completed", skillId: "strength", xpGained: 25, description: "Completed a requirement in Strength" },
    { daysAgo: 1, hour: 8, type: "requirement-completed", skillId: "budgeting", xpGained: 25, description: "Completed a requirement in Budgeting" },
    { daysAgo: 1, hour: 19, type: "achievement-unlocked", xpGained: 100, description: "Unlocked achievement: Consistent" },
    { daysAgo: 0, hour: 9, type: "daily-challenge-completed", skillId: "mindfulness", xpGained: 40, description: "Completed daily challenge: 10 mindful minutes" },
    { daysAgo: 0, hour: 11, type: "requirement-completed", skillId: "coding", xpGained: 25, description: "Completed a requirement in Coding" },
  ];

  return entries.map((e, i) => {
    const d = new Date();
    d.setDate(d.getDate() - e.daysAgo);
    d.setHours(e.hour, 15 + i, 0, 0);
    return {
      id: `demo-activity-${i}`,
      timestamp: d.toISOString(),
      type: e.type,
      skillId: e.skillId,
      xpGained: e.xpGained,
      description: e.description,
    };
  });
}

export function createDemoState(name: string, goals: AppState["profile"]["goals"]): AppState {
  const state = createEmptyState();
  const joinDate = new Date();
  joinDate.setDate(joinDate.getDate() - 34);

  const progress: Record<string, UserSkillProgress> = {};
  const demoSkills: Array<[string, number, number, boolean?]> = [
    // [skillId, targetXp, lastUpdatedDaysAgo, favorite]
    ["public-speaking", 640, 3, true],
    ["time-management", 980, 5, true],
    ["cooking", 320, 4],
    ["coding", 620, 0, true],
    ["strength", 330, 2],
    ["budgeting", 160, 1],
    ["reading", 1450, 2],
    ["focus", 180, 5],
    ["mindfulness", 110, 0],
    ["conversation", 80, 8],
    ["self-awareness", 60, 10],
    ["sleep", 45, 12],
  ];

  for (const [skillId, xp, daysAgo, favorite] of demoSkills) {
    progress[skillId] = buildDemoProgress(skillId, xp, daysAgo, favorite ?? false);
  }

  const today = new Date();

  const demoState: AppState = {
    ...state,
    onboardingComplete: true,
    profile: {
      ...state.profile,
      name,
      goals,
      streak: 6,
      longestStreak: 9,
      lastActiveDate: toDateKey(today),
      joinDate: joinDate.toISOString(),
    },
    skillProgress: progress,
    activity: demoActivity(),
  };

  // Pre-unlock earned achievements with staggered past dates so the
  // collection doesn't read as "everything unlocked today".
  const evaluation = evaluateAchievements(demoState);
  let backdateDays = 20;
  for (const achievementProgress of Object.values(evaluation.achievements)) {
    if (achievementProgress.unlockedAt) {
      const d = new Date();
      d.setDate(d.getDate() - backdateDays);
      achievementProgress.unlockedAt = d.toISOString();
      backdateDays = Math.max(1, backdateDays - 4);
    }
  }
  demoState.achievements = evaluation.achievements;

  return demoState;
}
