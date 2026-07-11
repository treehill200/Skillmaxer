import type {
  AppState,
  ChallengeTemplate,
  DailyChallengeInstance,
  LifeGoal,
  UserSkillProgress,
} from "@/types";
import { CHALLENGE_TEMPLATES } from "@/data/challenges";
import { SKILL_MAP } from "@/data/skills";
import { xpToNextLevel } from "@/lib/skill-utils";
import { toDateKey } from "@/lib/calculations";

type ProgressMap = Record<string, UserSkillProgress>;

/** Deterministic per-day pseudo-random, so the same day always produces the same picks. */
function seededRandom(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += h << 13;
    h ^= h >>> 7;
    h += h << 3;
    h ^= h >>> 17;
    h += h << 5;
    return ((h >>> 0) % 100000) / 100000;
  };
}

function scoreTemplate(
  template: ChallengeTemplate,
  goals: LifeGoal[],
  progress: ProgressMap,
  rand: () => number
): number {
  let score = rand() * 2; // base noise so picks vary day to day

  // Prefer challenges matching the user's chosen goals.
  if (template.relatedGoals?.some((g) => goals.includes(g))) score += 3;

  const p = progress[template.skillId];
  if (p) {
    // Prefer skills close to leveling up.
    const { percent } = xpToNextLevel(p.xp, p.currentLevel);
    if (percent >= 60 && p.currentLevel < 10) score += 2.5;

    // Prefer skills that have gone quiet.
    const daysSince =
      (Date.now() - new Date(p.lastUpdated).getTime()) / (24 * 60 * 60 * 1000);
    if (daysSince > 7) score += 1.5;
  } else {
    // Untouched skills get a small nudge to encourage exploration.
    score += 0.75;
  }

  return score;
}

export function generateDailyChallenges(
  state: Pick<AppState, "profile" | "skillProgress">,
  date = new Date(),
  excludeTemplateIds: string[] = []
): DailyChallengeInstance[] {
  const dateKey = toDateKey(date);
  const rand = seededRandom(`${dateKey}-${state.profile.name}`);

  const scored = CHALLENGE_TEMPLATES.filter(
    (t) => !excludeTemplateIds.includes(t.id)
  )
    .map((t) => ({
      template: t,
      score: scoreTemplate(t, state.profile.goals, state.skillProgress, rand),
    }))
    .sort((a, b) => b.score - a.score);

  // Avoid suggesting three challenges from the same category.
  const picked: ChallengeTemplate[] = [];
  const usedCategories = new Set<string>();
  for (const { template } of scored) {
    const category = SKILL_MAP[template.skillId]?.categoryId ?? "unknown";
    if (usedCategories.has(category) && picked.length < 2) continue;
    picked.push(template);
    usedCategories.add(category);
    if (picked.length === 3) break;
  }
  // Fill up if category filtering was too strict.
  for (const { template } of scored) {
    if (picked.length === 3) break;
    if (!picked.includes(template)) picked.push(template);
  }

  return picked.map((t) => ({
    id: `${dateKey}-${t.id}`,
    date: dateKey,
    skillId: t.skillId,
    title: t.title,
    description: t.description,
    xpReward: t.xpReward,
    status: "active",
  }));
}

/** Picks a single replacement challenge not already offered today. */
export function generateReplacementChallenge(
  state: Pick<AppState, "profile" | "skillProgress">,
  existing: DailyChallengeInstance[],
  date = new Date()
): DailyChallengeInstance | null {
  const dateKey = toDateKey(date);
  const usedTemplateIds = existing.map((c) => c.id.slice(dateKey.length + 1));
  const candidates = generateDailyChallenges(
    state,
    date,
    usedTemplateIds
  ).filter((c) => !existing.some((e) => e.id === c.id));
  return candidates[0] ?? null;
}
