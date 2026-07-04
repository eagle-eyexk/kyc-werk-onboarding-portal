import { buildMetadata } from "@/lib/seo"
import { ClientPartnersContent } from "@/components/client-partners-content"

export const metadata = buildMetadata({
  title: "Partnerbanken – Vertrauenswürdige Finanzinstitute",
  description:
    "KYC-WERK wird von führenden deutschen Banken vertraut. Erfahren Sie mehr über unsere Partnerschaft mit Großbanken, Regionalbanken und Spezialbanken.",
  path: "/partners",
  keywords: ["Partnerbanken", "Deutsche Banken", "Finanzdienstleister", "Banking-Technologie"],
})

export default function PartnersPage() {
  return <ClientPartnersContent />
}
