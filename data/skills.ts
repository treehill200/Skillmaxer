import type { Skill, CategoryId } from "@/types";
import { buildSkillLevels } from "@/lib/skill-utils";
import { CUSTOM_LEVELS } from "@/data/custom-levels";

interface SkillSeed {
  id: string;
  name: string;
  categoryId: CategoryId;
  description: string;
  icon: string;
}

const SKILL_SEEDS: SkillSeed[] = [
  // ------------------------------------------------------------- Physical Health
  { id: "strength", name: "Strength", categoryId: "physical-health", icon: "Dumbbell", description: "Build functional muscular strength through progressive training." },
  { id: "cardiovascular-endurance", name: "Cardiovascular Endurance", categoryId: "physical-health", icon: "HeartPulse", description: "Improve your heart and lungs' ability to sustain effort over time." },
  { id: "flexibility", name: "Flexibility", categoryId: "physical-health", icon: "StretchHorizontal", description: "Increase your range of motion through consistent stretching." },
  { id: "mobility", name: "Mobility", categoryId: "physical-health", icon: "Move", description: "Move your joints freely and pain-free through their full range." },
  { id: "nutrition", name: "Nutrition", categoryId: "physical-health", icon: "Apple", description: "Fuel your body with balanced, intentional eating habits." },
  { id: "sleep", name: "Sleep", categoryId: "physical-health", icon: "Moon", description: "Build consistent, high-quality rest that powers everything else." },
  { id: "personal-hygiene", name: "Personal Hygiene", categoryId: "physical-health", icon: "Droplet", description: "Maintain habits that keep you clean, healthy, and confident." },
  { id: "posture", name: "Posture", categoryId: "physical-health", icon: "PersonStanding", description: "Train alignment and body awareness to move and sit well." },
  { id: "injury-prevention", name: "Injury Prevention", categoryId: "physical-health", icon: "ShieldAlert", description: "Build habits and awareness that keep you training and moving safely." },
  { id: "physical-recovery", name: "Physical Recovery", categoryId: "physical-health", icon: "BatteryCharging", description: "Recover well between efforts so you can perform consistently." },

  // ------------------------------------------------------------- Mental & Emotional Health
  { id: "self-awareness", name: "Self-Awareness", categoryId: "mental-emotional", icon: "Brain", description: "Understand your own thoughts, emotions, and patterns clearly." },
  { id: "emotional-regulation", name: "Emotional Regulation", categoryId: "mental-emotional", icon: "HeartHandshake", description: "Manage strong emotions without being controlled by them." },
  { id: "stress-management", name: "Stress Management", categoryId: "mental-emotional", icon: "Waves", description: "Handle pressure without letting it overwhelm you." },
  { id: "resilience", name: "Resilience", categoryId: "mental-emotional", icon: "ShieldCheck", description: "Bounce back stronger from setbacks and hard times." },
  { id: "confidence", name: "Confidence", categoryId: "mental-emotional", icon: "Sparkles", description: "Trust your own ability and voice in the moments that matter." },
  { id: "patience", name: "Patience", categoryId: "mental-emotional", icon: "Hourglass", description: "Stay steady and composed while waiting or facing frustration." },
  { id: "mindfulness", name: "Mindfulness", categoryId: "mental-emotional", icon: "Feather", description: "Stay present and aware instead of running on autopilot." },
  { id: "positive-thinking", name: "Positive Thinking", categoryId: "mental-emotional", icon: "Smile", description: "Build a realistic, constructive outlook on challenges." },
  { id: "self-compassion", name: "Self-Compassion", categoryId: "mental-emotional", icon: "Heart", description: "Treat yourself with the same kindness you'd offer a friend." },
  { id: "adaptability", name: "Adaptability", categoryId: "mental-emotional", icon: "Repeat", description: "Adjust quickly and effectively when things don't go to plan." },

  // ------------------------------------------------------------- Communication
  { id: "public-speaking", name: "Public Speaking", categoryId: "communication", icon: "Mic", description: "Deliver clear, confident talks to any size audience." },
  { id: "active-listening", name: "Active Listening", categoryId: "communication", icon: "Ear", description: "Truly understand others by listening with full attention." },
  { id: "conversation", name: "Conversation", categoryId: "communication", icon: "MessageCircle", description: "Hold engaging, natural conversations with anyone." },
  { id: "writing", name: "Writing", categoryId: "communication", icon: "PenLine", description: "Express ideas clearly and persuasively in writing." },
  { id: "storytelling", name: "Storytelling", categoryId: "communication", icon: "BookOpenText", description: "Turn ideas and experiences into stories people remember." },
  { id: "persuasion", name: "Persuasion", categoryId: "communication", icon: "Megaphone", description: "Influence others through honest, compelling reasoning." },
  { id: "negotiation", name: "Negotiation", categoryId: "communication", icon: "Handshake", description: "Reach fair agreements that work for everyone involved." },
  { id: "conflict-resolution", name: "Conflict Resolution", categoryId: "communication", icon: "Scale", description: "Navigate disagreements toward real resolution." },
  { id: "body-language", name: "Body Language", categoryId: "communication", icon: "PersonStanding", description: "Read and use nonverbal cues to communicate more effectively." },
  { id: "giving-receiving-feedback", name: "Giving and Receiving Feedback", categoryId: "communication", icon: "MessageSquareText", description: "Deliver and accept feedback in ways that drive real growth." },

  // ------------------------------------------------------------- Relationships & Social Skills
  { id: "friendship", name: "Friendship", categoryId: "relationships", icon: "Users", description: "Build and maintain close, meaningful friendships." },
  { id: "family-relationships", name: "Family Relationships", categoryId: "relationships", icon: "Home", description: "Strengthen bonds and navigate dynamics within your family." },
  { id: "empathy", name: "Empathy", categoryId: "relationships", icon: "HeartHandshake", description: "Genuinely understand and share what others are feeling." },
  { id: "teamwork", name: "Teamwork", categoryId: "relationships", icon: "Users2", description: "Work effectively with others toward a shared goal." },
  { id: "leadership", name: "Leadership", categoryId: "relationships", icon: "Crown", description: "Guide, motivate, and support others toward success." },
  { id: "networking", name: "Networking", categoryId: "relationships", icon: "Network", description: "Build a genuine, mutually valuable professional network." },
  { id: "setting-boundaries", name: "Setting Boundaries", categoryId: "relationships", icon: "ShieldCheck", description: "Protect your time, energy, and wellbeing with clear limits." },
  { id: "trust-building", name: "Trust Building", categoryId: "relationships", icon: "KeyRound", description: "Earn and extend trust through consistent, honest behavior." },
  { id: "collaboration", name: "Collaboration", categoryId: "relationships", icon: "Share2", description: "Create better outcomes by working closely with others." },
  { id: "social-confidence", name: "Social Confidence", categoryId: "relationships", icon: "PartyPopper", description: "Feel at ease meeting people and navigating social settings." },

  // ------------------------------------------------------------- Learning & Thinking
  { id: "critical-thinking", name: "Critical Thinking", categoryId: "learning-thinking", icon: "Lightbulb", description: "Evaluate ideas and evidence clearly before drawing conclusions." },
  { id: "problem-solving", name: "Problem Solving", categoryId: "learning-thinking", icon: "Puzzle", description: "Break down and solve challenges methodically and creatively." },
  { id: "decision-making", name: "Decision Making", categoryId: "learning-thinking", icon: "GitBranch", description: "Make sound decisions confidently, even under uncertainty." },
  { id: "memory", name: "Memory", categoryId: "learning-thinking", icon: "BrainCircuit", description: "Retain and recall information more effectively." },
  { id: "focus", name: "Focus", categoryId: "learning-thinking", icon: "Crosshair", description: "Sustain deep attention on what matters most." },
  { id: "reading", name: "Reading", categoryId: "learning-thinking", icon: "BookOpen", description: "Read more, faster, and with better comprehension." },
  { id: "research", name: "Research", categoryId: "learning-thinking", icon: "Search", description: "Find, evaluate, and synthesize reliable information." },
  { id: "creativity", name: "Creativity", categoryId: "learning-thinking", icon: "Palette", description: "Generate original ideas and creative solutions." },
  { id: "curiosity", name: "Curiosity", categoryId: "learning-thinking", icon: "Compass", description: "Actively seek out new knowledge and ideas." },
  { id: "learning-how-to-learn", name: "Learning How to Learn", categoryId: "learning-thinking", icon: "GraduationCap", description: "Master the meta-skill of acquiring new skills faster." },

  // ------------------------------------------------------------- Productivity & Discipline
  { id: "time-management", name: "Time Management", categoryId: "productivity", icon: "Clock", description: "Use your time deliberately instead of losing it by accident." },
  { id: "goal-setting", name: "Goal Setting", categoryId: "productivity", icon: "Target", description: "Set clear, achievable goals and follow through on them." },
  { id: "habit-building", name: "Habit Building", categoryId: "productivity", icon: "Repeat", description: "Turn intentional actions into automatic, lasting habits." },
  { id: "organization", name: "Organization", categoryId: "productivity", icon: "FolderKanban", description: "Keep your space, tasks, and information under control." },
  { id: "prioritization", name: "Prioritization", categoryId: "productivity", icon: "ListOrdered", description: "Focus your effort on what actually matters most." },
  { id: "self-discipline", name: "Self-Discipline", categoryId: "productivity", icon: "Anchor", description: "Follow through on commitments even without motivation." },
  { id: "consistency", name: "Consistency", categoryId: "productivity", icon: "CalendarCheck", description: "Show up reliably, day after day, toward your goals." },
  { id: "procrastination-management", name: "Procrastination Management", categoryId: "productivity", icon: "TimerReset", description: "Start hard tasks sooner and follow through on them." },
  { id: "planning", name: "Planning", categoryId: "productivity", icon: "CalendarClock", description: "Map out the steps needed to reach your goals." },
  { id: "project-management", name: "Project Management", categoryId: "productivity", icon: "ClipboardList", description: "Plan, run, and deliver projects from start to finish." },

  // ------------------------------------------------------------- Career & Professional Skills
  { id: "resume-building", name: "Resume Building", categoryId: "career", icon: "FileText", description: "Present your experience clearly and compellingly on paper." },
  { id: "interviewing", name: "Interviewing", categoryId: "career", icon: "MessagesSquare", description: "Communicate your value confidently in interviews." },
  { id: "professional-communication", name: "Professional Communication", categoryId: "career", icon: "Mail", description: "Communicate clearly and appropriately in a work setting." },
  { id: "workplace-etiquette", name: "Workplace Etiquette", categoryId: "career", icon: "Building2", description: "Navigate workplace norms and relationships professionally." },
  { id: "career-planning", name: "Career Planning", categoryId: "career", icon: "Map", description: "Set direction and make intentional moves in your career." },
  { id: "entrepreneurship", name: "Entrepreneurship", categoryId: "career", icon: "Rocket", description: "Turn ideas into real, viable ventures." },
  { id: "sales", name: "Sales", categoryId: "career", icon: "TrendingUp", description: "Understand needs and guide people toward the right decision." },
  { id: "personal-branding", name: "Personal Branding", categoryId: "career", icon: "Fingerprint", description: "Present a clear, authentic professional identity." },
  { id: "strategic-thinking", name: "Strategic Thinking", categoryId: "career", icon: "Layers", description: "See the bigger picture and plan several moves ahead." },
  { id: "management", name: "Management", categoryId: "career", icon: "Users2", description: "Guide a team's people and work toward strong results." },

  // ------------------------------------------------------------- Financial Skills
  { id: "budgeting", name: "Budgeting", categoryId: "financial", icon: "Wallet", description: "Plan and control your spending with a clear budget." },
  { id: "saving", name: "Saving", categoryId: "financial", icon: "PiggyBank", description: "Build a financial cushion and reach savings goals." },
  { id: "investing", name: "Investing", categoryId: "financial", icon: "LineChart", description: "Grow your money intentionally over the long term." },
  { id: "understanding-credit", name: "Understanding Credit", categoryId: "financial", icon: "CreditCard", description: "Understand and manage your credit score and history." },
  { id: "managing-debt", name: "Managing Debt", categoryId: "financial", icon: "Banknote", description: "Pay down and manage debt strategically and confidently." },
  { id: "taxes", name: "Taxes", categoryId: "financial", icon: "Receipt", description: "Understand and confidently handle your own taxes." },
  { id: "financial-planning", name: "Financial Planning", categoryId: "financial", icon: "Calculator", description: "Plan for your long-term financial future intentionally." },
  { id: "smart-spending", name: "Smart Spending", categoryId: "financial", icon: "ShoppingCart", description: "Spend intentionally in line with your actual priorities." },
  { id: "income-growth", name: "Income Growth", categoryId: "financial", icon: "DollarSign", description: "Actively grow your income over time." },
  { id: "risk-management", name: "Risk Management", categoryId: "financial", icon: "ShieldAlert", description: "Protect yourself financially against major risks." },

  // ------------------------------------------------------------- Technology & Digital Skills
  { id: "computer-literacy", name: "Computer Literacy", categoryId: "technology", icon: "Monitor", description: "Navigate and use computers confidently and effectively." },
  { id: "online-safety", name: "Online Safety", categoryId: "technology", icon: "Lock", description: "Protect your privacy, data, and accounts online." },
  { id: "digital-organization", name: "Digital Organization", categoryId: "technology", icon: "FolderOpen", description: "Keep your digital files and information well organized." },
  { id: "artificial-intelligence-literacy", name: "Artificial Intelligence Literacy", categoryId: "technology", icon: "Bot", description: "Understand and use AI tools effectively and responsibly." },
  { id: "coding", name: "Coding", categoryId: "technology", icon: "Code2", description: "Write software to solve real problems." },
  { id: "data-analysis", name: "Data Analysis", categoryId: "technology", icon: "BarChart3", description: "Turn raw data into clear, useful insight." },
  { id: "graphic-design", name: "Graphic Design", categoryId: "technology", icon: "PenTool", description: "Create visually effective designs and layouts." },
  { id: "video-editing", name: "Video Editing", categoryId: "technology", icon: "Video", description: "Shape raw footage into polished, engaging video." },
  { id: "digital-communication", name: "Digital Communication", categoryId: "technology", icon: "Send", description: "Communicate clearly and appropriately across digital channels." },
  { id: "troubleshooting-technology", name: "Troubleshooting Technology", categoryId: "technology", icon: "LifeBuoy", description: "Diagnose and fix technology problems methodically." },

  // ------------------------------------------------------------- Practical Life Skills
  { id: "cooking", name: "Cooking", categoryId: "practical-life", icon: "ChefHat", description: "Prepare real, satisfying meals from scratch." },
  { id: "cleaning", name: "Cleaning", categoryId: "practical-life", icon: "SprayCan", description: "Keep your living space clean and well maintained." },
  { id: "laundry", name: "Laundry", categoryId: "practical-life", icon: "Shirt", description: "Wash, dry, and care for clothing properly." },
  { id: "basic-home-maintenance", name: "Basic Home Maintenance", categoryId: "practical-life", icon: "Hammer", description: "Handle common household repairs and upkeep." },
  { id: "first-aid", name: "First Aid", categoryId: "practical-life", icon: "Cross", description: "Respond confidently and correctly to injuries and emergencies." },
  { id: "navigation", name: "Navigation", categoryId: "practical-life", icon: "Compass", description: "Find your way confidently, with or without a device." },
  { id: "driving-and-transportation", name: "Driving and Transportation", categoryId: "practical-life", icon: "Car", description: "Get where you need to go safely and confidently." },
  { id: "personal-safety", name: "Personal Safety", categoryId: "practical-life", icon: "ShieldAlert", description: "Stay aware and prepared to keep yourself safe." },
  { id: "environmental-responsibility", name: "Environmental Responsibility", categoryId: "practical-life", icon: "Leaf", description: "Build habits that reduce your environmental impact." },
  { id: "emergency-preparedness", name: "Emergency Preparedness", categoryId: "practical-life", icon: "Siren", description: "Be ready to respond calmly and effectively to emergencies." },
];

export const SKILLS: Skill[] = SKILL_SEEDS.map((seed) => ({
  id: seed.id,
  name: seed.name,
  categoryId: seed.categoryId,
  description: seed.description,
  icon: seed.icon,
  levels: buildSkillLevels(seed, CUSTOM_LEVELS[seed.id]),
}));

export const SKILL_MAP: Record<string, Skill> = SKILLS.reduce((acc, s) => {
  acc[s.id] = s;
  return acc;
}, {} as Record<string, Skill>);

export function getSkillsByCategory(categoryId: CategoryId): Skill[] {
  return SKILLS.filter((s) => s.categoryId === categoryId);
}

export function getRelatedSkills(skillId: string, limit = 4): Skill[] {
  const skill = SKILL_MAP[skillId];
  if (!skill) return [];
  return SKILLS.filter(
    (s) => s.categoryId === skill.categoryId && s.id !== skillId
  ).slice(0, limit);
}
