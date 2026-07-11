"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Rocket, Sparkles, SlidersHorizontal } from "lucide-react";

import type { CategoryId, LifeGoal } from "@/types";
import { LIFE_GOALS } from "@/types";
import { CATEGORIES } from "@/data/categories";
import { cn } from "@/lib/utils";
import { useSkillMaxer, type OnboardingMode } from "@/hooks/use-skillmaxer";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { SkillIcon } from "@/components/shared/skill-icon";
import { LoadingScreen } from "@/components/shared/loading-screen";

const RATING_LABELS = ["Just starting", "Beginner", "Some experience", "Fairly solid", "Strong"];

type Step = "name" | "goals" | "start-mode" | "assessment";

export default function OnboardingPage() {
  const router = useRouter();
  const { hydrated, state, completeOnboarding } = useSkillMaxer();

  const [step, setStep] = React.useState<Step>("name");
  const [name, setName] = React.useState("");
  const [goals, setGoals] = React.useState<LifeGoal[]>([]);
  const [ratings, setRatings] = React.useState<Partial<Record<CategoryId, number>>>({});

  React.useEffect(() => {
    if (hydrated && state.onboardingComplete) {
      router.replace("/dashboard");
    }
  }, [hydrated, state.onboardingComplete, router]);

  if (!hydrated || state.onboardingComplete) {
    return <LoadingScreen />;
  }

  const toggleGoal = (goal: LifeGoal) => {
    setGoals((prev) =>
      prev.includes(goal)
        ? prev.filter((g) => g !== goal)
        : prev.length < 3
          ? [...prev, goal]
          : prev
    );
  };

  const finish = (mode: OnboardingMode) => {
    completeOnboarding({
      name: name.trim(),
      goals,
      mode,
      ratings: mode === "assessment" ? ratings : undefined,
    });
    router.replace("/dashboard");
  };

  const stepIndex = ["name", "goals", "start-mode", "assessment"].indexOf(step);

  return (
    <div className="flex min-h-dvh flex-col items-center px-4 py-10">
      <Logo className="mb-10" />

      {/* Step indicator */}
      <div className="mb-8 flex items-center gap-2" aria-label={`Step ${stepIndex + 1} of 4`}>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i <= stepIndex ? "w-8 gradient-brand" : "w-4 bg-secondary"
            )}
            aria-hidden="true"
          />
        ))}
      </div>

      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {step === "name" && (
            <motion.div
              key="name"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
            >
              <h1 className="text-center text-2xl font-bold sm:text-3xl">
                Welcome. What should we call you?
              </h1>
              <p className="mt-2 text-center text-muted-foreground">
                Your name stays on this device — nothing is sent anywhere.
              </p>
              <form
                className="mx-auto mt-8 max-w-sm"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (name.trim()) setStep("goals");
                }}
              >
                <Label htmlFor="onboarding-name" className="sr-only">
                  Your name
                </Label>
                <Input
                  id="onboarding-name"
                  autoFocus
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={40}
                  className="h-12 text-center text-lg"
                />
                <Button
                  type="submit"
                  variant="brand"
                  size="lg"
                  className="mt-4 w-full"
                  disabled={!name.trim()}
                >
                  Continue
                  <ArrowRight className="size-4" />
                </Button>
              </form>
            </motion.div>
          )}

          {step === "goals" && (
            <motion.div
              key="goals"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
            >
              <h1 className="text-center text-2xl font-bold sm:text-3xl">
                Pick your three main goals
              </h1>
              <p className="mt-2 text-center text-muted-foreground">
                We’ll use these to suggest daily challenges. {goals.length}/3 selected.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {LIFE_GOALS.map((goal) => {
                  const selected = goals.includes(goal);
                  return (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => toggleGoal(goal)}
                      aria-pressed={selected}
                      className={cn(
                        "flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        selected
                          ? "border-primary/60 bg-primary/10 text-foreground"
                          : "border-border bg-card hover:border-primary/30 hover:bg-secondary/50",
                        !selected && goals.length >= 3 && "opacity-50"
                      )}
                    >
                      {goal}
                      <span
                        className={cn(
                          "flex size-5 items-center justify-center rounded-full border transition-colors",
                          selected
                            ? "gradient-brand border-transparent text-white"
                            : "border-border"
                        )}
                        aria-hidden="true"
                      >
                        {selected && <Check className="size-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-8 flex justify-between">
                <Button variant="ghost" onClick={() => setStep("name")}>
                  <ArrowLeft className="size-4" />
                  Back
                </Button>
                <Button
                  variant="brand"
                  onClick={() => setStep("start-mode")}
                  disabled={goals.length !== 3}
                >
                  Continue
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === "start-mode" && (
            <motion.div
              key="start-mode"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
            >
              <h1 className="text-center text-2xl font-bold sm:text-3xl">
                How do you want to start?
              </h1>
              <p className="mt-2 text-center text-muted-foreground">
                You can change any skill level later, so don’t overthink it.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => setStep("assessment")}
                  className="group rounded-xl border border-border bg-card p-5 text-left transition-all hover:border-primary/50 hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <SlidersHorizontal className="size-5" />
                  </span>
                  <h2 className="mt-3 font-semibold">Self-assessment</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Rate yourself in each category for personalized starting levels.
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Recommended
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => finish("demo")}
                  className="group rounded-xl border border-border bg-card p-5 text-left transition-all hover:border-primary/50 hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex size-10 items-center justify-center rounded-lg bg-chart-3/10 text-chart-3">
                    <Sparkles className="size-5" />
                  </span>
                  <h2 className="mt-3 font-semibold">Explore with demo data</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    See the app in action with realistic sample progress.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => finish("zero")}
                  className="group rounded-xl border border-border bg-card p-5 text-left transition-all hover:border-primary/50 hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex size-10 items-center justify-center rounded-lg bg-success/10 text-success">
                    <Rocket className="size-5" />
                  </span>
                  <h2 className="mt-3 font-semibold">Start from zero</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Every skill begins at Level 1. Earn everything yourself.
                  </p>
                </button>
              </div>
              <div className="mt-8">
                <Button variant="ghost" onClick={() => setStep("goals")}>
                  <ArrowLeft className="size-4" />
                  Back
                </Button>
              </div>
            </motion.div>
          )}

          {step === "assessment" && (
            <motion.div
              key="assessment"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
            >
              <h1 className="text-center text-2xl font-bold sm:text-3xl">
                Quick self-assessment
              </h1>
              <p className="mt-2 text-center text-muted-foreground">
                Rate yourself 1–5 in each area. This sets sensible starting levels —
                you can adjust any skill later.
              </p>
              <div className="mt-8 space-y-3">
                {CATEGORIES.map((category) => (
                  <Card key={category.id} className="py-0">
                    <CardContent className="flex flex-col gap-3 p-4 px-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <SkillIcon name={category.icon} className="size-4.5" />
                        </span>
                        <div>
                          <p className="text-sm font-medium">{category.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {ratings[category.id]
                              ? RATING_LABELS[(ratings[category.id] ?? 1) - 1]
                              : "Not rated"}
                          </p>
                        </div>
                      </div>
                      <div
                        className="flex gap-1.5"
                        role="radiogroup"
                        aria-label={`Rate yourself in ${category.name}`}
                      >
                        {[1, 2, 3, 4, 5].map((value) => {
                          const selected = ratings[category.id] === value;
                          return (
                            <button
                              key={value}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              aria-label={`${value} out of 5`}
                              onClick={() =>
                                setRatings((prev) => ({ ...prev, [category.id]: value }))
                              }
                              className={cn(
                                "size-9 rounded-lg border text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                selected
                                  ? "gradient-brand border-transparent text-white shadow-md shadow-primary/25"
                                  : "border-border hover:border-primary/40 hover:bg-secondary"
                              )}
                            >
                              {value}
                            </button>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="mt-8 flex justify-between">
                <Button variant="ghost" onClick={() => setStep("start-mode")}>
                  <ArrowLeft className="size-4" />
                  Back
                </Button>
                <Button
                  variant="brand"
                  size="lg"
                  onClick={() => finish("assessment")}
                  disabled={Object.keys(ratings).length < CATEGORIES.length}
                >
                  Start leveling up
                  <Rocket className="size-4" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
