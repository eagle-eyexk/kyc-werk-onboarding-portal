import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { JsonLd } from "@/components/json-ld"
import { SITE } from "@/lib/site-config"

export type Crumb = { label: string; href: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail = [{ label: "Start", href: "/" }, ...items]

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${SITE.url}${c.href === "/" ? "" : c.href}`,
    })),
  }

  return (
    <nav aria-label="Brotkrümelnavigation" className="border-b border-white/10 bg-navy-light/40">
      <div className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-4 py-3 text-xs sm:px-6 lg:px-8">
        {trail.map((c, i) => {
          const last = i === trail.length - 1
          return (
            <span key={c.href} className="flex shrink-0 items-center gap-1.5">
              {last ? (
                <span className="font-medium text-gold" aria-current="page">
                  {c.label}
                </span>
              ) : (
                <>
                  <Link href={c.href} className="text-white/60 transition-colors hover:text-white">
                    {c.label}
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5 text-white/30" aria-hidden="true" />
                </>
              )}
            </span>
          )
        })}
      </div>
      <JsonLd data={jsonLd} />
    </nav>
  )
}
