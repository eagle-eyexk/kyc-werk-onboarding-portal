import type { Metadata } from "next"
import { SITE } from "@/lib/site-config"

export function buildMetadata({
  title,
  description,
  path,
  keywords,
}: {
  title: string
  description: string
  path: string
  keywords?: string[]
}): Metadata {
  const url = `${SITE.url}${path === "/" ? "" : path}`
  const fullTitle = `${title} | ${SITE.name}`

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      locale: "de_DE",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    robots: { index: true, follow: true },
  }
}

// Alias for convenience
export const seoMetadata = ({
  title,
  description,
  slug,
  keywords,
}: {
  title: string
  description: string
  slug: string
  keywords?: string[]
}): Metadata => buildMetadata({ title, description, path: slug, keywords })
