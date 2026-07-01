import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs"

export function MarketingLayout({
  breadcrumbs,
  children,
}: {
  breadcrumbs: Crumb[]
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <Breadcrumbs items={breadcrumbs} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  )
}
