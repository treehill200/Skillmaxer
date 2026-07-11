import type { AppState } from "@/types";

const STORAGE_KEY = "skillmaxer-state-v1";
export const STATE_VERSION = 1;

export function createEmptyState(): AppState {
  return {
    version: STATE_VERSION,
    onboardingComplete: false,
    profile: {
      name: "",
      goals: [],
      totalXp: 0,
      overallLevel: 1,
      streak: 0,
      longestStreak: 0,
      lastActiveDate: null,
      joinDate: new Date().toISOString(),
    },
    skillProgress: {},
    achievements: {},
    activity: [],
    dailyChallenges: [],
    theme: "dark",
  };
}

export function loadState(): AppState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AppState;
    if (typeof parsed !== "object" || parsed === null) return null;
    if (parsed.version !== STATE_VERSION) {
      // Future migrations would run here; for v1 just accept or reset.
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveState(state: AppState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable — fail silently rather than crash the app.
  }
}

export function clearState(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

export function exportStateAsJson(state: AppState): string {
  return JSON.stringify(state, null, 2);
}

export function parseImportedState(json: string): AppState | null {
  try {
    const parsed = JSON.parse(json) as AppState;
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      typeof parsed.profile !== "object" ||
      typeof parsed.skillProgress !== "object" ||
      !Array.isArray(parsed.activity)
    ) {
      return null;
    }
    return { ...createEmptyState(), ...parsed, version: STATE_VERSION };
  } catch {
    return null;
  }
}
