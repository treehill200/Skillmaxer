import type { Skill, SkillLevel, SkillRequirement } from "@/types";

/** Cumulative XP required to reach each level, index 0 = level 1. */
export const XP_THRESHOLDS = [0, 100, 250, 500, 900, 1400, 2100, 3000, 4200, 5700] as const;

export const MAX_SKILL_LEVEL = 10;

export const LEVEL_TITLES = [
  "Beginner",
  "Learner",
  "Developing",
  "Capable",
  "Proficient",
  "Advanced",
  "Highly Skilled",
  "Expert",
  "Elite",
  "Master",
] as const;

export function xpRequiredForLevel(level: number): number {
  return XP_THRESHOLDS[Math.min(Math.max(level, 1), MAX_SKILL_LEVEL) - 1];
}

/** Given total XP earned in a skill, determine which level that XP places the user at. */
export function levelFromXp(xp: number): number {
  let level = 1;
  for (let i = 0; i < XP_THRESHOLDS.length; i++) {
    if (xp >= XP_THRESHOLDS[i]) level = i + 1;
  }
  return level;
}

export function xpToNextLevel(xp: number, currentLevel: number): { current: number; needed: number; percent: number } {
  if (currentLevel >= MAX_SKILL_LEVEL) {
    return { current: xp, needed: xp, percent: 100 };
  }
  const floor = XP_THRESHOLDS[currentLevel - 1];
  const ceil = XP_THRESHOLDS[currentLevel];
  const span = ceil - floor;
  const progress = xp - floor;
  return {
    current: progress,
    needed: span,
    percent: Math.min(100, Math.max(0, Math.round((progress / span) * 100))),
  };
}

// ---------------------------------------------------------------------------
// Generic level generator
//
// Used for skills that don't have hand-authored level data (data/custom-levels.ts).
// Produces a believable, skill-name-aware 10-level progression rather than
// literally identical text across skills.
// ---------------------------------------------------------------------------

const STAGE_COPY: Array<{
  practice: string;
  context: string;
  duration: string;
}> = [
  { practice: "learn the fundamentals of", context: "in a low-pressure setting", duration: "a single focused session" },
  { practice: "practice the basics of", context: "in everyday situations", duration: "several short sessions" },
  { practice: "build a consistent routine around", context: "with growing confidence", duration: "two consecutive weeks" },
  { practice: "apply", context: "to handle common situations independently", duration: "a full month" },
  { practice: "demonstrate dependable ability in", context: "across a variety of everyday situations", duration: "six consecutive weeks" },
  { practice: "apply", context: "to more complex or unfamiliar situations", duration: "two consecutive months" },
  { practice: "combine", context: "with related skills to solve harder problems", duration: "three consecutive months" },
  { practice: "handle high-stakes situations that require", context: "with composure and skill", duration: "four consecutive months" },
  { practice: "mentor someone else in", context: "while continuing to refine your own approach", duration: "six consecutive months" },
  { practice: "demonstrate consistent mastery of", context: "across every situation you encounter", duration: "a full year" },
];

function toRequirement(
  skillId: string,
  level: number,
  index: number,
  text: string,
  xpReward: number,
  repeatable = false
): SkillRequirement {
  return {
    id: `${skillId}-l${level}-r${index}`,
    text,
    xpReward,
    repeatable,
  };
}

export function generateLevels(skill: { id: string; name: string }): SkillLevel[] {
  const nameLower = skill.name.charAt(0).toLowerCase() + skill.name.slice(1);

  return Array.from({ length: MAX_SKILL_LEVEL }, (_, i) => {
    const level = i + 1;
    const stage = STAGE_COPY[i];
    const title = LEVEL_TITLES[i];

    const requirements: SkillRequirement[] = [
      toRequirement(
        skill.id,
        level,
        1,
        `Set aside ${stage.duration} to ${stage.practice} ${nameLower}.`,
        10
      ),
      toRequirement(
        skill.id,
        level,
        2,
        `Apply ${nameLower} ${stage.context}.`,
        25
      ),
      toRequirement(
        skill.id,
        level,
        3,
        `Reflect on your progress in ${nameLower} and write down one concrete improvement.`,
        10
      ),
      toRequirement(
        skill.id,
        level,
        4,
        level < 5
          ? `Ask someone you trust for honest feedback on your ${nameLower}.`
          : `Track a measurable outcome that shows your ${nameLower} has improved.`,
        25
      ),
    ];

    if (level >= 4) {
      requirements.push(
        toRequirement(
          skill.id,
          level,
          5,
          `Complete a noticeably harder ${nameLower} task than you could at the previous level.`,
          50
        )
      );
    }

    const challenge =
      level % 2 === 1
        ? {
            id: `${skill.id}-l${level}-c`,
            title: `${title} challenge: ${skill.name}`,
            description: `Push yourself with a real-world ${nameLower} challenge appropriate for level ${level}.`,
            xpReward: 75 + level * 8,
          }
        : undefined;

    return {
      level,
      title,
      description: `${title} ${skill.name}: ${stage.practice[0].toUpperCase()}${stage.practice.slice(1)} ${nameLower} ${stage.context}.`,
      xpRequired: XP_THRESHOLDS[i],
      requirements,
      challenge,
    } satisfies SkillLevel;
  });
}

/**
 * Rescales each level's requirement XP so that completing all of a level's
 * requirements always covers the XP gap to the next level. Authored values
 * define the *relative* size of each requirement; this keeps the guarantee
 * "finish the level's requirements → level up" true for every skill while
 * the optional challenge stays pure bonus XP.
 */
function rescaleLevels(levels: SkillLevel[]): SkillLevel[] {
  return levels.map((level, i) => {
    const gap =
      i < XP_THRESHOLDS.length - 1
        ? XP_THRESHOLDS[i + 1] - XP_THRESHOLDS[i]
        : XP_THRESHOLDS[9] - XP_THRESHOLDS[8];
    const reqSum = level.requirements.reduce((s, r) => s + r.xpReward, 0);
    if (reqSum <= 0) return level;
    const scale = gap / reqSum;

    return {
      ...level,
      requirements: level.requirements.map((r) => ({
        ...r,
        // Round up to a multiple of 5 so the sum always clears the gap.
        xpReward: Math.ceil((r.xpReward * scale) / 5) * 5,
      })),
    };
  });
}

export function buildSkillLevels(
  skill: { id: string; name: string },
  custom?: SkillLevel[]
): SkillLevel[] {
  return rescaleLevels(custom ?? generateLevels(skill));
}

export function levelStatusForIndex(
  levelNumber: number,
  currentLevel: number
): "locked" | "active" | "completed" {
  if (levelNumber < currentLevel) return "completed";
  if (levelNumber === currentLevel) return "active";
  return "locked";
}

export function getSkillById(skills: Skill[], skillId: string): Skill | undefined {
  return skills.find((s) => s.id === skillId);
}
