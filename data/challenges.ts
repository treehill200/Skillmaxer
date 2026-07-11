import type { ChallengeTemplate } from "@/types";

/**
 * Pool of daily challenge templates. The suggestion engine in
 * lib/challenge-engine.ts picks three per day, weighted by the user's
 * goals, skills close to leveling up, and neglected categories.
 */
export const CHALLENGE_TEMPLATES: ChallengeTemplate[] = [
  // Physical Health
  { id: "dc-mobility-routine", skillId: "mobility", title: "10-minute mobility routine", description: "Complete a 10-minute mobility routine covering hips, shoulders, and spine.", xpReward: 40, relatedGoals: ["Improve health"] },
  { id: "dc-strength-workout", skillId: "strength", title: "Quick strength session", description: "Complete a 15-minute strength workout — bodyweight counts.", xpReward: 50, relatedGoals: ["Improve health"] },
  { id: "dc-cardio-20", skillId: "cardiovascular-endurance", title: "20 minutes of cardio", description: "Get your heart rate up for 20 continuous minutes — walk, run, ride, or swim.", xpReward: 50, relatedGoals: ["Improve health"] },
  { id: "dc-stretch-morning", skillId: "flexibility", title: "Morning stretch", description: "Do a 5-minute full-body stretch before you start your day.", xpReward: 30, relatedGoals: ["Improve health"] },
  { id: "dc-balanced-meal", skillId: "nutrition", title: "Eat one balanced meal", description: "Prepare or choose one meal with protein, vegetables, and whole carbs.", xpReward: 35, relatedGoals: ["Improve health"] },
  { id: "dc-screen-free-hour", skillId: "sleep", title: "Screen-free wind-down", description: "Spend the last 30 minutes before bed without screens.", xpReward: 35, relatedGoals: ["Improve health", "Build stronger discipline"] },
  { id: "dc-posture-check", skillId: "posture", title: "Hourly posture reset", description: "Set a reminder and reset your posture every hour today.", xpReward: 30, relatedGoals: ["Improve health"] },

  // Mental & Emotional
  { id: "dc-journal-5", skillId: "self-awareness", title: "Five-minute journal", description: "Write freely for five minutes about how today actually felt.", xpReward: 30, relatedGoals: ["Build confidence"] },
  { id: "dc-breathing", skillId: "stress-management", title: "Two-minute breathing reset", description: "Do two minutes of slow, deliberate breathing when stress spikes.", xpReward: 30, relatedGoals: ["Improve health"] },
  { id: "dc-mindful-10", skillId: "mindfulness", title: "10 mindful minutes", description: "Complete a 10-minute mindfulness or meditation session.", xpReward: 40, relatedGoals: ["Improve health", "Build stronger discipline"] },
  { id: "dc-gratitude-3", skillId: "positive-thinking", title: "Three good things", description: "Write down three things that went well today and why.", xpReward: 30 },
  { id: "dc-comfort-zone", skillId: "confidence", title: "One brave thing", description: "Do one small thing today that's slightly outside your comfort zone.", xpReward: 50, relatedGoals: ["Build confidence"] },

  // Communication
  { id: "dc-speech-practice", skillId: "public-speaking", title: "Practice a two-minute speech", description: "Pick any topic and deliver a two-minute speech out loud.", xpReward: 50, relatedGoals: ["Build confidence", "Advance my career"] },
  { id: "dc-listen-fully", skillId: "active-listening", title: "One fully-present conversation", description: "Have one conversation today with no phone and no interrupting.", xpReward: 40, relatedGoals: ["Improve relationships"] },
  { id: "dc-new-conversation", skillId: "conversation", title: "Start a conversation with someone new", description: "Strike up a genuine conversation with someone you don't usually talk to.", xpReward: 50, relatedGoals: ["Improve relationships", "Build confidence"] },
  { id: "dc-write-200", skillId: "writing", title: "Write 200 words", description: "Write 200 words on anything — journal, blog, or a letter you may never send.", xpReward: 40, relatedGoals: ["Become more creative"] },

  // Relationships
  { id: "dc-reach-out", skillId: "friendship", title: "Reach out to a friend", description: "Message or call a friend you haven't spoken to in a while.", xpReward: 40, relatedGoals: ["Improve relationships"] },
  { id: "dc-family-checkin", skillId: "family-relationships", title: "Family check-in", description: "Have a real conversation with a family member about their week.", xpReward: 40, relatedGoals: ["Improve relationships"] },
  { id: "dc-appreciation", skillId: "trust-building", title: "Express genuine appreciation", description: "Tell someone specifically what you appreciate about them.", xpReward: 35, relatedGoals: ["Improve relationships"] },

  // Learning & Thinking
  { id: "dc-read-20", skillId: "reading", title: "Read for 20 focused minutes", description: "Read a book or long-form article for 20 uninterrupted minutes.", xpReward: 40, relatedGoals: ["Learn faster"] },
  { id: "dc-deep-focus", skillId: "focus", title: "One deep focus block", description: "Complete a 25-minute distraction-free focus session on one task.", xpReward: 45, relatedGoals: ["Become more productive", "Learn faster"] },
  { id: "dc-learn-new", skillId: "curiosity", title: "Learn something new", description: "Spend 15 minutes learning about a topic you know nothing about.", xpReward: 35, relatedGoals: ["Learn faster", "Become more creative"] },
  { id: "dc-recall-practice", skillId: "memory", title: "Active recall practice", description: "Test yourself from memory on something you learned this week.", xpReward: 35, relatedGoals: ["Learn faster"] },

  // Productivity
  { id: "dc-three-priorities", skillId: "planning", title: "Write tomorrow's three priorities", description: "Before bed, write down tomorrow's three most important tasks.", xpReward: 30, relatedGoals: ["Become more productive"] },
  { id: "dc-eat-the-frog", skillId: "procrastination-management", title: "Do the dreaded task first", description: "Start your day with the task you least want to do.", xpReward: 50, relatedGoals: ["Become more productive", "Build stronger discipline"] },
  { id: "dc-declutter-10", skillId: "organization", title: "10-minute declutter", description: "Spend 10 minutes decluttering one physical or digital space.", xpReward: 30, relatedGoals: ["Become more productive"] },
  { id: "dc-time-audit", skillId: "time-management", title: "Track your time today", description: "Log how you actually spend your time for one full day.", xpReward: 40, relatedGoals: ["Become more productive"] },
  { id: "dc-tiny-habit", skillId: "habit-building", title: "Complete your keystone habit", description: "Do your most important daily habit — no matter how small.", xpReward: 30, relatedGoals: ["Build stronger discipline"] },

  // Career
  { id: "dc-linkedin-update", skillId: "personal-branding", title: "Polish one profile section", description: "Improve one section of your resume or professional profile.", xpReward: 35, relatedGoals: ["Advance my career"] },
  { id: "dc-network-message", skillId: "networking", title: "Send one networking message", description: "Reach out to one professional contact with a genuine message.", xpReward: 40, relatedGoals: ["Advance my career", "Improve relationships"] },
  { id: "dc-skill-invest", skillId: "career-planning", title: "Invest 20 minutes in your career", description: "Spend 20 minutes on a course, article, or skill tied to your career goals.", xpReward: 40, relatedGoals: ["Advance my career", "Learn faster"] },

  // Financial
  { id: "dc-spending-review", skillId: "budgeting", title: "Review your weekly spending", description: "Look through this week's transactions and categorize them.", xpReward: 40, relatedGoals: ["Become financially responsible"] },
  { id: "dc-no-spend", skillId: "smart-spending", title: "No-spend day", description: "Go one full day without any non-essential purchases.", xpReward: 45, relatedGoals: ["Become financially responsible", "Build stronger discipline"] },
  { id: "dc-savings-transfer", skillId: "saving", title: "Make one savings transfer", description: "Move any amount, even small, into savings today.", xpReward: 35, relatedGoals: ["Become financially responsible"] },
  { id: "dc-money-learn", skillId: "financial-planning", title: "Learn one money concept", description: "Spend 15 minutes understanding one financial concept you're fuzzy on.", xpReward: 35, relatedGoals: ["Become financially responsible", "Learn faster"] },

  // Technology
  { id: "dc-password-fix", skillId: "online-safety", title: "Strengthen one account", description: "Update a weak password or enable two-factor authentication somewhere.", xpReward: 35 },
  { id: "dc-inbox-zero", skillId: "digital-organization", title: "Tame your inbox", description: "Get your inbox down to 10 messages or fewer.", xpReward: 40, relatedGoals: ["Become more productive"] },
  { id: "dc-code-30", skillId: "coding", title: "30 minutes of coding", description: "Write code for 30 minutes on any project or exercise.", xpReward: 50, relatedGoals: ["Learn faster", "Advance my career"] },
  { id: "dc-ai-tool", skillId: "artificial-intelligence-literacy", title: "Try an AI workflow", description: "Use an AI tool to genuinely improve one task today.", xpReward: 35, relatedGoals: ["Learn faster", "Become more productive"] },

  // Practical Life
  { id: "dc-cook-balanced", skillId: "cooking", title: "Cook one balanced meal", description: "Cook a meal from scratch with protein, carbs, and vegetables.", xpReward: 45, relatedGoals: ["Improve practical life skills", "Improve health"] },
  { id: "dc-clean-zone", skillId: "cleaning", title: "Deep-clean one zone", description: "Pick one area of your home and clean it properly.", xpReward: 35, relatedGoals: ["Improve practical life skills"] },
  { id: "dc-fix-something", skillId: "basic-home-maintenance", title: "Fix one small thing", description: "Repair, tighten, or maintain one thing around your home.", xpReward: 40, relatedGoals: ["Improve practical life skills"] },
  { id: "dc-emergency-check", skillId: "emergency-preparedness", title: "Emergency readiness check", description: "Verify one piece of your emergency kit or plan is up to date.", xpReward: 35, relatedGoals: ["Improve practical life skills"] },
  { id: "dc-creative-15", skillId: "creativity", title: "15 minutes of creating", description: "Spend 15 minutes making something — sketch, write, build, compose.", xpReward: 40, relatedGoals: ["Become more creative"] },
];

export const CHALLENGE_TEMPLATE_MAP: Record<string, ChallengeTemplate> =
  CHALLENGE_TEMPLATES.reduce((acc, c) => {
    acc[c.id] = c;
    return acc;
  }, {} as Record<string, ChallengeTemplate>);
