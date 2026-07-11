import { AppSidebar } from "@/components/layout/app-sidebar";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { OnboardingGuard } from "@/components/layout/onboarding-guard";
import { PageTransition } from "@/components/layout/page-transition";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <OnboardingGuard>
      <div className="min-h-dvh">
        <AppSidebar />
        <MobileNavigation />
        <main className="pt-14 pb-20 lg:pt-0 lg:pb-0 lg:pl-64">
          <PageTransition>
            <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
              {children}
            </div>
          </PageTransition>
        </main>
      </div>
    </OnboardingGuard>
  );
}
