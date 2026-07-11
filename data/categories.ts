import type { SkillCategory, CategoryId } from "@/types";

export const CATEGORIES: SkillCategory[] = [
  {
    id: "physical-health",
    name: "Physical Health",
    shortName: "Physical",
    description: "Build a strong, resilient, and well-cared-for body.",
    icon: "Dumbbell",
    color: "chart-4",
  },
  {
    id: "mental-emotional",
    name: "Mental and Emotional Health",
    shortName: "Mind & Emotion",
    description: "Understand and regulate your inner world.",
    icon: "BrainCircuit",
    color: "chart-3",
  },
  {
    id: "communication",
    name: "Communication",
    shortName: "Communication",
    description: "Express ideas clearly and connect with anyone.",
    icon: "MessageCircle",
    color: "chart-2",
  },
  {
    id: "relationships",
    name: "Relationships and Social Skills",
    shortName: "Relationships",
    description: "Build trust, connection, and lasting bonds.",
    icon: "Users",
    color: "chart-5",
  },
  {
    id: "learning-thinking",
    name: "Learning and Thinking",
    shortName: "Learning",
    description: "Sharpen how you think, learn, and solve problems.",
    icon: "Lightbulb",
    color: "chart-1",
  },
  {
    id: "productivity",
    name: "Productivity and Discipline",
    shortName: "Productivity",
    description: "Get the right things done, consistently.",
    icon: "Target",
    color: "chart-2",
  },
  {
    id: "career",
    name: "Career and Professional Skills",
    shortName: "Career",
    description: "Grow your professional path and impact.",
    icon: "Briefcase",
    color: "chart-3",
  },
  {
    id: "financial",
    name: "Financial Skills",
    shortName: "Finance",
    description: "Take control of your money and your future.",
    icon: "PiggyBank",
    color: "chart-4",
  },
  {
    id: "technology",
    name: "Technology and Digital Skills",
    shortName: "Technology",
    description: "Navigate and build with modern technology.",
    icon: "Cpu",
    color: "chart-1",
  },
  {
    id: "practical-life",
    name: "Practical Life Skills",
    shortName: "Life Skills",
    description: "Master the everyday skills that keep life running.",
    icon: "Wrench",
    color: "chart-5",
  },
];

export const CATEGORY_MAP: Record<CategoryId, SkillCategory> = CATEGORIES.reduce(
  (acc, c) => {
    acc[c.id] = c;
    return acc;
  },
  {} as Record<CategoryId, SkillCategory>
);
