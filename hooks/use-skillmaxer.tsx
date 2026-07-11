"use client";

import * as React from "react";
import { toast } from "sonner";
import type {
  AppState,
  CategoryId,
  DashboardStats,
  LifeGoal,
  UserSkillProgress,
} from "@/types";
import { SKILL_MAP, SKILLS } from "@/data/skills";
import { ACHIEVEMENT_MAP } from "@/data/achievements";
import {
  createEmptyState,
  loadState,
  saveState,
  clearState,
  exportStateAsJson,
  parseImportedState,
} from "@/lib/storage";
import { createDemoState } from "@/lib/demo-data";
import {
  levelFromXp,
  xpRequiredForLevel,
  MAX_SKILL_LEVEL,
} from "@/lib/skill-utils";
import {
  computeDashboardStats,
  getTotalXp,
  toDateKey,
  daysBetween,
} from "@/lib/calculations";
import { evaluateAchievements } from "@/lib/achievement-engine";
import {
  generateDailyChallenges,
  generateReplacementChallenge,
} from "@/lib/challenge-engine";
import { celebrateLevelUp, celebrateAchievement } from "@/lib/celebrations";

export type OnboardingMode = "demo" | "zero" | "assessment";

interface SkillMaxerContextValue {
  hydrated: boolean;
  state: AppState;
  stats: DashboardStats;
  achievementXp: number;
  /** Skill XP + achievement XP — the number shown across the UI. */
  displayTotalXp: number;
  getProgress: (skillId: string) => UserSkillProgress;
  completeOnboarding: (params: {
    name: string;
    goals: LifeGoal[];
    mode: OnboardingMode;
    ratings?: Partial<Record<CategoryId, number>>;
  }) => void;
  toggleRequirement: (skillId: string, requirementId: string) => void;
  toggleSkillChallenge: (skillId: string, challengeId: string) => void;
  updateNotes: (skillId: string, notes: string) => void;
  toggleFavorite: (skillId: string) => void;
  setSkillLevel: (skillId: string, level: number) => void;
  completeDailyChallenge: (challengeId: string) => void;
  skipDailyChallenge: (challengeId: string) => void;
  replaceDailyChallenge: (challengeId: string) => void;
  resetProgress: () => void;
  exportJson: () => string;
  importJson: (json: string) => boolean;
  setTheme: (theme: "dark" | "light") => void;
}

const SkillMaxerContext = React.createContext<SkillMaxerContextValue | null>(null);

function defaultProgress(skillId: string): UserSkillProgress {
  return {
    skillId,
    currentLevel: 1,
    xp: 0,
    completedRequirementIds: [],
    completedChallengeIds: [],
    notes: "",
    lastUpdated: new Date(0).toISOString(),
    favorite: false,
  };
}

/** Updates streak fields for "the user did something meaningful today". */
function touchStreak(state: AppState): AppState {
  const today = toDateKey(new Date());
  const last = state.profile.lastActiveDate;

  let streak = state.profile.streak;
  if (last === today) {
    // already counted today
  } else if (last && daysBetween(last, today) === 1) {
    streak += 1;
  } else {
    streak = 1;
  }

  return {
    ...state,
    profile: {
      ...state.profile,
      streak,
      longestStreak: Math.max(streak, state.profile.longestStreak),
      lastActiveDate: today,
    },
  };
}

function pushActivity(
  state: AppState,
  entry: Omit<AppState["activity"][number], "id" | "timestamp">
): AppState {
  const activity = [
    ...state.activity,
    {
      ...entry,
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      timestamp: new Date().toISOString(),
    },
  ];
  // Keep the log bounded so localStorage stays small.
  return { ...state, activity: activity.slice(-400) };
}

/**
 * Runs achievement evaluation and appends unlock activity; fires celebration
 * side effects. Pass silent=true during state initialization (onboarding,
 * import) so pre-earned achievements don't spam toasts and activity entries.
 */
function withAchievements(state: AppState, silent = false): AppState {
  const evaluation = evaluateAchievements(state);
  let next: AppState = { ...state, achievements: evaluation.achievements };

  if (silent) return next;

  for (const id of evaluation.newlyUnlocked) {
    const achievement = ACHIEVEMENT_MAP[id];
    next = pushActivity(next, {
      type: "achievement-unlocked",
      achievementId: id,
      xpGained: achievement.xpReward,
      description: `Unlocked achievement: ${achievement.name}`,
    });
    celebrateAchievement();
    toast(`Achievement unlocked: ${achievement.name}`, {
      description: `${achievement.description} (+${achievement.xpReward} XP)`,
      icon: "🏆",
      duration: 5000,
    });
  }

  return next;
}

function ensureTodaysChallenges(state: AppState): AppState {
  const today = toDateKey(new Date());
  if (state.dailyChallenges.length > 0 && state.dailyChallenges[0].date === today) {
    return state;
  }
  if (!state.onboardingComplete) return state;
  return {
    ...state,
    dailyChallenges: generateDailyChallenges(state),
  };
}

export function SkillMaxerProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<AppState>(createEmptyState);
  const [hydrated, setHydrated] = React.useState(false);

  // Hydrate from localStorage after mount. localStorage is unavailable during
  // SSR, so this one-time post-mount sync is intentional and cannot be lifted
  // into render without causing a server/client markup mismatch.
  React.useEffect(() => {
    const stored = loadState();
    if (stored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState(ensureTodaysChallenges(stored));
    }
    setHydrated(true);
  }, []);

  // Persist on every change after hydration.
  React.useEffect(() => {
    if (hydrated) saveState(state);
  }, [state, hydrated]);

  // Keep the html class in sync with the theme choice.
  React.useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    root.classList.toggle("dark", state.theme === "dark");
    root.style.colorScheme = state.theme;
  }, [state.theme, hydrated]);

  const getProgress = React.useCallback(
    (skillId: string): UserSkillProgress =>
      state.skillProgress[skillId] ?? defaultProgress(skillId),
    [state.skillProgress]
  );

  const completeOnboarding = React.useCallback<SkillMaxerContextValue["completeOnboarding"]>(
    ({ name, goals, mode, ratings }) => {
      setState(() => {
        let next: AppState;

        if (mode === "demo") {
          next = createDemoState(name, goals);
        } else {
          next = createEmptyState();
          next.onboardingComplete = true;
          next.profile = { ...next.profile, name, goals };

          if (mode === "assessment" && ratings) {
            const progress: Record<string, UserSkillProgress> = {};
            for (const skill of SKILLS) {
              const rating = ratings[skill.categoryId];
              if (!rating || rating <= 1) continue;
              const level = Math.min(Math.max(Math.round(rating), 1), 5);
              progress[skill.id] = {
                ...defaultProgress(skill.id),
                currentLevel: level,
                xp: xpRequiredForLevel(level),
                lastUpdated: new Date().toISOString(),
              };
            }
            next.skillProgress = progress;
          }
        }

        next = withAchievements(next, true);
        next = ensureTodaysChallenges(next);
        return next;
      });
    },
    []
  );

  const toggleRequirement = React.useCallback(
    (skillId: string, requirementId: string) => {
      setState((prev) => {
        const skill = SKILL_MAP[skillId];
        if (!skill) return prev;
        const requirement = skill.levels
          .flatMap((l) => l.requirements)
          .find((r) => r.id === requirementId);
        if (!requirement) return prev;

        const progress = prev.skillProgress[skillId] ?? defaultProgress(skillId);
        const completed = progress.completedRequirementIds.includes(requirementId);

        let xp: number;
        let completedIds: string[];
        if (completed) {
          xp = Math.max(0, progress.xp - requirement.xpReward);
          completedIds = progress.completedRequirementIds.filter((id) => id !== requirementId);
        } else {
          xp = progress.xp + requirement.xpReward;
          completedIds = [...progress.completedRequirementIds, requirementId];
        }

        const oldLevel = progress.currentLevel;
        const newLevel = levelFromXp(xp);

        let next: AppState = {
          ...prev,
          skillProgress: {
            ...prev.skillProgress,
            [skillId]: {
              ...progress,
              xp,
              currentLevel: newLevel,
              completedRequirementIds: completedIds,
              lastUpdated: new Date().toISOString(),
            },
          },
        };

        if (!completed) {
          next = touchStreak(next);
          next = pushActivity(next, {
            type: "requirement-completed",
            skillId,
            xpGained: requirement.xpReward,
            description: `Completed a requirement in ${skill.name}`,
          });
          toast.success(`+${requirement.xpReward} XP`, {
            description: requirement.text,
            duration: 2500,
          });
        }

        if (newLevel > oldLevel) {
          next = pushActivity(next, {
            type: "level-up",
            skillId,
            description: `${skill.name} reached Level ${newLevel}`,
          });
          celebrateLevelUp();
          toast(`Level up! ${skill.name} is now Level ${newLevel}`, {
            icon: "⬆️",
            duration: 5000,
          });
        }

        return withAchievements(next);
      });
    },
    []
  );

  const toggleSkillChallenge = React.useCallback(
    (skillId: string, challengeId: string) => {
      setState((prev) => {
        const skill = SKILL_MAP[skillId];
        if (!skill) return prev;
        const challenge = skill.levels
          .map((l) => l.challenge)
          .find((c) => c?.id === challengeId);
        if (!challenge) return prev;

        const progress = prev.skillProgress[skillId] ?? defaultProgress(skillId);
        const completed = progress.completedChallengeIds.includes(challengeId);

        let xp: number;
        let completedIds: string[];
        if (completed) {
          xp = Math.max(0, progress.xp - challenge.xpReward);
          completedIds = progress.completedChallengeIds.filter((id) => id !== challengeId);
        } else {
          xp = progress.xp + challenge.xpReward;
          completedIds = [...progress.completedChallengeIds, challengeId];
        }

        const oldLevel = progress.currentLevel;
        const newLevel = levelFromXp(xp);

        let next: AppState = {
          ...prev,
          skillProgress: {
            ...prev.skillProgress,
            [skillId]: {
              ...progress,
              xp,
              currentLevel: newLevel,
              completedChallengeIds: completedIds,
              lastUpdated: new Date().toISOString(),
            },
          },
        };

        if (!completed) {
          next = touchStreak(next);
          next = pushActivity(next, {
            type: "challenge-completed",
            skillId,
            xpGained: challenge.xpReward,
            description: `Completed challenge: ${challenge.title}`,
          });
          toast.success(`Challenge complete! +${challenge.xpReward} XP`, {
            description: challenge.title,
            duration: 3500,
          });
        }

        if (newLevel > oldLevel) {
          next = pushActivity(next, {
            type: "level-up",
            skillId,
            description: `${skill.name} reached Level ${newLevel}`,
          });
          celebrateLevelUp();
          toast(`Level up! ${skill.name} is now Level ${newLevel}`, {
            icon: "⬆️",
            duration: 5000,
          });
        }

        return withAchievements(next);
      });
    },
    []
  );

  const updateNotes = React.useCallback((skillId: string, notes: string) => {
    setState((prev) => {
      const progress = prev.skillProgress[skillId] ?? defaultProgress(skillId);
      return {
        ...prev,
        skillProgress: {
          ...prev.skillProgress,
          [skillId]: { ...progress, notes },
        },
      };
    });
  }, []);

  const toggleFavorite = React.useCallback((skillId: string) => {
    setState((prev) => {
      const progress = prev.skillProgress[skillId] ?? defaultProgress(skillId);
      return {
        ...prev,
        skillProgress: {
          ...prev.skillProgress,
          [skillId]: { ...progress, favorite: !progress.favorite },
        },
      };
    });
  }, []);

  const setSkillLevel = React.useCallback((skillId: string, level: number) => {
    setState((prev) => {
      const skill = SKILL_MAP[skillId];
      if (!skill) return prev;
      const clamped = Math.min(Math.max(Math.round(level), 1), MAX_SKILL_LEVEL);
      const progress = prev.skillProgress[skillId] ?? defaultProgress(skillId);
      if (clamped === progress.currentLevel) return prev;

      let next: AppState = {
        ...prev,
        skillProgress: {
          ...prev.skillProgress,
          [skillId]: {
            ...progress,
            currentLevel: clamped,
            // Snap XP to the new level's floor so level and XP stay consistent.
            xp: xpRequiredForLevel(clamped),
            lastUpdated: new Date().toISOString(),
          },
        },
      };

      next = pushActivity(next, {
        type: "manual-level-change",
        skillId,
        description: `Manually set ${skill.name} to Level ${clamped}`,
      });

      toast(`${skill.name} set to Level ${clamped}`, { duration: 3000 });
      return withAchievements(next);
    });
  }, []);

  const completeDailyChallenge = React.useCallback((challengeId: string) => {
    setState((prev) => {
      const challenge = prev.dailyChallenges.find((c) => c.id === challengeId);
      if (!challenge || challenge.status !== "active") return prev;
      const skill = SKILL_MAP[challenge.skillId];
      const progress = prev.skillProgress[challenge.skillId] ?? defaultProgress(challenge.skillId);

      const xp = progress.xp + challenge.xpReward;
      const oldLevel = progress.currentLevel;
      const newLevel = levelFromXp(xp);

      let next: AppState = {
        ...prev,
        dailyChallenges: prev.dailyChallenges.map((c) =>
          c.id === challengeId ? { ...c, status: "completed" as const } : c
        ),
        skillProgress: {
          ...prev.skillProgress,
          [challenge.skillId]: {
            ...progress,
            xp,
            currentLevel: newLevel,
            lastUpdated: new Date().toISOString(),
          },
        },
      };

      next = touchStreak(next);
      next = pushActivity(next, {
        type: "daily-challenge-completed",
        skillId: challenge.skillId,
        xpGained: challenge.xpReward,
        description: `Completed daily challenge: ${challenge.title}`,
      });
      toast.success(`Daily challenge complete! +${challenge.xpReward} XP`, {
        description: challenge.title,
        duration: 3500,
      });

      if (newLevel > oldLevel && skill) {
        next = pushActivity(next, {
          type: "level-up",
          skillId: skill.id,
          description: `${skill.name} reached Level ${newLevel}`,
        });
        celebrateLevelUp();
        toast(`Level up! ${skill.name} is now Level ${newLevel}`, {
          icon: "⬆️",
          duration: 5000,
        });
      }

      return withAchievements(next);
    });
  }, []);

  const skipDailyChallenge = React.useCallback((challengeId: string) => {
    setState((prev) => ({
      ...prev,
      dailyChallenges: prev.dailyChallenges.map((c) =>
        c.id === challengeId && c.status === "active"
          ? { ...c, status: "skipped" as const }
          : c
      ),
    }));
  }, []);

  const replaceDailyChallenge = React.useCallback((challengeId: string) => {
    setState((prev) => {
      const target = prev.dailyChallenges.find((c) => c.id === challengeId);
      if (!target || target.status !== "active") return prev;
      const replacement = generateReplacementChallenge(prev, prev.dailyChallenges);
      if (!replacement) {
        toast("No more challenges available today", { duration: 2500 });
        return prev;
      }
      return {
        ...prev,
        dailyChallenges: prev.dailyChallenges.map((c) =>
          c.id === challengeId ? replacement : c
        ),
      };
    });
  }, []);

  const resetProgress = React.useCallback(() => {
    clearState();
    setState(createEmptyState());
    toast("All progress has been reset", { duration: 3000 });
  }, []);

  const exportJson = React.useCallback(() => exportStateAsJson(state), [state]);

  const importJson = React.useCallback((json: string): boolean => {
    const parsed = parseImportedState(json);
    if (!parsed) return false;
    setState(ensureTodaysChallenges(parsed));
    toast.success("Progress imported successfully", { duration: 3000 });
    return true;
  }, []);

  const setTheme = React.useCallback((theme: "dark" | "light") => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const stats = React.useMemo(
    () => computeDashboardStats(state.skillProgress, state.activity),
    [state.skillProgress, state.activity]
  );

  const achievementXp = React.useMemo(
    () =>
      Object.values(state.achievements)
        .filter((a) => a.unlockedAt)
        .reduce((sum, a) => sum + (ACHIEVEMENT_MAP[a.achievementId]?.xpReward ?? 0), 0),
    [state.achievements]
  );

  const displayTotalXp = React.useMemo(
    () => getTotalXp(state.skillProgress) + achievementXp,
    [state.skillProgress, achievementXp]
  );

  const value = React.useMemo<SkillMaxerContextValue>(
    () => ({
      hydrated,
      state,
      stats,
      achievementXp,
      displayTotalXp,
      getProgress,
      completeOnboarding,
      toggleRequirement,
      toggleSkillChallenge,
      updateNotes,
      toggleFavorite,
      setSkillLevel,
      completeDailyChallenge,
      skipDailyChallenge,
      replaceDailyChallenge,
      resetProgress,
      exportJson,
      importJson,
      setTheme,
    }),
    [
      hydrated,
      state,
      stats,
      achievementXp,
      displayTotalXp,
      getProgress,
      completeOnboarding,
      toggleRequirement,
      toggleSkillChallenge,
      updateNotes,
      toggleFavorite,
      setSkillLevel,
      completeDailyChallenge,
      skipDailyChallenge,
      replaceDailyChallenge,
      resetProgress,
      exportJson,
      importJson,
      setTheme,
    ]
  );

  return (
    <SkillMaxerContext.Provider value={value}>
      {children}
    </SkillMaxerContext.Provider>
  );
}

export function useSkillMaxer(): SkillMaxerContextValue {
  const context = React.useContext(SkillMaxerContext);
  if (!context) {
    throw new Error("useSkillMaxer must be used within a SkillMaxerProvider");
  }
  return context;
}
