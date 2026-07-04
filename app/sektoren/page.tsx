import { Metadata } from "next"
import { Landmark, Building2, Briefcase, Users, DollarSign, Zap } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageHero } from "@/components/marketing/page-hero"
import { SectionBand, SectionHeading } from "@/components/marketing/sections"
import { CtaSection } from "@/components/marketing/cta-section"
import { seoMetadata } from "@/lib/seo"

export const metadata: Metadata = seoMetadata({
  title: "Industriesektoren — KYC-WERK",
  description:
    "Maßgeschneiderte KYC-Lösungen für Banken, Finanzdienstleister, Versicherungen und weitere Branchen.",
  slug: "/sektoren",
})

const sectors = [
  {
    icon: Landmark,
    title: "Banken & Finanzinstitute",
    description:
      "Vollständige KYC/KYB-Lösungen für Retail- und Investment-Banking mit erweiterten Sanktionsprüfungen.",
    features: ["Kundensorgfalt", "Sanktionsprüfung", "PEP-Screening"],
  },
  {
    icon: Building2,
    title: "Versicherungen",
    description:
      "Onboarding-Compliance für Versicherungsunternehmen mit Fokus auf Beneficial Owner Identification.",
    features: ["Risikoklassifizierung", "Fraud Detection", "Audit Trail"],
  },
  {
    icon: Briefcase,
    title: "Fintech & FinServ",
    description:
      "Schnelle und skalierbare Identitätsprüfung für digitale Finanzdienstleistungen und Payment-Provider.",
    features: ["API-Integration", "Echtzeit-Verifikation", "Mobile-First"],
  },
  {
    icon: Users,
    title: "Vermögensverwalter",
    description:
      "Erweiterte KYC für Private Banking und Wealth Management mit persistenter Überwachung.",
    features: ["Continuous Monitoring", "Relationship Mapping", "Risk Scoring"],
  },
  {
    icon: DollarSign,
    title: "Kryptobörsen & Blockchain",
    description:
      "Compliance-Ready Onboarding für digitale Assets mit vollständiger AML-Integration.",
    features: ["Wallet Screening", "Transaction Monitoring", "OFAC Compliance"],
  },
  {
    icon: Zap,
    title: "Alternative Investments",
    description:
      "KYC für Private Equity, Venture Capital und alternative Kapitalanlagen.",
    features: ["LP Onboarding", "Fund Compliance", "Document Management"],
  },
]

export default function SectorsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          title="Industriesektoren"
          subtitle="Spezialisierte KYC-Lösungen für verschiedene Branchen"
          breadcrumbs={[
            { label: "Startseite", href: "/" },
            { label: "Sektoren" },
          ]}
        />

        <SectionBand>
          <div className="mx-auto max-w-7xl px-4 py-16">
            <SectionHeading
              eyebrow="SPEZIALISIERTE LÖSUNGEN"
              title="Branchenspezifische Anforderungen"
              description="Jede Branche hat unterschiedliche Compliance-Anforderungen. Unsere Lösungen sind maßgeschneidert für spezifische Sektoren."
            />

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-12">
              {sectors.map((sector) => {
                const IconComponent = sector.icon
                return (
                  <div
                    key={sector.title}
                    className="rounded-lg bg-white p-8 shadow-institutional hover:shadow-lg transition-shadow"
                  >
                    <IconComponent className="h-10 w-10 text-gold mb-4" />
                    <h3 className="text-xl font-bold text-navy mb-2">
                      {sector.title}
                    </h3>
                    <p className="text-navy/70 mb-4 text-sm">
                      {sector.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {sector.features.map((feature) => (
                        <span
                          key={feature}
                          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gold/10 text-navy"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </SectionBand>

        <SectionBand variant="muted">
          <div className="mx-auto max-w-7xl px-4 py-16">
            <h2 className="mb-8 text-3xl font-bold text-navy">
              Warum KYC-WERK für Ihre Branche?
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-semibold text-navy mb-2">
                  ✓ Branchenspezifische Templates
                </h3>
                <p className="text-navy/70">
                  Vorkonfigurierte Checklisten und Workflows für Ihre spezifische
                  Branche und Geschäftstätigkeit.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2">
                  ✓ Regulatorisches Fachwissen
                </h3>
                <p className="text-navy/70">
                  Unser Team kennt die Anforderungen Ihrer Branche und der
                  Regulatoren in- und auswendig.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2">
                  ✓ Schnelle Implementierung
                </h3>
                <p className="text-navy/70">
                  Schneller Rollout mit bewährten Implementierungsmethoden und
                  Best Practices.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2">
                  ✓ Skalierbarkeit
                </h3>
                <p className="text-navy/70">
                  Von kleinen Fintech-Startups bis zu großen Finanzinstituten —
                  unser System skaliert mit Ihnen.
                </p>
              </div>
            </div>
          </div>
        </SectionBand>

        <CtaSection
          headline="Bereit, die richtige KYC-Lösung zu finden?"
          subheadline="Lassen Sie uns besprechen, wie KYC-WERK Ihre Compliance-Anforderungen erfüllt."
          buttonText="Kostenlos Demo buchen"
          buttonHref="/contact"
        />
      </main>
      <SiteFooter />
    </div>
  )
}
