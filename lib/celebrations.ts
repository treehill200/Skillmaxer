/**
 * Tasteful celebration effects for level-ups and achievement unlocks.
 * canvas-confetti is loaded lazily so it never runs during SSR.
 */

const BRAND_COLORS = ["#7c86ff", "#a78bfa", "#67e8f9", "#c4b5fd"];

async function fireConfetti(options: {
  particleCount: number;
  spread: number;
  startVelocity?: number;
  scalar?: number;
}): Promise<void> {
  if (typeof window === "undefined") return;
  const { default: confetti } = await import("canvas-confetti");
  confetti({
    ...options,
    origin: { y: 0.7 },
    colors: BRAND_COLORS,
    disableForReducedMotion: true,
    zIndex: 9999,
  });
}

export function celebrateLevelUp(): void {
  void fireConfetti({ particleCount: 80, spread: 70, startVelocity: 35 });
}

export function celebrateAchievement(): void {
  void fireConfetti({ particleCount: 120, spread: 100, startVelocity: 40, scalar: 1.1 });
}
