import { SiteHeader } from "@/components/site-header"
import { OnboardingPortal } from "@/components/onboarding-portal"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-background bg-structural-grid">
      <SiteHeader />
      <main className="flex-1">
        <OnboardingPortal />
      </main>
      <SiteFooter />
    </div>
  )
}
