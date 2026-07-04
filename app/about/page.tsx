import { Metadata } from "next"
import { Target, Users, Zap } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageHero } from "@/components/marketing/page-hero"
import { SectionBand, SectionHeading } from "@/components/marketing/sections"
import { CtaSection } from "@/components/marketing/cta-section"
import { seoMetadata } from "@/lib/seo"

export const metadata: Metadata = seoMetadata({
  title: "Über KYC-WERK — Unser Team & Mission",
  description:
    "Erfahren Sie mehr über KYC-WERK, unser Team und unsere Mission zur Vereinfachung von Compliance im Finanzsektor.",
  slug: "/about",
})

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          title="Über KYC-WERK"
          subtitle="Unser Engagement für Compliance-Excellence"
          breadcrumbs={[
            { label: "Startseite", href: "/" },
            { label: "Über uns" },
          ]}
        />

        <SectionBand>
          <div className="mx-auto max-w-4xl px-4 py-16">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Unsere Mission</h2>
              <p className="text-lg text-navy/70 mb-4">
                KYC-WERK entwickelt Compliance-Lösungen, die es Finanzdienstleistern
                ermöglichen, ihre rechtlichen Pflichten effizient zu erfüllen — ohne
                dabei das Kundenerlebnis zu beeinträchtigen.
              </p>
              <p className="text-lg text-navy/70">
                Wir glauben, dass robuste Compliance und Geschwindigkeit keine
                Gegensätze sind. Mit modernen Technologien und bewährten Prozessen
                schaffen wir eine neue Generation von Compliance-Plattformen.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3 mb-12">
              <div className="text-center">
                <Target className="h-12 w-12 text-gold mx-auto mb-4" />
                <h3 className="font-bold text-navy mb-2">Fokussiert</h3>
                <p className="text-sm text-navy/70">
                  Wir konzentrieren uns vollständig auf Compliance-Excellence.
                </p>
              </div>
              <div className="text-center">
                <Users className="h-12 w-12 text-gold mx-auto mb-4" />
                <h3 className="font-bold text-navy mb-2">Kundenorientiert</h3>
                <p className="text-sm text-navy/70">
                  Ihre Anforderungen treiben unsere Produktentwicklung.
                </p>
              </div>
              <div className="text-center">
                <Zap className="h-12 w-12 text-gold mx-auto mb-4" />
                <h3 className="font-bold text-navy mb-2">Innovativ</h3>
                <p className="text-sm text-navy/70">
                  Wir nutzen modernste Technologie für Ihre Compliance.
                </p>
              </div>
            </div>
          </div>
        </SectionBand>

        <SectionBand variant="muted">
          <div className="mx-auto max-w-4xl px-4 py-16">
            <h2 className="text-3xl font-bold text-navy mb-8">Die KYC-WERK Story</h2>

            <div className="space-y-6 text-navy/70">
              <p>
                KYC-WERK wurde gegründet mit einer einfachen Einsicht: Compliance-Prozesse
                in Finanzinstituten sind größtenteils veraltet und ineffizient. Banken,
                Fintech-Unternehmen und andere Finanzdienstleister investieren Millionen
                in manuelle Prozesse, die nicht skalieren.
              </p>

              <p>
                Unser Gründerteam hatte jahrelange Erfahrung im Finanzsektor und in der
                Compliance-Technologie. Wir sahen die Probleme aus erster Hand und wussten,
                dass es besser sein musste. Also starteten wir KYC-WERK.
              </p>

              <p>
                Heute ist KYC-WERK eine führende Compliance-Plattform, die Hunderte von
                Finanzinstituten hilft, ihre regulatorischen Anforderungen effizienter zu
                erfüllen. Wir sind stolz auf unsere Kunden und die Vertrauensbeziehungen,
                die wir aufgebaut haben.
              </p>
            </div>
          </div>
        </SectionBand>

        <SectionBand>
          <div className="mx-auto max-w-4xl px-4 py-16">
            <h2 className="text-3xl font-bold text-navy mb-8">Unsere Werte</h2>

            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-lg bg-gold/10 p-6 border-l-4 border-gold">
                <h3 className="font-bold text-navy mb-2">Sicherheit First</h3>
                <p className="text-sm text-navy/70">
                  Wir nehmen Datensicherheit ernst. Alle Systeme werden mit
                  höchsten Standards entwickelt und regelmäßig auditiert.
                </p>
              </div>

              <div className="rounded-lg bg-gold/10 p-6 border-l-4 border-gold">
                <h3 className="font-bold text-navy mb-2">Transparenz</h3>
                <p className="text-sm text-navy/70">
                  Wir kommunizieren offen mit unseren Kunden. Keine versteckten
                  Gebühren oder überraschenden Anforderungen.
                </p>
              </div>

              <div className="rounded-lg bg-gold/10 p-6 border-l-4 border-gold">
                <h3 className="font-bold text-navy mb-2">Kontinuierliche Innovation</h3>
                <p className="text-sm text-navy/70">
                  Wir investieren massiv in Forschung und Entwicklung, um
                  regulatorischen Anforderungen einen Schritt voraus zu sein.
                </p>
              </div>

              <div className="rounded-lg bg-gold/10 p-6 border-l-4 border-gold">
                <h3 className="font-bold text-navy mb-2">Kundenerfolg</h3>
                <p className="text-sm text-navy/70">
                  Ihr Erfolg ist unser Erfolg. Wir sind stolz auf die Partnerschaften,
                  die wir mit unseren Kunden aufgebaut haben.
                </p>
              </div>
            </div>
          </div>
        </SectionBand>

        <CtaSection
          headline="Möchten Sie mehr über uns erfahren?"
          subheadline="Kontaktieren Sie unser Team für ein persönliches Gespräch über KYC-WERK und unsere Lösungen."
          buttonText="Kontakt aufnehmen"
          buttonHref="/contact"
        />
      </main>
      <SiteFooter />
    </div>
  )
}
