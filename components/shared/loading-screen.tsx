import { LogoMark } from "@/components/shared/logo";

export function LoadingScreen() {
  return (
    <div
      className="flex min-h-dvh items-center justify-center"
      role="status"
      aria-label="Loading"
    >
      <div className="flex flex-col items-center gap-4">
        <LogoMark className="size-12 animate-pulse" />
        <span className="sr-only">Loading SkillMaxer…</span>
      </div>
    </div>
  );
}
