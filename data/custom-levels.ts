import type { SkillLevel } from "@/types";
import { XP_THRESHOLDS, LEVEL_TITLES } from "@/lib/skill-utils";

/**
 * Hand-authored, skill-specific 10-level progressions.
 * Every other skill in data/skills.ts falls back to the generic
 * generator in lib/skill-utils.ts (generateLevels).
 */

function lvl(
  skillId: string,
  level: number,
  description: string,
  requirements: Array<{ text: string; xp: number; repeatable?: boolean }>,
  challenge?: { title: string; description: string; xp: number }
): SkillLevel {
  return {
    level,
    title: LEVEL_TITLES[level - 1],
    description,
    xpRequired: XP_THRESHOLDS[level - 1],
    requirements: requirements.map((r, i) => ({
      id: `${skillId}-l${level}-r${i + 1}`,
      text: r.text,
      xpReward: r.xp,
      repeatable: r.repeatable,
    })),
    challenge: challenge
      ? {
          id: `${skillId}-l${level}-c`,
          title: challenge.title,
          description: challenge.description,
          xpReward: challenge.xp,
        }
      : undefined,
  };
}

export const CUSTOM_LEVELS: Record<string, SkillLevel[]> = {
  // ---------------------------------------------------------------- Communication
  "public-speaking": [
    lvl("public-speaking", 1, "Understand basic speaking principles and deliver a one-minute introduction.",
      [
        { text: "Learn the core elements of a good speech: opening, message, close.", xp: 10 },
        { text: "Write and deliver a one-minute self-introduction out loud.", xp: 25 },
        { text: "Record yourself speaking for one minute and watch it back.", xp: 10 },
      ],
      { title: "First Words", description: "Introduce yourself to a small group of friends or family in person.", xp: 75 }),
    lvl("public-speaking", 2, "Deliver a two-minute prepared speech while maintaining eye contact.",
      [
        { text: "Write a two-minute speech on a topic you know well.", xp: 25 },
        { text: "Practice maintaining eye contact with an audience of at least one person.", xp: 25 },
        { text: "Deliver the speech without reading directly from your notes.", xp: 25 },
      ]),
    lvl("public-speaking", 3, "Organize a speech with a clear introduction, body, and conclusion.",
      [
        { text: "Outline a three-part speech structure before writing it.", xp: 10 },
        { text: "Deliver a three-minute speech using that structure.", xp: 25 },
        { text: "Get feedback from a listener on your structure and clarity.", xp: 25 },
      ],
      { title: "Structured Speaker", description: "Present a structured 3-minute talk to a group of 3 or more people.", xp: 90 }),
    lvl("public-speaking", 4, "Use vocal variety, purposeful gestures, and effective pacing.",
      [
        { text: "Practice varying your pitch and pace while reading a paragraph aloud.", xp: 10 },
        { text: "Add two purposeful gestures to a short speech.", xp: 25 },
        { text: "Deliver a speech and have a listener rate your vocal variety.", xp: 25 },
      ]),
    lvl("public-speaking", 5, "Deliver a five-minute speech with limited notes.",
      [
        { text: "Prepare a five-minute speech using only a small notecard.", xp: 25 },
        { text: "Rehearse the speech at least three times before delivering it.", xp: 25 },
        { text: "Deliver the speech to a real audience without reading word-for-word.", xp: 50 },
      ],
      { title: "Notecard Only", description: "Deliver a 5-minute talk to a group using nothing but a single notecard.", xp: 110 }),
    lvl("public-speaking", 6, "Adapt a speech to different audiences and settings.",
      [
        { text: "Rewrite the same core message for two different audiences.", xp: 25 },
        { text: "Deliver a talk to an audience outside your usual comfort zone.", xp: 50 },
        { text: "Ask for feedback on how well the message landed with that audience.", xp: 25 },
      ]),
    lvl("public-speaking", 7, "Handle audience questions confidently and think on your feet.",
      [
        { text: "Deliver a talk that includes a live Q&A section.", xp: 50 },
        { text: "Practice answering unscripted questions on your topic.", xp: 25 },
        { text: "Handle a challenging or unexpected question without losing composure.", xp: 50 },
      ],
      { title: "Live Q&A", description: "Give a talk that includes at least 5 minutes of unscripted audience questions.", xp: 120 }),
    lvl("public-speaking", 8, "Deliver persuasive or high-stakes presentations with authority.",
      [
        { text: "Prepare a persuasive presentation with a clear call to action.", xp: 25 },
        { text: "Deliver it in a high-stakes setting (work, school, or community).", xp: 75 },
        { text: "Measure whether your call to action led to real results.", xp: 50 },
      ]),
    lvl("public-speaking", 9, "Coach others and speak confidently in unfamiliar settings.",
      [
        { text: "Coach another person on improving one specific speaking habit.", xp: 50 },
        { text: "Accept a speaking opportunity in a completely new setting or format.", xp: 75 },
        { text: "Deliver a talk with little to no preparation time.", xp: 50 },
      ],
      { title: "Speak Anywhere", description: "Accept an impromptu or unfamiliar speaking opportunity with less than a day's notice.", xp: 150 }),
    lvl("public-speaking", 10, "Consistently deliver exceptional speeches and demonstrate mastery across formats.",
      [
        { text: "Deliver a keynote-style talk of 15+ minutes.", xp: 75 },
        { text: "Mentor someone from their first speech through a major milestone.", xp: 75 },
        { text: "Reflect on your speaking journey and document your personal style.", xp: 50 },
      ],
      { title: "Master Orator", description: "Deliver a headline talk at an event, class, or company all-hands.", xp: 150 }),
  ],

  "active-listening": [
    lvl("active-listening", 1, "Learn what active listening is and practice giving someone your full attention.",
      [
        { text: "Learn the difference between hearing and active listening.", xp: 10 },
        { text: "Have one conversation with no phone or distractions.", xp: 25 },
        { text: "Notice and write down one moment you were tempted to interrupt.", xp: 10 },
      ]),
    lvl("active-listening", 2, "Practice reflecting back what someone said before responding.",
      [
        { text: "Paraphrase what a friend said before giving your own opinion, three times.", xp: 25 },
        { text: "Ask one clarifying question in a conversation instead of assuming.", xp: 10 },
      ]),
    lvl("active-listening", 3, "Hold a full conversation focused entirely on understanding the other person.",
      [
        { text: "Have a 10-minute conversation where you ask more than you tell.", xp: 25 },
        { text: "Summarize the other person's main point back to them accurately.", xp: 25 },
        { text: "Track how many times you paraphrased instead of redirecting.", xp: 10 },
      ],
      { title: "Full Attention", description: "Have a distraction-free conversation with someone about something important to them.", xp: 80 }),
    lvl("active-listening", 4, "Pick up on emotional tone, not just words, in conversations.",
      [
        { text: "Identify the emotion behind someone's message, not just their words.", xp: 25 },
        { text: "Name that emotion back to them respectfully and check if you're right.", xp: 25 },
      ]),
    lvl("active-listening", 5, "Listen well even during disagreements without planning your rebuttal.",
      [
        { text: "Have a disagreement where you fully restate the other side before responding.", xp: 50 },
        { text: "Notice when you're formulating a reply instead of listening, and reset.", xp: 25 },
      ],
      { title: "Listen First", description: "Get through an entire disagreement without interrupting once.", xp: 100 }),
    lvl("active-listening", 6, "Help others feel truly heard in emotionally charged conversations.",
      [
        { text: "Support someone through a hard moment using only listening, no advice.", xp: 50 },
        { text: "Ask them afterward if they felt heard.", xp: 25 },
      ]),
    lvl("active-listening", 7, "Listen effectively in group settings with multiple speakers.",
      [
        { text: "In a group discussion, summarize at least two different viewpoints fairly.", xp: 50 },
        { text: "Make sure a quieter voice in the group gets heard.", xp: 25 },
      ]),
    lvl("active-listening", 8, "Use listening skills to defuse tense or high-stakes situations.",
      [
        { text: "De-escalate a tense conversation primarily through listening.", xp: 75 },
        { text: "Reflect on what listening technique made the biggest difference.", xp: 25 },
      ],
      { title: "Calm the Room", description: "Help de-escalate a real conflict using only listening and reflection techniques.", xp: 130 }),
    lvl("active-listening", 9, "Teach someone else how to listen actively.",
      [
        { text: "Explain and demonstrate active listening techniques to another person.", xp: 50 },
        { text: "Watch them practice it and give constructive feedback.", xp: 50 },
      ]),
    lvl("active-listening", 10, "Demonstrate consistently exceptional listening across all relationships.",
      [
        { text: "Get feedback from three different people on how well you listen.", xp: 75 },
        { text: "Identify and close your last remaining listening blind spot.", xp: 75 },
      ],
      { title: "Master Listener", description: "Be the person someone specifically seeks out when they need to be heard.", xp: 150 }),
  ],

  writing: [
    lvl("writing", 1, "Write clearly in short, complete sentences.",
      [
        { text: "Write a short paragraph about your day.", xp: 10 },
        { text: "Read it aloud and fix any confusing sentences.", xp: 10 },
        { text: "Learn the difference between a run-on and a complete sentence.", xp: 10 },
      ]),
    lvl("writing", 2, "Structure a short piece of writing with a beginning, middle, and end.",
      [
        { text: "Write a short story or update with a clear structure.", xp: 25 },
        { text: "Cut at least one unnecessary sentence from a draft.", xp: 10 },
      ]),
    lvl("writing", 3, "Write with a consistent tone suited to your audience.",
      [
        { text: "Write the same message in two different tones (casual and formal).", xp: 25 },
        { text: "Ask someone to identify which tone you were going for.", xp: 25 },
      ]),
    lvl("writing", 4, "Edit your own writing for clarity and conciseness.",
      [
        { text: "Cut a piece of writing by at least 20% without losing meaning.", xp: 25 },
        { text: "Replace five weak or vague words with stronger, specific ones.", xp: 25 },
      ],
      { title: "Ruthless Editor", description: "Take a piece of your writing and cut it by a third while keeping the meaning intact.", xp: 90 }),
    lvl("writing", 5, "Write persuasively with a clear argument and supporting evidence.",
      [
        { text: "Write a short persuasive piece with at least two supporting points.", xp: 50 },
        { text: "Anticipate and address one counterargument in the piece.", xp: 25 },
      ]),
    lvl("writing", 6, "Adapt your writing style across formats (email, article, story, notes).",
      [
        { text: "Write the same idea as an email, then as a short article.", xp: 50 },
        { text: "Identify what changed between the two versions.", xp: 25 },
      ],
      { title: "Format Flexible", description: "Write the same core idea successfully in three different formats.", xp: 100 }),
    lvl("writing", 7, "Develop a distinct, recognizable writing voice.",
      [
        { text: "Ask someone familiar with your writing what makes it sound like you.", xp: 25 },
        { text: "Write a piece deliberately leaning into that voice.", xp: 50 },
      ]),
    lvl("writing", 8, "Write longer, well-organized pieces that hold a reader's attention.",
      [
        { text: "Write a piece of at least 1,000 words with a clear structure.", xp: 75 },
        { text: "Get a reader to finish it and tell you where interest dipped.", xp: 50 },
      ],
      { title: "Long-Form", description: "Complete and publish or share a long-form piece of writing.", xp: 130 }),
    lvl("writing", 9, "Edit and give useful feedback on other people's writing.",
      [
        { text: "Give another writer specific, constructive feedback on a draft.", xp: 50 },
        { text: "Help them revise a passage using your suggestions.", xp: 50 },
      ]),
    lvl("writing", 10, "Consistently produce polished, compelling writing across formats.",
      [
        { text: "Complete a substantial writing project from start to finish.", xp: 100 },
        { text: "Reflect on your growth as a writer and document your style guide.", xp: 50 },
      ],
      { title: "Master Wordsmith", description: "Finish a major writing project you're proud to put your name on.", xp: 150 }),
  ],

  // ---------------------------------------------------------------- Physical Health
  strength: [
    lvl("strength", 1, "Learn safe form for fundamental strength movements.",
      [
        { text: "Learn correct form for a squat, hinge, push, and pull movement.", xp: 10 },
        { text: "Complete one full-body bodyweight workout.", xp: 25 },
        { text: "Note your starting reps for push-ups and squats.", xp: 10 },
      ]),
    lvl("strength", 2, "Establish a consistent basic strength routine.",
      [
        { text: "Complete two strength workouts in one week.", xp: 25 },
        { text: "Increase reps or resistance from your baseline session.", xp: 25 },
      ]),
    lvl("strength", 3, "Train with progressive overload for a full month.",
      [
        { text: "Complete strength workouts consistently for four weeks.", xp: 50 },
        { text: "Increase weight, reps, or difficulty at least twice during the month.", xp: 25 },
      ],
      { title: "One Month In", description: "Complete a full month of consistent strength training without skipping a planned session.", xp: 90 }),
    lvl("strength", 4, "Handle a full-body strength program independently.",
      [
        { text: "Follow a structured strength program for six weeks.", xp: 50 },
        { text: "Track your major lifts or bodyweight numbers weekly.", xp: 25 },
      ]),
    lvl("strength", 5, "Reach a meaningful personal strength milestone.",
      [
        { text: "Hit a personal record on a major lift or bodyweight movement.", xp: 50 },
        { text: "Maintain training consistency for eight consecutive weeks.", xp: 50 },
      ],
      { title: "New Personal Best", description: "Set a genuine personal record on a lift or bodyweight movement you've tracked.", xp: 110 }),
    lvl("strength", 6, "Train through varied, more advanced programming.",
      [
        { text: "Complete a training block that includes varied rep ranges.", xp: 50 },
        { text: "Learn and safely add one new advanced movement to your routine.", xp: 50 },
      ]),
    lvl("strength", 7, "Combine strength training with recovery and mobility work.",
      [
        { text: "Add structured recovery days to your weekly training plan.", xp: 50 },
        { text: "Complete a 12-week training cycle with no major setbacks.", xp: 75 },
      ],
      { title: "Twelve Weeks Strong", description: "Complete a full 12-week structured strength program.", xp: 130 }),
    lvl("strength", 8, "Train at an advanced level with well-managed intensity.",
      [
        { text: "Hit a significant strength milestone (e.g., bodyweight lift, target rep goal).", xp: 75 },
        { text: "Adjust your program based on a plateau or setback.", xp: 50 },
      ]),
    lvl("strength", 9, "Coach or guide someone else through safe strength training.",
      [
        { text: "Teach someone proper form on a fundamental lift.", xp: 50 },
        { text: "Help them build their first structured routine.", xp: 75 },
      ]),
    lvl("strength", 10, "Sustain elite, well-rounded strength as a long-term lifestyle.",
      [
        { text: "Maintain consistent training for six months or more.", xp: 100 },
        { text: "Reach a strength milestone that would have seemed out of reach when you started.", xp: 100 },
      ],
      { title: "Built to Last", description: "Reach a strength milestone that felt out of reach when you began.", xp: 150 }),
  ],

  "cardiovascular-endurance": [
    lvl("cardiovascular-endurance", 1, "Establish a baseline for your current cardiovascular fitness.",
      [
        { text: "Complete 10 minutes of continuous light cardio.", xp: 10 },
        { text: "Record your resting heart rate.", xp: 10 },
        { text: "Learn the difference between low, moderate, and high intensity effort.", xp: 10 },
      ]),
    lvl("cardiovascular-endurance", 2, "Build up to 20 minutes of continuous moderate cardio.",
      [
        { text: "Complete 20 minutes of continuous moderate-intensity cardio.", xp: 25 },
        { text: "Do cardio activity twice in one week.", xp: 25 },
      ]),
    lvl("cardiovascular-endurance", 3, "Train consistently for a full month.",
      [
        { text: "Complete cardio sessions at least twice weekly for four weeks.", xp: 50 },
        { text: "Increase your session duration or intensity from week one.", xp: 25 },
      ]),
    lvl("cardiovascular-endurance", 4, "Sustain 30+ minutes of moderate cardio comfortably.",
      [
        { text: "Complete a 30-minute continuous cardio session.", xp: 25 },
        { text: "Track your recovery heart rate after a session.", xp: 25 },
      ],
      { title: "Thirty Minutes", description: "Complete a full 30-minute continuous cardio session at a steady pace.", xp: 90 }),
    lvl("cardiovascular-endurance", 5, "Introduce interval training to improve capacity.",
      [
        { text: "Complete a structured interval workout (e.g., run/walk intervals).", xp: 50 },
        { text: "Compare your interval pace to your steady-state pace.", xp: 25 },
      ]),
    lvl("cardiovascular-endurance", 6, "Complete a distance or duration milestone event.",
      [
        { text: "Complete a 5K equivalent distance or a 45-minute session.", xp: 50 },
        { text: "Train consistently for six weeks leading up to it.", xp: 50 },
      ],
      { title: "5K Milestone", description: "Complete a 5K run, walk, ride, or swim equivalent in one session.", xp: 120 }),
    lvl("cardiovascular-endurance", 7, "Train at varied intensities across a structured weekly plan.",
      [
        { text: "Follow a weekly plan mixing easy, moderate, and hard sessions.", xp: 50 },
        { text: "Maintain the plan for four consecutive weeks.", xp: 50 },
      ]),
    lvl("cardiovascular-endurance", 8, "Reach an advanced endurance milestone.",
      [
        { text: "Complete a session of 60+ minutes or a 10K equivalent distance.", xp: 75 },
        { text: "Recover fully within 24 hours of a hard session.", xp: 50 },
      ],
      { title: "Going the Distance", description: "Complete a 10K equivalent distance or a 60-minute continuous session.", xp: 130 }),
    lvl("cardiovascular-endurance", 9, "Help someone else build their own cardio routine.",
      [
        { text: "Guide someone through their first structured cardio session.", xp: 50 },
        { text: "Design a beginner-friendly four-week plan for them.", xp: 75 },
      ]),
    lvl("cardiovascular-endurance", 10, "Sustain elite cardiovascular fitness as a lifestyle.",
      [
        { text: "Maintain a consistent training routine for six months or more.", xp: 100 },
        { text: "Complete your longest or fastest effort to date.", xp: 100 },
      ],
      { title: "Endurance Master", description: "Complete your longest or fastest cardio effort to date.", xp: 150 }),
  ],

  nutrition: [
    lvl("nutrition", 1, "Understand the basics of balanced eating.",
      [
        { text: "Learn the major food groups and their roles.", xp: 10 },
        { text: "Track what you eat for one full day without changing anything.", xp: 10 },
        { text: "Identify one easy improvement to your current diet.", xp: 10 },
      ]),
    lvl("nutrition", 2, "Build a habit of eating balanced meals.",
      [
        { text: "Prepare three balanced meals in one week.", xp: 25 },
        { text: "Add a vegetable or fruit to a meal that usually lacks one.", xp: 10 },
      ]),
    lvl("nutrition", 3, "Plan meals ahead instead of deciding last minute.",
      [
        { text: "Plan your meals for three days in advance.", xp: 25 },
        { text: "Grocery shop with a list based on that plan.", xp: 25 },
      ],
      { title: "Planned Plate", description: "Plan and follow a full week of balanced meals in advance.", xp: 90 }),
    lvl("nutrition", 4, "Understand portion sizes and hydration needs.",
      [
        { text: "Track your water intake for three days.", xp: 25 },
        { text: "Practice mindful portioning at two meals.", xp: 25 },
      ]),
    lvl("nutrition", 5, "Maintain balanced eating habits consistently for a month.",
      [
        { text: "Eat balanced meals consistently for four weeks.", xp: 50 },
        { text: "Reflect on how your energy has changed.", xp: 25 },
      ],
      { title: "One Month Balanced", description: "Maintain consistently balanced eating for a full month.", xp: 100 }),
    lvl("nutrition", 6, "Cook the majority of your meals yourself.",
      [
        { text: "Cook at least 80% of your meals in one week.", xp: 50 },
        { text: "Learn to read a nutrition label accurately.", xp: 25 },
      ]),
    lvl("nutrition", 7, "Adjust nutrition to support specific goals (energy, performance, health).",
      [
        { text: "Set one nutrition goal tied to a bigger personal goal.", xp: 25 },
        { text: "Adjust your meals for two weeks to support that goal.", xp: 50 },
      ]),
    lvl("nutrition", 8, "Navigate eating out and social situations while staying balanced.",
      [
        { text: "Make a balanced choice while eating out three times.", xp: 50 },
        { text: "Handle a social eating situation without abandoning your habits.", xp: 50 },
      ],
      { title: "Balanced Anywhere", description: "Stay balanced through a full week that includes eating out or social events.", xp: 120 }),
    lvl("nutrition", 9, "Help someone else build better eating habits.",
      [
        { text: "Share a simple balanced recipe with someone else.", xp: 25 },
        { text: "Help a friend or family member plan a week of balanced meals.", xp: 75 },
      ]),
    lvl("nutrition", 10, "Sustain excellent nutrition habits as a long-term lifestyle.",
      [
        { text: "Maintain consistently balanced nutrition for six months.", xp: 100 },
        { text: "Revisit and refine your approach based on how you feel.", xp: 50 },
      ],
      { title: "Nutrition Master", description: "Sustain balanced, intentional eating habits for six months or more.", xp: 150 }),
  ],

  sleep: [
    lvl("sleep", 1, "Understand your current sleep patterns.",
      [
        { text: "Track your sleep and wake times for three nights.", xp: 10 },
        { text: "Learn how many hours of sleep you actually need.", xp: 10 },
      ]),
    lvl("sleep", 2, "Establish a consistent bedtime.",
      [
        { text: "Go to bed within the same 30-minute window for five nights.", xp: 25 },
        { text: "Remove one screen-based habit from your last hour before bed.", xp: 10 },
      ]),
    lvl("sleep", 3, "Build a simple wind-down routine.",
      [
        { text: "Create a 15-minute wind-down routine before bed.", xp: 25 },
        { text: "Follow that routine for one full week.", xp: 25 },
      ],
      { title: "Wind Down", description: "Follow a consistent wind-down routine every night for a full week.", xp: 80 }),
    lvl("sleep", 4, "Improve your sleep environment.",
      [
        { text: "Optimize your bedroom for darkness, temperature, and quiet.", xp: 25 },
        { text: "Remove one common sleep disruptor from your room.", xp: 10 },
      ]),
    lvl("sleep", 5, "Maintain a consistent sleep schedule for a month.",
      [
        { text: "Keep a consistent sleep and wake schedule for four weeks.", xp: 50 },
        { text: "Track how your energy changes as a result.", xp: 25 },
      ],
      { title: "Steady Schedule", description: "Maintain a consistent sleep and wake schedule for a full month.", xp: 100 }),
    lvl("sleep", 6, "Manage sleep even during disruptions (travel, stress, schedule changes).",
      [
        { text: "Maintain reasonable sleep habits through one disrupted week.", xp: 50 },
        { text: "Identify your biggest personal sleep disruptor and a plan for it.", xp: 25 },
      ]),
    lvl("sleep", 7, "Understand and manage factors that affect sleep quality, not just quantity.",
      [
        { text: "Track sleep quality, not just hours, for one week.", xp: 25 },
        { text: "Adjust one habit (caffeine, exercise timing, light) to improve quality.", xp: 50 },
      ]),
    lvl("sleep", 8, "Sustain excellent sleep hygiene under normal life demands.",
      [
        { text: "Maintain strong sleep habits for six consecutive weeks.", xp: 75 },
        { text: "Recover quickly from an occasional bad night.", xp: 25 },
      ],
      { title: "Consistent Rest", description: "Maintain excellent sleep hygiene for six consecutive weeks.", xp: 120 }),
    lvl("sleep", 9, "Help someone else improve their sleep habits.",
      [
        { text: "Share your wind-down routine with someone who struggles to sleep.", xp: 50 },
        { text: "Help them build a one-week improvement plan.", xp: 50 },
      ]),
    lvl("sleep", 10, "Sustain excellent sleep as a long-term, protected habit.",
      [
        { text: "Maintain strong sleep habits for three consecutive months.", xp: 100 },
        { text: "Reflect on how your sleep has changed your overall life quality.", xp: 50 },
      ],
      { title: "Sleep Master", description: "Protect and maintain excellent sleep habits for three months or more.", xp: 150 }),
  ],

  // ---------------------------------------------------------------- Mental & Emotional
  "self-awareness": [
    lvl("self-awareness", 1, "Begin noticing your own thoughts, moods, and reactions.",
      [
        { text: "Spend five minutes reflecting on how you feel, unprompted.", xp: 10 },
        { text: "Write down three emotions you felt today.", xp: 10 },
      ]),
    lvl("self-awareness", 2, "Identify patterns in what triggers your reactions.",
      [
        { text: "Notice and log one situation that triggered a strong reaction.", xp: 25 },
        { text: "Identify what specifically triggered it.", xp: 10 },
      ]),
    lvl("self-awareness", 3, "Keep a short reflection journal consistently.",
      [
        { text: "Journal for five days in a row about your reactions and moods.", xp: 25 },
        { text: "Identify one recurring pattern from your entries.", xp: 25 },
      ],
      { title: "First Patterns", description: "Journal daily for a full week and identify one recurring emotional pattern.", xp: 80 }),
    lvl("self-awareness", 4, "Recognize your own strengths and growth areas honestly.",
      [
        { text: "List three genuine strengths and three honest growth areas.", xp: 25 },
        { text: "Ask someone close to you if they agree.", xp: 25 },
      ]),
    lvl("self-awareness", 5, "Understand how your behavior affects the people around you.",
      [
        { text: "Ask a trusted person how your mood or behavior affects them.", xp: 50 },
        { text: "Identify one adjustment you could make based on that feedback.", xp: 25 },
      ],
      { title: "Outside Perspective", description: "Get honest feedback from someone close to you about your impact on them.", xp: 100 }),
    lvl("self-awareness", 6, "Catch unhelpful thought patterns as they happen, not after.",
      [
        { text: "Notice an unhelpful thought pattern in the moment, three times.", xp: 50 },
        { text: "Practice reframing one of those thoughts.", xp: 25 },
      ]),
    lvl("self-awareness", 7, "Understand your values and how well your actions reflect them.",
      [
        { text: "Write down your top five personal values.", xp: 25 },
        { text: "Identify one area where your actions don't match your values.", xp: 50 },
      ]),
    lvl("self-awareness", 8, "Use self-awareness to make deliberate, values-aligned decisions.",
      [
        { text: "Make one significant decision explicitly guided by your values.", xp: 75 },
        { text: "Reflect afterward on how it felt compared to your usual approach.", xp: 25 },
      ],
      { title: "Values in Action", description: "Make a meaningful decision explicitly guided by your stated values.", xp: 130 }),
    lvl("self-awareness", 9, "Help someone else build their own self-awareness.",
      [
        { text: "Ask thoughtful questions that help someone reflect on their own patterns.", xp: 50 },
        { text: "Share how journaling or reflection has helped you.", xp: 50 },
      ]),
    lvl("self-awareness", 10, "Maintain deep, consistent self-awareness as a way of life.",
      [
        { text: "Maintain a reflection practice for three consecutive months.", xp: 100 },
        { text: "Revisit your values and strengths list and update it honestly.", xp: 50 },
      ],
      { title: "Deeply Known", description: "Sustain a consistent self-reflection practice for three months or more.", xp: 150 }),
  ],

  "emotional-regulation": [
    lvl("emotional-regulation", 1, "Learn to name your emotions accurately in the moment.",
      [
        { text: "Learn a basic list of emotion words beyond 'good' and 'bad'.", xp: 10 },
        { text: "Name your emotion out loud or in writing three times today.", xp: 10 },
      ]),
    lvl("emotional-regulation", 2, "Practice pausing before reacting to strong emotions.",
      [
        { text: "Practice a 10-second pause before responding when upset.", xp: 25 },
        { text: "Notice one moment you successfully paused instead of reacting.", xp: 10 },
      ]),
    lvl("emotional-regulation", 3, "Use a calming technique when emotions run high.",
      [
        { text: "Learn one calming technique (breathing, grounding, counting).", xp: 10 },
        { text: "Use it in three real moments of stress or frustration.", xp: 25 },
      ],
      { title: "First Pause", description: "Successfully use a calming technique in a real moment of frustration.", xp: 80 }),
    lvl("emotional-regulation", 4, "Recognize your personal early warning signs of escalation.",
      [
        { text: "Identify your physical or mental early signs of rising emotion.", xp: 25 },
        { text: "Intervene early using those warning signs three times.", xp: 25 },
      ]),
    lvl("emotional-regulation", 5, "Regulate emotions well during a genuinely difficult week.",
      [
        { text: "Get through a stressful week without a major emotional blowup.", xp: 50 },
        { text: "Reflect on what strategies helped most.", xp: 25 },
      ],
      { title: "Steady Under Pressure", description: "Navigate a genuinely difficult week without losing emotional control.", xp: 100 }),
    lvl("emotional-regulation", 6, "Help calm yourself down without relying on others to do it for you.",
      [
        { text: "Self-soothe through a difficult emotion without seeking reassurance.", xp: 50 },
        { text: "Journal about how it felt to handle it independently.", xp: 25 },
      ]),
    lvl("emotional-regulation", 7, "Stay regulated during conflict with another person.",
      [
        { text: "Stay calm and clear-headed through an actual disagreement.", xp: 50 },
        { text: "Apologize and repair quickly if you do lose your composure.", xp: 25 },
      ]),
    lvl("emotional-regulation", 8, "Regulate high-intensity emotions in high-stakes situations.",
      [
        { text: "Stay composed through a genuinely high-stakes or stressful event.", xp: 75 },
        { text: "Identify what made it possible to stay regulated.", xp: 25 },
      ],
      { title: "High Stakes, Calm Mind", description: "Stay composed and clear-headed through a genuinely high-stakes situation.", xp: 130 }),
    lvl("emotional-regulation", 9, "Help someone else regulate their emotions in a tough moment.",
      [
        { text: "Help someone calm down during a difficult moment.", xp: 50 },
        { text: "Share a regulation technique that has worked for you.", xp: 50 },
      ]),
    lvl("emotional-regulation", 10, "Sustain strong emotional regulation as your default state.",
      [
        { text: "Go three consecutive months without a significant emotional outburst.", xp: 100 },
        { text: "Reflect on how your relationships have changed as a result.", xp: 50 },
      ],
      { title: "Emotional Mastery", description: "Sustain strong emotional regulation as your default response for months.", xp: 150 }),
  ],

  confidence: [
    lvl("confidence", 1, "Identify one thing you already do well.",
      [
        { text: "Write down one thing you're genuinely good at.", xp: 10 },
        { text: "Say a compliment to yourself out loud without dismissing it.", xp: 10 },
      ]),
    lvl("confidence", 2, "Practice standing tall and speaking with intention.",
      [
        { text: "Practice confident posture for five minutes.", xp: 10 },
        { text: "Speak up once in a conversation where you'd normally stay quiet.", xp: 25 },
      ]),
    lvl("confidence", 3, "Do one thing that's slightly outside your comfort zone.",
      [
        { text: "Do one small thing that mildly scares you.", xp: 25 },
        { text: "Reflect on how it felt afterward.", xp: 10 },
      ],
      { title: "Small Brave Step", description: "Do one thing that pushes you slightly outside your comfort zone.", xp: 80 }),
    lvl("confidence", 4, "Handle a small failure without spiraling into self-doubt.",
      [
        { text: "Notice a small failure and consciously choose not to spiral.", xp: 25 },
        { text: "Write down what you'd tell a friend in the same situation.", xp: 25 },
      ]),
    lvl("confidence", 5, "Speak up for your own opinions and needs regularly.",
      [
        { text: "State your honest opinion in a group setting.", xp: 50 },
        { text: "Ask for something you need instead of staying quiet about it.", xp: 25 },
      ],
      { title: "Speaking Up", description: "State an honest opinion or need in a group setting without over-apologizing.", xp: 100 }),
    lvl("confidence", 6, "Take on a challenge you weren't sure you could handle.",
      [
        { text: "Take on a task you weren't confident you could complete.", xp: 50 },
        { text: "Complete it, even imperfectly.", xp: 25 },
      ]),
    lvl("confidence", 7, "Stay grounded in your worth even after criticism.",
      [
        { text: "Receive real criticism without your self-worth collapsing.", xp: 50 },
        { text: "Separate the useful feedback from the emotional sting.", xp: 25 },
      ]),
    lvl("confidence", 8, "Take on a significant challenge publicly, without needing certainty first.",
      [
        { text: "Commit publicly to a challenging goal before you feel ready.", xp: 75 },
        { text: "Follow through even when it feels uncomfortable.", xp: 50 },
      ],
      { title: "Bet on Yourself", description: "Commit publicly to a challenging goal before you feel fully ready.", xp: 130 }),
    lvl("confidence", 9, "Help build up someone else's confidence.",
      [
        { text: "Encourage someone to attempt something they're unsure about.", xp: 50 },
        { text: "Point out a genuine strength they may not see in themselves.", xp: 50 },
      ]),
    lvl("confidence", 10, "Carry grounded, resilient confidence into everyday life.",
      [
        { text: "Reflect on how your confidence has changed over the past months.", xp: 75 },
        { text: "Take on a major challenge you would never have attempted before.", xp: 75 },
      ],
      { title: "Grounded Confidence", description: "Take on a major challenge you never would have attempted when you started.", xp: 150 }),
  ],

  mindfulness: [
    lvl("mindfulness", 1, "Try a short guided mindfulness practice.",
      [
        { text: "Complete one 3-minute guided mindfulness or breathing exercise.", xp: 10 },
        { text: "Notice how your body feels right now without judgment.", xp: 10 },
      ]),
    lvl("mindfulness", 2, "Build a short daily mindfulness habit.",
      [
        { text: "Practice mindfulness for 5 minutes, three days in a row.", xp: 25 },
        { text: "Notice one moment today where your mind was fully present.", xp: 10 },
      ]),
    lvl("mindfulness", 3, "Sustain a daily practice for a full week.",
      [
        { text: "Practice mindfulness daily for seven consecutive days.", xp: 25 },
        { text: "Notice how your stress levels shift across the week.", xp: 25 },
      ],
      { title: "Seven Days Present", description: "Complete a mindfulness practice every day for a full week.", xp: 80 }),
    lvl("mindfulness", 4, "Apply mindfulness to a specific stressful moment.",
      [
        { text: "Use a mindfulness technique in a real stressful moment.", xp: 25 },
        { text: "Reflect on whether it changed your reaction.", xp: 25 },
      ]),
    lvl("mindfulness", 5, "Maintain a consistent mindfulness practice for a month.",
      [
        { text: "Practice mindfulness at least four times weekly for four weeks.", xp: 50 },
        { text: "Extend a session to at least 10 minutes.", xp: 25 },
      ],
      { title: "One Month Mindful", description: "Maintain a consistent mindfulness practice across a full month.", xp: 100 }),
    lvl("mindfulness", 6, "Bring mindful awareness into an everyday routine activity.",
      [
        { text: "Practice mindful eating, walking, or another routine task, three times.", xp: 50 },
        { text: "Notice details you'd normally miss.", xp: 25 },
      ]),
    lvl("mindfulness", 7, "Use mindfulness to manage a difficult emotion in real time.",
      [
        { text: "Sit with a difficult emotion mindfully instead of avoiding it.", xp: 50 },
        { text: "Journal about what you noticed.", xp: 25 },
      ]),
    lvl("mindfulness", 8, "Sustain mindfulness practice through a genuinely busy or stressful period.",
      [
        { text: "Maintain your practice through a stressful week.", xp: 75 },
        { text: "Notice how it affected your resilience that week.", xp: 25 },
      ],
      { title: "Mindful Under Pressure", description: "Maintain your mindfulness practice through a genuinely stressful week.", xp: 130 }),
    lvl("mindfulness", 9, "Share mindfulness practice with someone else.",
      [
        { text: "Guide someone else through a short mindfulness exercise.", xp: 50 },
        { text: "Ask what they noticed afterward.", xp: 50 },
      ]),
    lvl("mindfulness", 10, "Sustain mindfulness as an ongoing, natural part of daily life.",
      [
        { text: "Maintain a regular practice for three consecutive months.", xp: 100 },
        { text: "Reflect on how your baseline awareness has changed.", xp: 50 },
      ],
      { title: "Present Master", description: "Sustain mindfulness as a natural, ongoing part of daily life for months.", xp: 150 }),
  ],

  // ---------------------------------------------------------------- Learning & Thinking
  "critical-thinking": [
    lvl("critical-thinking", 1, "Learn to separate facts from opinions.",
      [
        { text: "Identify three facts and three opinions in a news article.", xp: 10 },
        { text: "Learn the basics of a logical fallacy.", xp: 10 },
      ]),
    lvl("critical-thinking", 2, "Question your first assumption before accepting it.",
      [
        { text: "Catch yourself making an assumption and question it, twice.", xp: 25 },
        { text: "Ask 'how do I know this is true?' about one belief.", xp: 10 },
      ]),
    lvl("critical-thinking", 3, "Evaluate the credibility of a source before trusting it.",
      [
        { text: "Evaluate a source for bias, authority, and evidence.", xp: 25 },
        { text: "Compare two conflicting sources on the same topic.", xp: 25 },
      ],
      { title: "Question Everything", description: "Fact-check a claim you initially believed and document what you found.", xp: 90 }),
    lvl("critical-thinking", 4, "Break a problem into its component parts before solving it.",
      [
        { text: "Break a real problem into at least three sub-parts.", xp: 25 },
        { text: "Solve one sub-part before tackling the whole thing.", xp: 25 },
      ]),
    lvl("critical-thinking", 5, "Consider multiple perspectives before forming an opinion.",
      [
        { text: "Research two opposing viewpoints on a topic you care about.", xp: 50 },
        { text: "Write a short summary of the strongest argument from each side.", xp: 25 },
      ],
      { title: "Both Sides", description: "Research and fairly summarize two opposing viewpoints on a real issue.", xp: 110 }),
    lvl("critical-thinking", 6, "Identify logical fallacies in arguments you encounter.",
      [
        { text: "Spot a logical fallacy in an ad, article, or argument.", xp: 25 },
        { text: "Explain why it's flawed.", xp: 25 },
      ]),
    lvl("critical-thinking", 7, "Make a well-reasoned decision under uncertainty.",
      [
        { text: "Make a real decision by weighing pros, cons, and risks explicitly.", xp: 50 },
        { text: "Document your reasoning before knowing the outcome.", xp: 25 },
      ]),
    lvl("critical-thinking", 8, "Challenge a widely-held belief with well-reasoned analysis.",
      [
        { text: "Research a widely-held belief and evaluate the evidence behind it.", xp: 75 },
        { text: "Form your own well-reasoned conclusion.", xp: 50 },
      ],
      { title: "Independent Thinker", description: "Reach a well-reasoned conclusion on a topic by evaluating evidence yourself.", xp: 130 }),
    lvl("critical-thinking", 9, "Help someone else think through a complex decision.",
      [
        { text: "Help someone break down a hard decision using structured reasoning.", xp: 75 },
        { text: "Avoid simply giving them your opinion.", xp: 50 },
      ]),
    lvl("critical-thinking", 10, "Apply rigorous critical thinking as a default habit.",
      [
        { text: "Apply structured critical thinking to a major life decision.", xp: 100 },
        { text: "Reflect on how your thinking process has changed overall.", xp: 50 },
      ],
      { title: "Sharp Mind", description: "Apply structured, rigorous critical thinking to a major real decision.", xp: 150 }),
  ],

  focus: [
    lvl("focus", 1, "Complete one short task with zero distractions.",
      [
        { text: "Turn off notifications and work on one task for 10 minutes.", xp: 10 },
        { text: "Notice how many times you were tempted to check your phone.", xp: 10 },
      ]),
    lvl("focus", 2, "Extend a distraction-free work session to 20 minutes.",
      [
        { text: "Complete a 20-minute focused work session.", xp: 25 },
        { text: "Identify your biggest distraction and remove it.", xp: 10 },
      ]),
    lvl("focus", 3, "Use a structured focus technique consistently.",
      [
        { text: "Learn and try a focus technique (e.g. Pomodoro).", xp: 10 },
        { text: "Use it for three separate work sessions.", xp: 25 },
      ],
      { title: "First Focus Block", description: "Complete three structured focus sessions using a technique like Pomodoro.", xp: 80 }),
    lvl("focus", 4, "Sustain 45 minutes of deep focus on one task.",
      [
        { text: "Complete a 45-minute deep focus session.", xp: 25 },
        { text: "Track what broke your focus, if anything.", xp: 10 },
      ]),
    lvl("focus", 5, "Maintain focused work sessions consistently for a week.",
      [
        { text: "Complete a focused work session every day for a week.", xp: 50 },
        { text: "Note how your output changed compared to your normal week.", xp: 25 },
      ],
      { title: "Full Week Focused", description: "Complete a deep focus session every day for a full week.", xp: 100 }),
    lvl("focus", 6, "Recover focus quickly after an interruption.",
      [
        { text: "Practice a quick reset technique after being interrupted, three times.", xp: 50 },
        { text: "Reduce your average recovery time from an interruption.", xp: 25 },
      ]),
    lvl("focus", 7, "Sustain 90 minutes of deep, high-quality focus.",
      [
        { text: "Complete a 90-minute deep work session on a demanding task.", xp: 50 },
        { text: "Protect that session from all foreseeable interruptions in advance.", xp: 25 },
      ]),
    lvl("focus", 8, "Maintain strong focus even in a distracting environment.",
      [
        { text: "Complete a focused session in a genuinely distracting environment.", xp: 75 },
        { text: "Identify what technique made it possible.", xp: 25 },
      ],
      { title: "Focus Anywhere", description: "Complete a deep focus session in a genuinely distracting environment.", xp: 120 }),
    lvl("focus", 9, "Help someone else build a better focus habit.",
      [
        { text: "Teach someone a focus technique that has worked for you.", xp: 50 },
        { text: "Check in on how it worked for them.", xp: 50 },
      ]),
    lvl("focus", 10, "Sustain elite focus as a dependable daily habit.",
      [
        { text: "Maintain a consistent deep focus practice for three months.", xp: 100 },
        { text: "Reflect on how your relationship with distraction has changed.", xp: 50 },
      ],
      { title: "Unshakable Focus", description: "Sustain a strong deep-focus practice consistently for three months.", xp: 150 }),
  ],

  // ---------------------------------------------------------------- Productivity
  "time-management": [
    lvl("time-management", 1, "Understand where your time actually goes.",
      [
        { text: "Track how you spend your time for one full day.", xp: 10 },
        { text: "Identify one time-waster you weren't fully aware of.", xp: 10 },
      ]),
    lvl("time-management", 2, "Plan your day the night before or first thing in the morning.",
      [
        { text: "Write a simple plan for your day, three days in a row.", xp: 25 },
        { text: "Follow that plan at least 70% of the time.", xp: 10 },
      ]),
    lvl("time-management", 3, "Use a calendar or planner consistently.",
      [
        { text: "Put your commitments into a calendar or planner for one week.", xp: 25 },
        { text: "Check it every morning for a full week.", xp: 25 },
      ],
      { title: "First Full Week", description: "Plan and follow through on a full week using a calendar or planner.", xp: 90 }),
    lvl("time-management", 4, "Estimate task duration accurately.",
      [
        { text: "Estimate how long three tasks will take, then time them.", xp: 25 },
        { text: "Adjust your future estimates based on the results.", xp: 25 },
      ]),
    lvl("time-management", 5, "Protect focused time from unnecessary interruptions.",
      [
        { text: "Block out and protect two hours of focused time in one week.", xp: 50 },
        { text: "Say no to one unnecessary interruption or request.", xp: 25 },
      ],
      { title: "Protected Time", description: "Successfully protect a block of focused time from interruptions for a full week.", xp: 100 }),
    lvl("time-management", 6, "Balance competing priorities across a full week.",
      [
        { text: "Plan and balance work, rest, and personal time across a week.", xp: 50 },
        { text: "Reflect on what needed adjusting.", xp: 25 },
      ]),
    lvl("time-management", 7, "Recover gracefully when your schedule gets disrupted.",
      [
        { text: "Handle a disrupted schedule without abandoning your whole plan.", xp: 50 },
        { text: "Re-plan the rest of the day or week effectively.", xp: 25 },
      ]),
    lvl("time-management", 8, "Manage time well across a demanding, multi-week period.",
      [
        { text: "Maintain a working system through a demanding month.", xp: 75 },
        { text: "Identify what part of your system held up best.", xp: 25 },
      ],
      { title: "System That Sticks", description: "Maintain your time management system through a genuinely demanding month.", xp: 130 }),
    lvl("time-management", 9, "Help someone else build a workable time management system.",
      [
        { text: "Help someone set up a simple weekly planning system.", xp: 50 },
        { text: "Check in on how it's working for them after a week.", xp: 50 },
      ]),
    lvl("time-management", 10, "Sustain excellent time management as a long-term habit.",
      [
        { text: "Maintain your system consistently for three months.", xp: 100 },
        { text: "Reflect on how your relationship with time has changed.", xp: 50 },
      ],
      { title: "Time Master", description: "Sustain a working time management system consistently for three months.", xp: 150 }),
  ],

  "self-discipline": [
    lvl("self-discipline", 1, "Follow through on one small commitment to yourself.",
      [
        { text: "Set one small commitment and follow through on it today.", xp: 10 },
        { text: "Notice the moment you were tempted to skip it.", xp: 10 },
      ]),
    lvl("self-discipline", 2, "Follow through on a commitment for three days straight.",
      [
        { text: "Repeat a small commitment for three consecutive days.", xp: 25 },
        { text: "Identify what made it easier or harder each day.", xp: 10 },
      ]),
    lvl("self-discipline", 3, "Do something necessary but unenjoyable without delaying.",
      [
        { text: "Complete a task you've been avoiding, today.", xp: 25 },
        { text: "Do it before checking your phone or other distractions.", xp: 10 },
      ],
      { title: "No More Delay", description: "Complete a task you've been avoiding for at least a week.", xp: 80 }),
    lvl("self-discipline", 4, "Maintain a commitment for a full week despite low motivation.",
      [
        { text: "Follow through on a commitment for seven days straight.", xp: 50 },
        { text: "Push through at least one day you didn't feel like it.", xp: 25 },
      ]),
    lvl("self-discipline", 5, "Maintain a habit consistently for a month.",
      [
        { text: "Maintain a single habit consistently for four weeks.", xp: 50 },
        { text: "Recover quickly after any missed day.", xp: 25 },
      ],
      { title: "One Month Strong", description: "Maintain a single habit consistently, without giving up, for a full month.", xp: 100 }),
    lvl("self-discipline", 6, "Resist a specific short-term temptation in favor of a long-term goal.",
      [
        { text: "Choose a long-term goal over a tempting short-term option, three times.", xp: 50 },
        { text: "Reflect on how it felt to choose the harder option.", xp: 25 },
      ]),
    lvl("self-discipline", 7, "Maintain discipline through a genuinely difficult stretch.",
      [
        { text: "Stay disciplined through a stressful or low-motivation week.", xp: 50 },
        { text: "Identify what kept you going.", xp: 25 },
      ]),
    lvl("self-discipline", 8, "Sustain multiple disciplined habits at once.",
      [
        { text: "Maintain two or more habits simultaneously for a month.", xp: 75 },
        { text: "Adjust your systems so they don't compete with each other.", xp: 50 },
      ],
      { title: "Multiple Habits", description: "Maintain two or more meaningful habits simultaneously for a full month.", xp: 130 }),
    lvl("self-discipline", 9, "Help someone else stay accountable to their own commitment.",
      [
        { text: "Act as an accountability partner for someone else's goal.", xp: 50 },
        { text: "Check in with them consistently for two weeks.", xp: 50 },
      ]),
    lvl("self-discipline", 10, "Sustain strong self-discipline as a defining personal trait.",
      [
        { text: "Maintain a core set of disciplined habits for six months.", xp: 100 },
        { text: "Reflect on how discipline has changed what you believe you're capable of.", xp: 50 },
      ],
      { title: "Iron Will", description: "Sustain a core set of disciplined habits consistently for six months.", xp: 150 }),
  ],

  // ---------------------------------------------------------------- Financial
  budgeting: [
    lvl("budgeting", 1, "Understand exactly what you earn and spend.",
      [
        { text: "Write down your total monthly income.", xp: 10 },
        { text: "Track every expense for one week.", xp: 25 },
      ]),
    lvl("budgeting", 2, "Create a simple first budget.",
      [
        { text: "Categorize your spending into needs, wants, and savings.", xp: 25 },
        { text: "Create a simple budget for next month.", xp: 25 },
      ]),
    lvl("budgeting", 3, "Follow your budget for a full month.",
      [
        { text: "Track spending against your budget for a full month.", xp: 50 },
        { text: "Identify one category where you overspent.", xp: 10 },
      ],
      { title: "First Full Month", description: "Track your spending against a real budget for an entire month.", xp: 90 }),
    lvl("budgeting", 4, "Adjust your budget based on real data.",
      [
        { text: "Revise your budget based on last month's actual spending.", xp: 25 },
        { text: "Set one specific spending limit for a category you overspend in.", xp: 25 },
      ]),
    lvl("budgeting", 5, "Stay within budget for three consecutive months.",
      [
        { text: "Stay within your overall budget for three months in a row.", xp: 50 },
        { text: "Build a small buffer for unexpected expenses.", xp: 25 },
      ],
      { title: "Three Months Steady", description: "Stay within your overall budget for three consecutive months.", xp: 100 }),
    lvl("budgeting", 6, "Automate parts of your budgeting system.",
      [
        { text: "Set up automatic transfers to a savings category.", xp: 50 },
        { text: "Automate at least one recurring bill or savings action.", xp: 25 },
      ]),
    lvl("budgeting", 7, "Budget successfully around a large or irregular expense.",
      [
        { text: "Plan and budget for a large upcoming expense in advance.", xp: 50 },
        { text: "Cover it without going into debt or panic-cutting elsewhere.", xp: 25 },
      ]),
    lvl("budgeting", 8, "Maintain a healthy budget through a genuinely tight period.",
      [
        { text: "Navigate a financially tight month without abandoning your budget.", xp: 75 },
        { text: "Identify what adjustment helped the most.", xp: 25 },
      ],
      { title: "Tight Month, Steady Hand", description: "Successfully budget through a genuinely financially tight month.", xp: 120 }),
    lvl("budgeting", 9, "Help someone else build their first budget.",
      [
        { text: "Walk someone through building their first simple budget.", xp: 50 },
        { text: "Check in with them after two weeks.", xp: 50 },
      ]),
    lvl("budgeting", 10, "Sustain confident, adaptable budgeting long-term.",
      [
        { text: "Maintain a working budget system for six consecutive months.", xp: 100 },
        { text: "Reflect on how your relationship with money has changed.", xp: 50 },
      ],
      { title: "Budget Master", description: "Sustain a working, adaptable budgeting system for six months or more.", xp: 150 }),
  ],

  investing: [
    lvl("investing", 1, "Learn the basic vocabulary of investing.",
      [
        { text: "Learn the difference between a stock, bond, and index fund.", xp: 10 },
        { text: "Learn what compound interest means and why it matters.", xp: 10 },
      ]),
    lvl("investing", 2, "Understand your own risk tolerance and time horizon.",
      [
        { text: "Reflect on your risk tolerance and investment time horizon.", xp: 10 },
        { text: "Research one common beginner investing mistake to avoid.", xp: 25 },
      ]),
    lvl("investing", 3, "Open or review an investment account.",
      [
        { text: "Open a retirement or brokerage account, or review an existing one.", xp: 25 },
        { text: "Understand the fees associated with your account.", xp: 25 },
      ],
      { title: "Getting Started", description: "Open or thoroughly review a real investment account.", xp: 90 }),
    lvl("investing", 4, "Make your first intentional investment decision.",
      [
        { text: "Choose and make a first small, intentional investment.", xp: 50 },
        { text: "Document why you chose it.", xp: 10 },
      ]),
    lvl("investing", 5, "Build a simple, diversified investment approach.",
      [
        { text: "Learn the basics of diversification.", xp: 25 },
        { text: "Review your holdings for diversification across sectors or asset types.", xp: 50 },
      ],
      { title: "Not All Eggs, One Basket", description: "Review and adjust your investments for meaningful diversification.", xp: 100 }),
    lvl("investing", 6, "Set up consistent, automatic investing.",
      [
        { text: "Set up a recurring automatic contribution to an investment account.", xp: 50 },
        { text: "Maintain it for two consecutive months.", xp: 25 },
      ]),
    lvl("investing", 7, "Stay the course through market volatility.",
      [
        { text: "Hold steady through a period of market decline without panic-selling.", xp: 50 },
        { text: "Review your long-term plan instead of reacting emotionally.", xp: 25 },
      ]),
    lvl("investing", 8, "Understand and optimize the tax implications of your investments.",
      [
        { text: "Learn how your investment accounts are taxed.", xp: 50 },
        { text: "Make one adjustment to improve tax efficiency.", xp: 50 },
      ],
      { title: "Tax Smart", description: "Learn and apply one meaningful tax-efficiency improvement to your investments.", xp: 120 }),
    lvl("investing", 9, "Help someone else get started investing.",
      [
        { text: "Explain the basics of investing to someone new to it.", xp: 50 },
        { text: "Help them take their first concrete step.", xp: 50 },
      ]),
    lvl("investing", 10, "Maintain a mature, long-term investing strategy.",
      [
        { text: "Maintain consistent investing for six months or more.", xp: 100 },
        { text: "Review and refine your overall investing strategy.", xp: 50 },
      ],
      { title: "Long-Term Investor", description: "Maintain a consistent, thoughtful investing strategy for six months or more.", xp: 150 }),
  ],

  // ---------------------------------------------------------------- Technology
  coding: [
    lvl("coding", 1, "Write and run your first simple program.",
      [
        { text: "Install a code editor and run a 'Hello World' program.", xp: 10 },
        { text: "Learn what variables and basic data types are.", xp: 10 },
      ]),
    lvl("coding", 2, "Use variables, conditionals, and loops in small programs.",
      [
        { text: "Write a program that uses an if/else statement.", xp: 25 },
        { text: "Write a program that uses a loop.", xp: 25 },
      ]),
    lvl("coding", 3, "Build a small complete program from scratch.",
      [
        { text: "Build a small program that solves a real, simple problem.", xp: 50 },
        { text: "Debug at least one error in your own code.", xp: 25 },
      ],
      { title: "First Real Program", description: "Build and finish a small working program of your own design.", xp: 90 }),
    lvl("coding", 4, "Use functions to organize and reuse your code.",
      [
        { text: "Refactor a program to use functions instead of repeated code.", xp: 25 },
        { text: "Write a function that takes parameters and returns a value.", xp: 25 },
      ]),
    lvl("coding", 5, "Work with an external library or API.",
      [
        { text: "Use a third-party library or public API in a project.", xp: 50 },
        { text: "Read documentation to figure out how to use it correctly.", xp: 25 },
      ],
      { title: "Beyond the Basics", description: "Successfully integrate an external library or API into a project.", xp: 110 }),
    lvl("coding", 6, "Build a multi-file project with organized structure.",
      [
        { text: "Build a project spanning multiple files or modules.", xp: 50 },
        { text: "Use version control (e.g. git) to track your changes.", xp: 25 },
      ]),
    lvl("coding", 7, "Debug a genuinely tricky bug methodically.",
      [
        { text: "Track down and fix a bug that wasn't immediately obvious.", xp: 50 },
        { text: "Document what caused it and how you found it.", xp: 25 },
      ]),
    lvl("coding", 8, "Build and ship a complete project others can use.",
      [
        { text: "Finish a project polished enough for someone else to use.", xp: 75 },
        { text: "Get feedback from a real user or reader.", xp: 50 },
      ],
      { title: "Shipped It", description: "Finish and share a complete project that someone else actually uses.", xp: 130 }),
    lvl("coding", 9, "Help someone else learn to code.",
      [
        { text: "Explain a coding concept clearly to a beginner.", xp: 50 },
        { text: "Help them debug their own code without doing it for them.", xp: 50 },
      ]),
    lvl("coding", 10, "Build confidently across multiple projects and problem types.",
      [
        { text: "Complete a project noticeably more ambitious than your last.", xp: 100 },
        { text: "Reflect on how your problem-solving approach has changed.", xp: 50 },
      ],
      { title: "Builder", description: "Complete a project noticeably more ambitious than anything you'd built before.", xp: 150 }),
  ],

  "computer-literacy": [
    lvl("computer-literacy", 1, "Navigate a computer's basic file system confidently.",
      [
        { text: "Create, rename, move, and delete a file and folder.", xp: 10 },
        { text: "Learn five essential keyboard shortcuts.", xp: 10 },
      ]),
    lvl("computer-literacy", 2, "Use core productivity software comfortably.",
      [
        { text: "Create a document and a spreadsheet from scratch.", xp: 25 },
        { text: "Format text and use a formula in a spreadsheet.", xp: 25 },
      ]),
    lvl("computer-literacy", 3, "Manage files and backups responsibly.",
      [
        { text: "Organize your files into a logical folder structure.", xp: 25 },
        { text: "Set up a backup for your important files.", xp: 25 },
      ],
      { title: "Organized System", description: "Fully organize your digital files into a logical, backed-up structure.", xp: 90 }),
    lvl("computer-literacy", 4, "Troubleshoot common computer issues independently.",
      [
        { text: "Diagnose and fix a common computer issue without outside help.", xp: 25 },
        { text: "Learn what to try before asking someone else for help.", xp: 25 },
      ]),
    lvl("computer-literacy", 5, "Use cloud storage and collaboration tools effectively.",
      [
        { text: "Set up and use a cloud storage service.", xp: 25 },
        { text: "Collaborate with someone else on a shared document.", xp: 25 },
      ],
      { title: "Cloud Confident", description: "Set up and actively use cloud storage and a shared collaborative document.", xp: 90 }),
    lvl("computer-literacy", 6, "Customize your computer setup for your own workflow.",
      [
        { text: "Customize settings, shortcuts, or software to fit how you work.", xp: 50 },
        { text: "Install and configure one new productivity tool.", xp: 25 },
      ]),
    lvl("computer-literacy", 7, "Handle intermediate troubleshooting confidently.",
      [
        { text: "Solve an intermediate technical issue (networking, software conflict).", xp: 50 },
        { text: "Document the fix for future reference.", xp: 25 },
      ]),
    lvl("computer-literacy", 8, "Help others troubleshoot their own computer problems.",
      [
        { text: "Help someone else diagnose and fix a computer issue.", xp: 50 },
        { text: "Explain the fix in terms they understand.", xp: 50 },
      ],
      { title: "Go-To Tech Helper", description: "Successfully help someone else fix a real computer problem.", xp: 120 }),
    lvl("computer-literacy", 9, "Set up a full personal digital system (files, backups, security).",
      [
        { text: "Set up a complete personal system: backups, passwords, organization.", xp: 75 },
        { text: "Test that your backups actually work.", xp: 50 },
      ]),
    lvl("computer-literacy", 10, "Operate confidently across a wide range of tools and systems.",
      [
        { text: "Learn and competently use a new piece of software from scratch.", xp: 75 },
        { text: "Reflect on how your overall comfort with technology has changed.", xp: 50 },
      ],
      { title: "Digitally Fluent", description: "Confidently learn and use an entirely new piece of software on your own.", xp: 150 }),
  ],

  // ---------------------------------------------------------------- Practical Life
  cooking: [
    lvl("cooking", 1, "Cook one simple meal from a recipe.",
      [
        { text: "Follow a simple recipe from start to finish.", xp: 10 },
        { text: "Learn basic knife safety.", xp: 10 },
      ]),
    lvl("cooking", 2, "Cook a few simple meals without a recipe.",
      [
        { text: "Cook a simple meal from memory, no recipe.", xp: 25 },
        { text: "Season a dish to taste and adjust as you go.", xp: 10 },
      ]),
    lvl("cooking", 3, "Cook a balanced meal with protein, carbs, and vegetables.",
      [
        { text: "Cook a fully balanced meal from scratch.", xp: 25 },
        { text: "Time multiple components so they finish together.", xp: 25 },
      ],
      { title: "Balanced Plate", description: "Cook a complete, balanced meal with protein, carbs, and vegetables, timed together.", xp: 80 }),
    lvl("cooking", 4, "Learn and use several core cooking techniques.",
      [
        { text: "Practice one new technique (searing, roasting, sautéing).", xp: 25 },
        { text: "Use it successfully in a real meal.", xp: 25 },
      ]),
    lvl("cooking", 5, "Cook for yourself consistently instead of relying on takeout.",
      [
        { text: "Cook at least five meals in one week.", xp: 50 },
        { text: "Meal prep for two days in advance.", xp: 25 },
      ],
      { title: "Home Cook", description: "Cook at least five home-cooked meals in a single week.", xp: 100 }),
    lvl("cooking", 6, "Cook a meal for other people.",
      [
        { text: "Cook a full meal for friends or family.", xp: 50 },
        { text: "Get honest feedback on the meal.", xp: 25 },
      ]),
    lvl("cooking", 7, "Cook confidently without a recipe across a variety of dishes.",
      [
        { text: "Cook three different dishes from memory in one week.", xp: 50 },
        { text: "Adapt a recipe based on what ingredients you actually have.", xp: 25 },
      ]),
    lvl("cooking", 8, "Host and cook a multi-course meal.",
      [
        { text: "Plan and cook a multi-course meal for guests.", xp: 75 },
        { text: "Time everything so all courses come together well.", xp: 50 },
      ],
      { title: "Dinner Party", description: "Plan, cook, and serve a multi-course meal for guests.", xp: 130 }),
    lvl("cooking", 9, "Teach someone else a cooking skill.",
      [
        { text: "Teach someone a recipe or technique you've mastered.", xp: 50 },
        { text: "Help them cook it successfully themselves.", xp: 50 },
      ]),
    lvl("cooking", 10, "Cook confidently and creatively as a lifelong skill.",
      [
        { text: "Create an original recipe or meaningfully adapt an existing one.", xp: 75 },
        { text: "Reflect on how your relationship with cooking has changed.", xp: 75 },
      ],
      { title: "Home Chef", description: "Create and successfully cook an original recipe of your own design.", xp: 150 }),
  ],

  "first-aid": [
    lvl("first-aid", 1, "Learn the basics of assessing an emergency situation.",
      [
        { text: "Learn the basic steps of checking a scene and calling for help.", xp: 10 },
        { text: "Locate the first aid kit in your home.", xp: 10 },
      ]),
    lvl("first-aid", 2, "Learn how to treat minor cuts, burns, and scrapes.",
      [
        { text: "Learn proper wound cleaning and bandaging technique.", xp: 25 },
        { text: "Practice bandaging on yourself or a willing volunteer.", xp: 10 },
      ]),
    lvl("first-aid", 3, "Build or restock a proper first aid kit.",
      [
        { text: "Build or restock a complete first aid kit.", xp: 25 },
        { text: "Learn the expiration and replacement schedule for its contents.", xp: 10 },
      ],
      { title: "Ready Kit", description: "Build a fully stocked, organized first aid kit for your home.", xp: 80 }),
    lvl("first-aid", 4, "Learn to recognize signs of a serious medical emergency.",
      [
        { text: "Learn the warning signs of stroke, heart attack, and severe allergic reaction.", xp: 25 },
        { text: "Learn when to call emergency services versus self-treat.", xp: 10 },
      ]),
    lvl("first-aid", 5, "Get certified in CPR and basic first aid.",
      [
        { text: "Complete a certified CPR and first aid course.", xp: 75 },
        { text: "Practice CPR technique on a training manikin.", xp: 25 },
      ],
      { title: "Certified", description: "Complete an official CPR and first aid certification course.", xp: 130 }),
    lvl("first-aid", 6, "Learn to handle sprains, splints, and immobilization.",
      [
        { text: "Learn how to properly splint or immobilize an injured limb.", xp: 25 },
        { text: "Practice the technique with a volunteer.", xp: 25 },
      ]),
    lvl("first-aid", 7, "Learn to respond to choking and severe bleeding.",
      [
        { text: "Learn and practice the abdominal thrust technique.", xp: 25 },
        { text: "Learn how to control severe bleeding with direct pressure.", xp: 25 },
      ]),
    lvl("first-aid", 8, "Stay calm and act correctly during an actual minor emergency.",
      [
        { text: "Successfully respond to a real minor injury or medical situation.", xp: 75 },
        { text: "Reflect on what you'd do differently next time.", xp: 25 },
      ],
      { title: "Under Pressure", description: "Successfully and calmly respond to a real minor emergency situation.", xp: 130 }),
    lvl("first-aid", 9, "Teach basic first aid to someone else.",
      [
        { text: "Teach a friend or family member basic wound care or CPR steps.", xp: 50 },
        { text: "Make sure they know where your first aid kit is.", xp: 25 },
      ]),
    lvl("first-aid", 10, "Maintain up-to-date first aid skills as an ongoing responsibility.",
      [
        { text: "Renew or refresh your certification.", xp: 75 },
        { text: "Review and restock your first aid kit again.", xp: 25 },
      ],
      { title: "Prepared Protector", description: "Keep your certification and first aid kit current and ready year after year.", xp: 150 }),
  ],

  // ---------------------------------------------------------------- Relationships
  leadership: [
    lvl("leadership", 1, "Take initiative on a small group task.",
      [
        { text: "Volunteer to take charge of one small task in a group.", xp: 10 },
        { text: "Follow through on it completely.", xp: 25 },
      ]),
    lvl("leadership", 2, "Give clear direction to another person.",
      [
        { text: "Give someone clear, specific instructions on a task.", xp: 25 },
        { text: "Check that they understood before they started.", xp: 10 },
      ]),
    lvl("leadership", 3, "Motivate someone else to do their best work.",
      [
        { text: "Give genuine, specific encouragement to a teammate.", xp: 25 },
        { text: "Notice if it changed their effort or mood.", xp: 10 },
      ],
      { title: "First Team Win", description: "Lead a small group task to a successful, on-time completion.", xp: 90 }),
    lvl("leadership", 4, "Delegate a task instead of doing everything yourself.",
      [
        { text: "Delegate a real task to someone else.", xp: 25 },
        { text: "Resist the urge to micromanage it.", xp: 25 },
      ]),
    lvl("leadership", 5, "Lead a small group through a complete project.",
      [
        { text: "Lead a small group from planning through completion.", xp: 50 },
        { text: "Get feedback from the group on your leadership.", xp: 25 },
      ],
      { title: "Project Lead", description: "Lead a small team through an entire project from start to finish.", xp: 110 }),
    lvl("leadership", 6, "Handle a disagreement or conflict within your group.",
      [
        { text: "Mediate a disagreement between two people fairly.", xp: 50 },
        { text: "Help the group reach a resolution everyone can accept.", xp: 25 },
      ]),
    lvl("leadership", 7, "Make a difficult decision on behalf of a group.",
      [
        { text: "Make an unpopular but necessary decision for the group's benefit.", xp: 50 },
        { text: "Communicate the reasoning clearly to everyone affected.", xp: 25 },
      ]),
    lvl("leadership", 8, "Develop another person's skills as a leader would.",
      [
        { text: "Deliberately help someone grow in a specific skill over several weeks.", xp: 75 },
        { text: "Track their improvement and acknowledge it.", xp: 25 },
      ],
      { title: "Developing Others", description: "Deliberately help someone grow a real skill over several weeks.", xp: 130 }),
    lvl("leadership", 9, "Lead through a genuinely difficult or high-pressure situation.",
      [
        { text: "Lead a group through a real setback or high-pressure moment.", xp: 75 },
        { text: "Keep morale and focus intact.", xp: 50 },
      ]),
    lvl("leadership", 10, "Lead consistently and earn trust across multiple efforts.",
      [
        { text: "Successfully lead a second, larger project or group.", xp: 100 },
        { text: "Ask for honest feedback on your growth as a leader.", xp: 50 },
      ],
      { title: "Trusted Leader", description: "Successfully lead a second, larger project and gather honest feedback on your growth.", xp: 150 }),
  ],

  // ---------------------------------------------------------------- Learning & Thinking
  reading: [
    lvl("reading", 1, "Build a basic reading habit of a few minutes a day.",
      [
        { text: "Read for 10 minutes without checking your phone.", xp: 10 },
        { text: "Pick one book or long-form source you genuinely want to read.", xp: 10 },
      ]),
    lvl("reading", 2, "Read consistently several days a week.",
      [
        { text: "Read at least 15 minutes on four days in one week.", xp: 25 },
        { text: "Finish a full chapter or long article in one sitting.", xp: 25 },
      ]),
    lvl("reading", 3, "Finish complete books instead of abandoning them.",
      [
        { text: "Finish an entire book from start to end.", xp: 50 },
        { text: "Write a three-sentence summary of what it said.", xp: 10 },
      ],
      { title: "Finisher", description: "Finish a complete book you started, cover to cover.", xp: 80 }),
    lvl("reading", 4, "Read actively — highlight, question, and take notes.",
      [
        { text: "Annotate or take notes on a chapter as you read it.", xp: 25 },
        { text: "Write down two questions the text raised for you.", xp: 25 },
      ]),
    lvl("reading", 5, "Retain and explain what you read.",
      [
        { text: "Explain a book's core argument to someone else from memory.", xp: 50 },
        { text: "Read two books in one month.", xp: 50 },
      ],
      { title: "Two-a-Month", description: "Finish two books within a single month.", xp: 100 }),
    lvl("reading", 6, "Read harder material outside your comfort zone.",
      [
        { text: "Finish a book noticeably more demanding than your usual reading.", xp: 50 },
        { text: "Look up and learn five unfamiliar terms it used.", xp: 25 },
      ]),
    lvl("reading", 7, "Read comparatively across multiple sources.",
      [
        { text: "Read two sources with opposing views on the same topic.", xp: 50 },
        { text: "Write a short synthesis of where they agree and disagree.", xp: 50 },
      ]),
    lvl("reading", 8, "Sustain a serious reading practice for months.",
      [
        { text: "Maintain a consistent reading habit for two months.", xp: 75 },
        { text: "Keep a running log or notes system for what you read.", xp: 50 },
      ],
      { title: "Deep Reader", description: "Sustain a consistent, note-taking reading practice for two months.", xp: 130 }),
    lvl("reading", 9, "Share and discuss reading with others.",
      [
        { text: "Recommend a book with a thoughtful explanation of why.", xp: 50 },
        { text: "Join or start a discussion about a book you've read.", xp: 75 },
      ]),
    lvl("reading", 10, "Make reading a permanent engine for growth.",
      [
        { text: "Finish 12 or more books within a year-long stretch.", xp: 100 },
        { text: "Point to a real decision your reading changed.", xp: 75 },
      ],
      { title: "Lifelong Reader", description: "Read twelve or more books in a year and apply what you learned.", xp: 150 }),
  ],

  "problem-solving": [
    lvl("problem-solving", 1, "Learn to define a problem before attacking it.",
      [
        { text: "Write a one-sentence definition of a real problem you face.", xp: 10 },
        { text: "List what you know and don't know about it.", xp: 10 },
      ]),
    lvl("problem-solving", 2, "Generate multiple options instead of grabbing the first.",
      [
        { text: "Brainstorm five possible solutions to one problem.", xp: 25 },
        { text: "Pick one deliberately and note why.", xp: 25 },
      ]),
    lvl("problem-solving", 3, "Break big problems into solvable pieces.",
      [
        { text: "Decompose a real problem into three or more sub-problems.", xp: 25 },
        { text: "Solve the easiest sub-problem first and record the result.", xp: 25 },
      ],
      { title: "Divide and Conquer", description: "Fully solve a real problem by breaking it into smaller pieces.", xp: 90 }),
    lvl("problem-solving", 4, "Find root causes instead of treating symptoms.",
      [
        { text: "Use the 'five whys' technique on a recurring problem.", xp: 25 },
        { text: "Fix the root cause, not just the symptom, once.", xp: 25 },
      ]),
    lvl("problem-solving", 5, "Solve problems methodically under real constraints.",
      [
        { text: "Solve a real problem with a written plan: define, options, test, review.", xp: 50 },
        { text: "Document what worked and what you'd do differently.", xp: 50 },
      ],
      { title: "Methodical", description: "Take a real problem through a full written problem-solving cycle.", xp: 110 }),
    lvl("problem-solving", 6, "Handle problems with incomplete information.",
      [
        { text: "Make and test an assumption when facts are missing.", xp: 50 },
        { text: "Revise your approach based on what the test showed.", xp: 25 },
      ]),
    lvl("problem-solving", 7, "Solve problems involving other people and competing needs.",
      [
        { text: "Resolve a problem where two people wanted different outcomes.", xp: 75 },
        { text: "Get explicit agreement that the solution works for both.", xp: 50 },
      ]),
    lvl("problem-solving", 8, "Tackle a genuinely hard, multi-week problem.",
      [
        { text: "Work a complex problem across several weeks without abandoning it.", xp: 75 },
        { text: "Ship or implement the solution.", xp: 75 },
      ],
      { title: "The Long Game", description: "See a genuinely hard problem through from definition to shipped solution.", xp: 130 }),
    lvl("problem-solving", 9, "Coach others through their own problems.",
      [
        { text: "Guide someone through structuring their problem without solving it for them.", xp: 75 },
        { text: "Teach them one reusable technique.", xp: 50 },
      ]),
    lvl("problem-solving", 10, "Be the person people bring hard problems to.",
      [
        { text: "Successfully resolve a problem others had given up on.", xp: 100 },
        { text: "Reflect on how your problem-solving process has matured.", xp: 75 },
      ],
      { title: "Problem Master", description: "Crack a problem that others had already given up on.", xp: 150 }),
  ],

  // ---------------------------------------------------------------- Communication
  conversation: [
    lvl("conversation", 1, "Get comfortable with everyday small talk.",
      [
        { text: "Start three casual conversations this week.", xp: 10 },
        { text: "Learn two reliable openers that aren't about the weather.", xp: 10 },
      ]),
    lvl("conversation", 2, "Keep a conversation going with open questions.",
      [
        { text: "Use three open-ended questions in one conversation.", xp: 25 },
        { text: "Let someone finish a story without redirecting to yourself.", xp: 25 },
      ]),
    lvl("conversation", 3, "Move past small talk into real topics.",
      [
        { text: "Steer one conversation from small talk into something meaningful.", xp: 25 },
        { text: "Share something genuine about yourself in return.", xp: 25 },
      ],
      { title: "Beyond the Weather", description: "Turn a small-talk exchange into a genuinely interesting conversation.", xp: 80 }),
    lvl("conversation", 4, "Balance talking and listening naturally.",
      [
        { text: "Keep a conversation roughly 50/50 between you and them.", xp: 25 },
        { text: "Notice and rescue a conversation that was stalling.", xp: 25 },
      ]),
    lvl("conversation", 5, "Hold engaging conversations with people you just met.",
      [
        { text: "Have a 15-minute conversation with someone brand new.", xp: 50 },
        { text: "Remember and use their name and one detail later.", xp: 25 },
      ],
      { title: "Instant Rapport", description: "Hold an easy 15-minute conversation with a complete stranger.", xp: 100 }),
    lvl("conversation", 6, "Navigate group conversations smoothly.",
      [
        { text: "Contribute meaningfully to a group conversation of four or more.", xp: 50 },
        { text: "Draw a quiet person into the discussion.", xp: 25 },
      ]),
    lvl("conversation", 7, "Handle awkward moments and differences gracefully.",
      [
        { text: "Recover an awkward silence or misstep without fleeing.", xp: 50 },
        { text: "Disagree pleasantly and keep the conversation warm.", xp: 50 },
      ]),
    lvl("conversation", 8, "Connect across very different backgrounds and settings.",
      [
        { text: "Have a real conversation with someone from a very different world than yours.", xp: 75 },
        { text: "Find and explore unexpected common ground.", xp: 50 },
      ],
      { title: "Common Ground", description: "Build a genuine connection with someone whose background differs sharply from yours.", xp: 120 }),
    lvl("conversation", 9, "Make others better conversationalists around you.",
      [
        { text: "Host or anchor a gathering where conversation flows because of you.", xp: 75 },
        { text: "Help a shy friend shine in a group setting.", xp: 50 },
      ]),
    lvl("conversation", 10, "Be genuinely memorable in conversation.",
      [
        { text: "Have someone seek you out because they love talking with you.", xp: 100 },
        { text: "Reflect on how your conversational presence has changed.", xp: 75 },
      ],
      { title: "Magnetic", description: "Become the person people seek out for great conversation.", xp: 150 }),
  ],

  negotiation: [
    lvl("negotiation", 1, "Understand that most things are negotiable.",
      [
        { text: "Learn the difference between positions and interests.", xp: 10 },
        { text: "Identify one everyday situation you could have negotiated.", xp: 10 },
      ]),
    lvl("negotiation", 2, "Make your first small asks.",
      [
        { text: "Ask for something small you'd normally accept as fixed.", xp: 25 },
        { text: "Practice staying silent after making an ask.", xp: 25 },
      ]),
    lvl("negotiation", 3, "Prepare before you negotiate.",
      [
        { text: "Research fair value before a purchase or agreement.", xp: 25 },
        { text: "Write down your target, fallback, and walk-away point.", xp: 25 },
      ],
      { title: "First Win", description: "Negotiate a real discount, upgrade, or better term — however small.", xp: 90 }),
    lvl("negotiation", 4, "Understand the other side's interests.",
      [
        { text: "In one negotiation, ask questions before making any offer.", xp: 25 },
        { text: "Restate the other side's needs to their satisfaction.", xp: 25 },
      ]),
    lvl("negotiation", 5, "Negotiate something that matters.",
      [
        { text: "Negotiate a bill, rate, salary component, or major purchase.", xp: 75 },
        { text: "Document the outcome versus your prepared target.", xp: 25 },
      ],
      { title: "Real Stakes", description: "Complete a negotiation with meaningful money or terms on the line.", xp: 110 }),
    lvl("negotiation", 6, "Trade value instead of splitting differences.",
      [
        { text: "Close a deal by trading things each side values differently.", xp: 50 },
        { text: "Expand the pie once instead of just dividing it.", xp: 50 },
      ]),
    lvl("negotiation", 7, "Stay composed against hard tactics.",
      [
        { text: "Recognize and calmly counter a pressure tactic.", xp: 50 },
        { text: "Walk away once when the deal fell below your floor.", xp: 50 },
      ]),
    lvl("negotiation", 8, "Handle complex, multi-issue negotiations.",
      [
        { text: "Negotiate an agreement involving three or more issues at once.", xp: 75 },
        { text: "Keep the relationship strong after a tough negotiation.", xp: 75 },
      ],
      { title: "Deal Architect", description: "Successfully close a multi-issue negotiation with the relationship intact.", xp: 130 }),
    lvl("negotiation", 9, "Negotiate on behalf of others.",
      [
        { text: "Represent someone else's interests in a real negotiation.", xp: 75 },
        { text: "Coach a friend through preparing their own negotiation.", xp: 50 },
      ]),
    lvl("negotiation", 10, "Negotiate major agreements with consistent skill.",
      [
        { text: "Close a high-stakes negotiation you once would have avoided.", xp: 100 },
        { text: "Review your biggest negotiations and extract your principles.", xp: 75 },
      ],
      { title: "Master Dealmaker", description: "Close a high-stakes negotiation you would once have avoided entirely.", xp: 150 }),
  ],

  // ---------------------------------------------------------------- Relationships
  empathy: [
    lvl("empathy", 1, "Practice noticing other people's emotional states.",
      [
        { text: "Identify the mood of three people today from tone and body language.", xp: 10 },
        { text: "Learn the difference between empathy and sympathy.", xp: 10 },
      ]),
    lvl("empathy", 2, "Ask about feelings, not just facts.",
      [
        { text: "Ask someone how something felt, not just what happened.", xp: 25 },
        { text: "Resist offering a fix when someone shares a struggle.", xp: 25 },
      ]),
    lvl("empathy", 3, "Validate emotions even when you'd feel differently.",
      [
        { text: "Acknowledge someone's feeling without judging or correcting it.", xp: 25 },
        { text: "Say 'that makes sense' and mean it, once, when it's hard.", xp: 25 },
      ],
      { title: "Felt Understood", description: "Have someone tell you — unprompted — that you made them feel understood.", xp: 80 }),
    lvl("empathy", 4, "Take perspectives far from your own.",
      [
        { text: "Write a paragraph honestly arguing a view you disagree with.", xp: 25 },
        { text: "Ask someone with that view to check your understanding.", xp: 25 },
      ]),
    lvl("empathy", 5, "Support someone through a genuinely hard time.",
      [
        { text: "Be present for someone in distress without rushing them.", xp: 75 },
        { text: "Follow up with them days later.", xp: 25 },
      ],
      { title: "Steady Presence", description: "Support someone through a hard moment with presence, not solutions.", xp: 100 }),
    lvl("empathy", 6, "Stay empathetic during conflict with you.",
      [
        { text: "Reflect the other person's feelings during a disagreement with you.", xp: 50 },
        { text: "Find the legitimate need under a complaint aimed at you.", xp: 50 },
      ]),
    lvl("empathy", 7, "Read what isn't being said.",
      [
        { text: "Notice and gently name something someone was holding back.", xp: 50 },
        { text: "Check a nonverbal signal instead of assuming its meaning.", xp: 50 },
      ]),
    lvl("empathy", 8, "Hold empathy for difficult people.",
      [
        { text: "Understand the story behind someone whose behavior frustrates you.", xp: 75 },
        { text: "Change how you respond to them based on that understanding.", xp: 75 },
      ],
      { title: "Hard Mode", description: "Genuinely understand and adjust to someone you find difficult.", xp: 130 }),
    lvl("empathy", 9, "Help groups understand each other.",
      [
        { text: "Translate between two people talking past each other.", xp: 75 },
        { text: "Help a group hear a minority viewpoint fairly.", xp: 50 },
      ]),
    lvl("empathy", 10, "Make empathy your default way of meeting people.",
      [
        { text: "Get feedback from three people that you truly listen and understand.", xp: 100 },
        { text: "Reflect on how empathy has changed your closest relationships.", xp: 75 },
      ],
      { title: "Deeply Attuned", description: "Be known by the people around you as someone who truly understands.", xp: 150 }),
  ],

  "setting-boundaries": [
    lvl("setting-boundaries", 1, "Recognize where your boundaries are being crossed.",
      [
        { text: "List three situations that regularly drain or upset you.", xp: 10 },
        { text: "Identify what limit was missing in each.", xp: 10 },
      ]),
    lvl("setting-boundaries", 2, "Say no to small, low-stakes requests.",
      [
        { text: "Decline one small request without over-explaining.", xp: 25 },
        { text: "Notice the discomfort and let it pass without reversing.", xp: 25 },
      ]),
    lvl("setting-boundaries", 3, "State a boundary directly and kindly.",
      [
        { text: "Use a clear 'I' statement to set one boundary.", xp: 25 },
        { text: "Skip the apology when no apology is owed.", xp: 25 },
      ],
      { title: "First No", description: "Say a clean, kind no to something you'd usually cave on.", xp: 80 }),
    lvl("setting-boundaries", 4, "Protect your time and energy on a schedule.",
      [
        { text: "Block personal time in your calendar and defend it for a week.", xp: 25 },
        { text: "Turn off one channel of interruptions during that time.", xp: 25 },
      ]),
    lvl("setting-boundaries", 5, "Hold a boundary when someone pushes back.",
      [
        { text: "Restate a boundary calmly after it gets challenged.", xp: 75 },
        { text: "Follow through on the consequence you named.", xp: 25 },
      ],
      { title: "Holding Firm", description: "Keep a boundary intact through real pushback.", xp: 100 }),
    lvl("setting-boundaries", 6, "Set boundaries in your closest relationships.",
      [
        { text: "Have a boundary conversation with family or a close friend.", xp: 50 },
        { text: "Keep warmth in the relationship while the limit stands.", xp: 50 },
      ]),
    lvl("setting-boundaries", 7, "Set boundaries at work or in obligations.",
      [
        { text: "Renegotiate an unsustainable commitment honestly.", xp: 50 },
        { text: "Decline new work that would break your limits, with an alternative.", xp: 50 },
      ]),
    lvl("setting-boundaries", 8, "Maintain boundaries under sustained pressure.",
      [
        { text: "Hold your key boundaries through a demanding month.", xp: 75 },
        { text: "Repair any boundary you let slip, without self-blame.", xp: 75 },
      ],
      { title: "Unshakeable", description: "Keep your core boundaries intact through a genuinely demanding month.", xp: 130 }),
    lvl("setting-boundaries", 9, "Respect and support other people's boundaries.",
      [
        { text: "Accept someone's no gracefully and without pressure.", xp: 50 },
        { text: "Help someone else script a boundary they're scared to set.", xp: 75 },
      ]),
    lvl("setting-boundaries", 10, "Live inside boundaries that reflect your values.",
      [
        { text: "Audit your commitments and cut what violates your values.", xp: 100 },
        { text: "Reflect on how boundaries changed your energy and relationships.", xp: 75 },
      ],
      { title: "Well Guarded", description: "Restructure your commitments so your life fits your values.", xp: 150 }),
  ],

  // ---------------------------------------------------------------- Productivity
  "goal-setting": [
    lvl("goal-setting", 1, "Write goals down instead of keeping them in your head.",
      [
        { text: "Write down three things you actually want to achieve.", xp: 10 },
        { text: "Learn what makes a goal specific and measurable.", xp: 10 },
      ]),
    lvl("goal-setting", 2, "Turn a vague wish into a concrete goal.",
      [
        { text: "Rewrite one vague goal with a number and a date.", xp: 25 },
        { text: "Identify the very first physical action it requires.", xp: 25 },
      ]),
    lvl("goal-setting", 3, "Set and complete a two-week goal.",
      [
        { text: "Set a realistic two-week goal and write it where you'll see it.", xp: 25 },
        { text: "Complete it by the deadline.", xp: 25 },
      ],
      { title: "First Finish Line", description: "Set a two-week goal and actually cross the finish line.", xp: 90 }),
    lvl("goal-setting", 4, "Break a big goal into milestones.",
      [
        { text: "Split a three-month goal into monthly milestones.", xp: 25 },
        { text: "Define what 'done' looks like for each milestone.", xp: 25 },
      ]),
    lvl("goal-setting", 5, "Review progress on a schedule, not by accident.",
      [
        { text: "Do a weekly goal review for four straight weeks.", xp: 75 },
        { text: "Adjust one goal based on what the reviews showed.", xp: 25 },
      ],
      { title: "The Review Habit", description: "Hold a weekly goal review four weeks in a row.", xp: 100 }),
    lvl("goal-setting", 6, "Balance goals across life areas.",
      [
        { text: "Set one goal each in health, work, and relationships.", xp: 50 },
        { text: "Make progress on all three in the same month.", xp: 50 },
      ]),
    lvl("goal-setting", 7, "Complete a genuinely ambitious quarterly goal.",
      [
        { text: "Set a stretch goal for a full quarter with monthly checkpoints.", xp: 50 },
        { text: "Hit the goal or consciously renegotiate it — no silent abandonment.", xp: 75 },
      ]),
    lvl("goal-setting", 8, "Recover well when goals go off track.",
      [
        { text: "Diagnose why a goal stalled and restart it with a new plan.", xp: 75 },
        { text: "Kill one goal deliberately because it no longer fits.", xp: 50 },
      ],
      { title: "Course Correct", description: "Rescue a stalled goal with an honest diagnosis and a new plan.", xp: 130 }),
    lvl("goal-setting", 9, "Help someone else reach a goal.",
      [
        { text: "Help a friend define a measurable goal and first milestone.", xp: 50 },
        { text: "Check in with them until they hit it.", xp: 75 },
      ]),
    lvl("goal-setting", 10, "Run your year by goals you set and review yourself.",
      [
        { text: "Complete a full year-cycle: annual goals, quarterly reviews, honest scoring.", xp: 125 },
        { text: "Reflect on which goal changed your life most.", xp: 50 },
      ],
      { title: "Year of Intent", description: "Run a full year on written goals with quarterly reviews.", xp: 150 }),
  ],

  "habit-building": [
    lvl("habit-building", 1, "Understand how habits actually form.",
      [
        { text: "Learn the cue–routine–reward loop.", xp: 10 },
        { text: "Identify the cue behind one existing habit of yours.", xp: 10 },
      ]),
    lvl("habit-building", 2, "Start one tiny habit.",
      [
        { text: "Pick a habit that takes under two minutes and do it three days running.", xp: 25 },
        { text: "Attach it to an existing routine as its trigger.", xp: 25 },
      ]),
    lvl("habit-building", 3, "Keep a habit alive for two weeks.",
      [
        { text: "Maintain one habit for fourteen consecutive days.", xp: 25 },
        { text: "Track it visibly — chain, app, or paper.", xp: 25 },
      ],
      { title: "Fourteen Days", description: "Keep a single new habit unbroken for two full weeks.", xp: 90 }),
    lvl("habit-building", 4, "Design your environment to make habits easier.",
      [
        { text: "Remove one friction from a good habit (prep, placement, timing).", xp: 25 },
        { text: "Add one friction to a bad habit you want to weaken.", xp: 25 },
      ]),
    lvl("habit-building", 5, "Survive your first broken streak.",
      [
        { text: "Miss a day and restart the next day — never miss twice.", xp: 50 },
        { text: "Maintain the habit for a full month overall.", xp: 50 },
      ],
      { title: "Never Miss Twice", description: "Recover from a broken streak immediately and finish the month strong.", xp: 100 }),
    lvl("habit-building", 6, "Grow a tiny habit into a full-sized one.",
      [
        { text: "Scale a two-minute habit up to its real target size.", xp: 50 },
        { text: "Keep the scaled version going for three weeks.", xp: 50 },
      ]),
    lvl("habit-building", 7, "Run multiple habits without dropping any.",
      [
        { text: "Maintain three habits simultaneously for a month.", xp: 75 },
        { text: "Stack them so each triggers the next where possible.", xp: 50 },
      ]),
    lvl("habit-building", 8, "Break one entrenched bad habit.",
      [
        { text: "Replace a bad habit's routine while keeping its cue and reward.", xp: 100 },
        { text: "Stay clean of it for a month.", xp: 50 },
      ],
      { title: "The Swap", description: "Replace an entrenched bad habit with a better routine for a full month.", xp: 130 }),
    lvl("habit-building", 9, "Help someone else build a habit that sticks.",
      [
        { text: "Design a tiny-habit plan for a friend.", xp: 50 },
        { text: "Support them through their first month.", xp: 75 },
      ]),
    lvl("habit-building", 10, "Let your habits quietly run your growth.",
      [
        { text: "Maintain a core habit stack for six months.", xp: 125 },
        { text: "Point to a big outcome that your habits produced.", xp: 50 },
      ],
      { title: "Compound Interest", description: "Sustain a habit stack for six months and harvest a real outcome.", xp: 150 }),
  ],

  // ---------------------------------------------------------------- Financial
  saving: [
    lvl("saving", 1, "Start saving anything at all.",
      [
        { text: "Open or designate a separate savings account.", xp: 10 },
        { text: "Save any amount this week — even a few dollars.", xp: 10 },
      ]),
    lvl("saving", 2, "Make saving a monthly event.",
      [
        { text: "Save a fixed amount two months in a row.", xp: 25 },
        { text: "Learn what an emergency fund is and pick your target.", xp: 25 },
      ]),
    lvl("saving", 3, "Automate your savings.",
      [
        { text: "Set up an automatic transfer on payday.", xp: 25 },
        { text: "Leave the saved money untouched for a full month.", xp: 25 },
      ],
      { title: "Pay Yourself First", description: "Automate a payday transfer so saving happens before spending.", xp: 90 }),
    lvl("saving", 4, "Build a starter emergency cushion.",
      [
        { text: "Reach a starter emergency fund (e.g. one month of essentials or a set target).", xp: 50 },
        { text: "Keep it somewhere you won't casually spend it.", xp: 25 },
      ]),
    lvl("saving", 5, "Save toward a specific named goal.",
      [
        { text: "Define a savings goal with an amount and date.", xp: 25 },
        { text: "Fund it consistently for three months.", xp: 75 },
      ],
      { title: "Named and Funded", description: "Fund a specific savings goal for three consecutive months.", xp: 110 }),
    lvl("saving", 6, "Raise your savings rate.",
      [
        { text: "Increase your monthly savings amount by a meaningful step.", xp: 50 },
        { text: "Redirect one recurring expense into savings instead.", xp: 50 },
      ]),
    lvl("saving", 7, "Protect savings through a spending temptation.",
      [
        { text: "Keep a savings goal intact despite a genuine temptation to raid it.", xp: 75 },
        { text: "Cover an unexpected cost without touching your emergency fund.", xp: 50 },
      ]),
    lvl("saving", 8, "Complete a full emergency fund.",
      [
        { text: "Reach three or more months of essential expenses saved.", xp: 100 },
        { text: "Write your rules for what counts as an emergency.", xp: 50 },
      ],
      { title: "Safety Net", description: "Complete an emergency fund covering three months of essentials.", xp: 130 }),
    lvl("saving", 9, "Help someone else start saving.",
      [
        { text: "Help a friend set up their first automatic savings transfer.", xp: 75 },
        { text: "Share what finally made saving stick for you.", xp: 50 },
      ]),
    lvl("saving", 10, "Make saving an invisible, permanent default.",
      [
        { text: "Sustain a healthy savings rate for a full year.", xp: 125 },
        { text: "Fully fund a major goal from savings alone.", xp: 75 },
      ],
      { title: "Saved Up", description: "Fund a major life goal entirely from money you saved.", xp: 150 }),
  ],

  // ---------------------------------------------------------------- Technology
  "online-safety": [
    lvl("online-safety", 1, "Understand the basics of account security.",
      [
        { text: "Learn what makes a password strong and what phishing looks like.", xp: 10 },
        { text: "Check whether your email appears in a known data breach.", xp: 10 },
      ]),
    lvl("online-safety", 2, "Fix your weakest passwords.",
      [
        { text: "Replace your three most reused passwords with unique ones.", xp: 25 },
        { text: "Turn on two-factor authentication for your main email.", xp: 25 },
      ]),
    lvl("online-safety", 3, "Adopt a password manager.",
      [
        { text: "Set up a password manager and migrate five accounts into it.", xp: 25 },
        { text: "Generate unique passwords for every new account from now on.", xp: 25 },
      ],
      { title: "Locked Down", description: "Move your important accounts into a password manager with unique passwords.", xp: 90 }),
    lvl("online-safety", 4, "Secure your critical accounts fully.",
      [
        { text: "Enable two-factor auth on banking, email, and social accounts.", xp: 25 },
        { text: "Review and revoke old third-party app permissions.", xp: 25 },
      ]),
    lvl("online-safety", 5, "Tighten your privacy footprint.",
      [
        { text: "Audit privacy settings on your three most-used platforms.", xp: 50 },
        { text: "Remove personal data you no longer want public.", xp: 50 },
      ],
      { title: "Privacy Audit", description: "Complete a full privacy audit of your main online accounts.", xp: 100 }),
    lvl("online-safety", 6, "Spot and dodge real phishing attempts.",
      [
        { text: "Identify a real phishing message and report or delete it.", xp: 50 },
        { text: "Verify one 'urgent' request through a second channel before acting.", xp: 50 },
      ]),
    lvl("online-safety", 7, "Secure your devices and network.",
      [
        { text: "Enable device encryption and screen locks everywhere.", xp: 50 },
        { text: "Change your router's default credentials and update its firmware.", xp: 50 },
      ]),
    lvl("online-safety", 8, "Prepare for account compromise before it happens.",
      [
        { text: "Set up recovery codes and backup methods for critical accounts.", xp: 75 },
        { text: "Write a simple response plan for a hacked account.", xp: 75 },
      ],
      { title: "Breach Ready", description: "Build recovery paths and a response plan before you ever need them.", xp: 130 }),
    lvl("online-safety", 9, "Protect the people around you.",
      [
        { text: "Help a family member secure their accounts and devices.", xp: 75 },
        { text: "Teach someone how to recognize a scam message.", xp: 50 },
      ]),
    lvl("online-safety", 10, "Maintain strong security as an ongoing practice.",
      [
        { text: "Run a personal security review twice a year for a year.", xp: 125 },
        { text: "Stay current on one new threat and adapt to it.", xp: 75 },
      ],
      { title: "Guardian", description: "Sustain a twice-yearly personal security review practice.", xp: 150 }),
  ],

  // ---------------------------------------------------------------- Mental & Emotional
  "stress-management": [
    lvl("stress-management", 1, "Learn to notice stress early.",
      [
        { text: "Identify your three most common stress triggers.", xp: 10 },
        { text: "Notice where stress shows up in your body.", xp: 10 },
      ]),
    lvl("stress-management", 2, "Use one quick technique that works for you.",
      [
        { text: "Try three quick calming techniques and keep the best one.", xp: 25 },
        { text: "Use it during one real stress spike.", xp: 25 },
      ]),
    lvl("stress-management", 3, "Build a daily pressure-release valve.",
      [
        { text: "Add one daily decompression ritual (walk, stretch, journal).", xp: 25 },
        { text: "Keep it for a full week.", xp: 25 },
      ],
      { title: "Release Valve", description: "Keep a daily decompression ritual alive for one week.", xp: 80 }),
    lvl("stress-management", 4, "Reduce stress at the source, not just the symptom.",
      [
        { text: "Eliminate or renegotiate one recurring stressor.", xp: 25 },
        { text: "Say no to one new commitment during a full week.", xp: 25 },
      ]),
    lvl("stress-management", 5, "Get through a high-stress period without burning out.",
      [
        { text: "Keep sleep, food, and movement intact through a stressful week.", xp: 75 },
        { text: "Ask for help with one thing instead of absorbing it.", xp: 25 },
      ],
      { title: "Storm Weathered", description: "Come through a genuinely stressful week with your basics intact.", xp: 100 }),
    lvl("stress-management", 6, "Separate what you control from what you don't.",
      [
        { text: "Sort a current worry list into controllable and not.", xp: 50 },
        { text: "Act on one controllable and consciously release one that isn't.", xp: 50 },
      ]),
    lvl("stress-management", 7, "Perform under pressure when it counts.",
      [
        { text: "Use your techniques during a high-stakes event and stay effective.", xp: 75 },
        { text: "Debrief afterward: what worked, what didn't.", xp: 50 },
      ]),
    lvl("stress-management", 8, "Redesign your life to lower baseline stress.",
      [
        { text: "Make one structural change (schedule, role, environment) that lowers chronic stress.", xp: 100 },
        { text: "Measure the difference after a month.", xp: 50 },
      ],
      { title: "Structural Fix", description: "Make one structural life change that measurably lowers your baseline stress.", xp: 130 }),
    lvl("stress-management", 9, "Be a calming influence for others.",
      [
        { text: "Help someone else through an acute stress moment.", xp: 75 },
        { text: "Share your best techniques with someone who needs them.", xp: 50 },
      ]),
    lvl("stress-management", 10, "Sustain low reactivity through real life.",
      [
        { text: "Handle three months of normal chaos without a stress spiral.", xp: 125 },
        { text: "Reflect on how your relationship with pressure has changed.", xp: 50 },
      ],
      { title: "Unflappable", description: "Move through months of real-life pressure without spiraling.", xp: 150 }),
  ],

  // ---------------------------------------------------------------- Practical Life
  "basic-home-maintenance": [
    lvl("basic-home-maintenance", 1, "Know your home's essentials.",
      [
        { text: "Locate your water shut-off, breaker panel, and gas valve (if any).", xp: 10 },
        { text: "Assemble a basic toolkit: screwdrivers, hammer, pliers, tape, level.", xp: 10 },
      ]),
    lvl("basic-home-maintenance", 2, "Handle the simplest fixes.",
      [
        { text: "Tighten a loose screw, hinge, or handle somewhere in your home.", xp: 25 },
        { text: "Replace a lightbulb, filter, or battery you've been ignoring.", xp: 25 },
      ]),
    lvl("basic-home-maintenance", 3, "Hang and mount things properly.",
      [
        { text: "Hang something level using anchors appropriate to the wall.", xp: 25 },
        { text: "Learn to find a stud without guessing.", xp: 25 },
      ],
      { title: "On the Wall", description: "Mount something securely and level using the right anchors.", xp: 80 }),
    lvl("basic-home-maintenance", 4, "Fix common annoyances yourself.",
      [
        { text: "Stop a running toilet or dripping faucet.", xp: 25 },
        { text: "Silence a squeaky door or sticky drawer.", xp: 25 },
      ]),
    lvl("basic-home-maintenance", 5, "Do seasonal upkeep on a schedule.",
      [
        { text: "Create a simple seasonal maintenance checklist for your home.", xp: 50 },
        { text: "Complete one full season's checklist.", xp: 50 },
      ],
      { title: "Season Pass", description: "Complete a full seasonal maintenance checklist for your home.", xp: 100 }),
    lvl("basic-home-maintenance", 6, "Handle drywall, caulk, and paint.",
      [
        { text: "Patch a wall hole and repaint it invisibly.", xp: 50 },
        { text: "Re-caulk a bathroom or kitchen seam.", xp: 50 },
      ]),
    lvl("basic-home-maintenance", 7, "Do basic electrical and plumbing swaps safely.",
      [
        { text: "Replace a faucet, showerhead, or trap with the water off.", xp: 75 },
        { text: "Swap a light fixture or outlet cover with the breaker off.", xp: 50 },
      ]),
    lvl("basic-home-maintenance", 8, "Complete a small renovation project.",
      [
        { text: "Plan and finish a weekend-scale project (shelving, tiling repair, fixture upgrade).", xp: 100 },
        { text: "Stay on budget and document the steps.", xp: 50 },
      ],
      { title: "Weekend Project", description: "Take a small renovation from plan to finished, on budget.", xp: 130 }),
    lvl("basic-home-maintenance", 9, "Know when to DIY and when to call a pro.",
      [
        { text: "Get quotes, vet, and manage a professional for one job beyond your limit.", xp: 75 },
        { text: "Help a friend or neighbor with a repair they couldn't do.", xp: 50 },
      ]),
    lvl("basic-home-maintenance", 10, "Run your home like a well-maintained system.",
      [
        { text: "Keep your maintenance schedule running for a full year.", xp: 125 },
        { text: "Build a home manual: systems, model numbers, service dates.", xp: 75 },
      ],
      { title: "House Proud", description: "Maintain your home on schedule for a full year with a written manual.", xp: 150 }),
  ],
};
