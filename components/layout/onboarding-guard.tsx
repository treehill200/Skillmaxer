"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { LoadingScreen } from "@/components/shared/loading-screen";

/**
 * Redirects to onboarding if the user hasn't completed it yet.
 * Renders a branded loading screen until localStorage has hydrated,
 * so there's never a flash of wrong content or a hydration mismatch.
 */
export function OnboardingGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { hydrated, state } = useSkillMaxer();

  React.useEffect(() => {
    if (hydrated && !state.onboardingComplete) {
      router.replace("/onboarding");
    }
  }, [hydrated, state.onboardingComplete, router]);

  if (!hydrated || !state.onboardingComplete) {
    return <LoadingScreen />;
  }

  return <>{children}</>;
}
