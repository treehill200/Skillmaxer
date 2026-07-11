/**
 * Core domain types for SkillMaxer.
 * Shaped so the same models could later be persisted to Supabase/Postgres
 * instead of localStorage without changing consumer code.
 */

// ---------------------------------------------------------------------------
// Categories & Skills (static content, defined in /data)
// ---------------------------------------------------------------------------

export type CategoryId =
  | "physical-health"
  | "mental-emotional"
  | "communication"
  | "relationships"
  | "learning-thinking"
  | "productivity"
  | "career"
  | "financial"
  | "technology"
  | "practical-life";

export interface SkillCategory {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  /** lucide-react icon component name, e.g. "Dumbbell" */
  icon: string;
  /** tailwind-safe accent color token used for gradients/rings for this category */
  color: string;
}

export interface SkillRequirement {
  id: string;
  text: string;
  xpReward: number;
  /** If true, can be completed multiple times (each completion re-awards XP) */
  repeatable?: boolean;
}

export interface SkillChallenge {
  id: string;
  title: string;
  description: string;
  xpReward: number;
}

export type LevelStatus = "locked" | "active" | "completed";

export interface SkillLevel {
  level: number; // 1-10
  title: string; // universal level name, e.g. "Beginner"
  description: string;
  /** Total cumulative XP required to reach this level */
  xpRequired: number;
  requirements: SkillRequirement[];
  challenge?: SkillChallenge;
}

export interface Skill {
  id: string;
  name: string;
  categoryId: CategoryId;
  description: string;
  /** lucide-react icon component name */
  icon: string;
  levels: SkillLevel[]; // always length 10
  relatedSkillIds?: string[];
}

// ---------------------------------------------------------------------------
// User progress (persisted)
// ---------------------------------------------------------------------------

export interface UserSkillProgress {
  skillId: string;
  currentLevel: number; // 1-10
  xp: number; // total XP earned within this skill
  completedRequirementIds: string[];
  completedChallengeIds: string[];
  notes: string;
  lastUpdated: string; // ISO date
  favorite: boolean;
}

export const LIFE_GOALS = [
  "Improve health",
  "Become more productive",
  "Build confidence",
  "Learn faster",
  "Improve relationships",
  "Become financially responsible",
  "Advance my career",
  "Become more creative",
  "Improve practical life skills",
  "Build stronger discipline",
] as const;

export type LifeGoal = (typeof LIFE_GOALS)[number];

export interface UserProfile {
  name: string;
  goals: LifeGoal[];
  totalXp: number;
  overallLevel: number;
  streak: number;
  longestStreak: number;
  lastActiveDate: string | null; // ISO date (yyyy-mm-dd)
  joinDate: string; // ISO date
}

export interface ActivityEntry {
  id: string;
  timestamp: string; // ISO
  type:
    | "requirement-completed"
    | "challenge-completed"
    | "level-up"
    | "achievement-unlocked"
    | "daily-challenge-completed"
    | "manual-level-change"
    | "skill-favorited";
  skillId?: string;
  achievementId?: string;
  xpGained?: number;
  description: string;
}

export interface AchievementProgress {
  achievementId: string;
  unlockedAt: string | null; // ISO date, null = locked
  /** 0-1 progress toward unlocking, used for progress bars on locked achievements */
  progress: number;
}

export interface DailyChallengeInstance {
  id: string;
  date: string; // ISO date (yyyy-mm-dd) it was generated for
  skillId: string;
  title: string;
  description: string;
  xpReward: number;
  status: "active" | "completed" | "skipped";
}

export interface StreakDay {
  date: string; // yyyy-mm-dd
  active: boolean;
}

/**
 * The single object persisted to localStorage.
 */
export interface AppState {
  version: number;
  onboardingComplete: boolean;
  profile: UserProfile;
  skillProgress: Record<string, UserSkillProgress>;
  achievements: Record<string, AchievementProgress>;
  activity: ActivityEntry[];
  dailyChallenges: DailyChallengeInstance[];
  theme: "dark" | "light";
}

// ---------------------------------------------------------------------------
// Achievements (static content, defined in /data)
// ---------------------------------------------------------------------------

export type AchievementCriteriaType =
  | "skills-improved-count"
  | "any-skill-level"
  | "skills-at-level-count"
  | "skill-mastered-count"
  | "streak-days"
  | "total-xp"
  | "categories-opened"
  | "overall-level";

export interface AchievementCriteria {
  type: AchievementCriteriaType;
  threshold: number;
  /** Only used by "skills-at-level-count": the level skills must reach to count. */
  level?: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  xpReward: number;
  criteria: AchievementCriteria;
}

// ---------------------------------------------------------------------------
// Daily challenge templates (static content, defined in /data)
// ---------------------------------------------------------------------------

export interface ChallengeTemplate {
  id: string;
  skillId: string;
  title: string;
  description: string;
  xpReward: number;
  /** Life goals this challenge is most relevant to, for suggestion weighting */
  relatedGoals?: LifeGoal[];
}

// ---------------------------------------------------------------------------
// Derived / computed (not persisted, produced by lib/calculations.ts)
// ---------------------------------------------------------------------------

export interface CategoryStats {
  categoryId: CategoryId;
  averageLevel: number;
  totalXp: number;
  skillsAtMaxLevel: number;
  strongestSkillId: string | null;
  weakestSkillId: string | null;
}

export interface OverallLevelBreakdown {
  overallLevel: number;
  totalXpScore: number;
  averageLevelScore: number;
  categorySpreadScore: number;
  highLevelSkillsScore: number;
  masteredSkillsScore: number;
  rawScore: number;
  maxScore: number;
}

export interface DashboardStats {
  overallLevel: number;
  overallLevelBreakdown: OverallLevelBreakdown;
  totalXp: number;
  averageSkillLevel: number;
  skillsImproved: number;
  challengesCompleted: number;
  masteredSkillsCount: number;
  strongestSkillIds: string[];
  weakestSkillIds: string[];
  mostImprovedSkillId: string | null;
  strongestCategoryId: CategoryId | null;
  weakestCategoryId: CategoryId | null;
  categoryStats: Record<CategoryId, CategoryStats>;
}
