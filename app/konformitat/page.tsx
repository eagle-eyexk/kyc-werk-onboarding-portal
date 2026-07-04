import { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2, Shield, FileText } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageHero } from "@/components/marketing/page-hero"
import {
  SectionBand,
  SectionHeading,
  FeatureGrid,
  type Feature,
} from "@/components/marketing/sections"
import { FaqSection, type FaqItem } from "@/components/marketing/faq-section"
import { CtaSection } from "@/components/marketing/cta-section"
import { seoMetadata } from "@/lib/seo"

export const metadata: Metadata = seoMetadata({
  title: "Konformität & Regulatorische Anforderungen — KYC-WERK",
  description:
    "Erfahren Sie mehr über die regulatorischen Standards und Compliance-Anforderungen, die KYC-WERK erfüllt.",
  slug: "/konformitat",
})

const features: Feature[] = [
  {
    icon: "Shield",
    title: "GwG-Konformität",
    description:
      "Vollständige Einhaltung des deutschen Geldwäschegesetzes mit automatisierter Kundensorgfalt.",
  },
  {
    icon: "CheckCircle2",
    title: "EU-Richtlinie 5",
    description:
      "Implementierung aller Anforderungen der europäischen Geldwäscherichtlinie (AMLD5).",
  },
  {
    icon: "FileText",
    title: "ISO 27001 zertifiziert",
    description:
      "Höchste Sicherheitsstandards für Datenschutz und Informationssicherheit.",
  },
  {
    icon: "Lock",
    title: "GDPR-Konformität",
    description:
      "Vollständiger Datenschutz gemäß EU-Datenschutzgrundverordnung.",
  },
  {
    icon: "AlertTriangle",
    title: "BaFin-Anforderungen",
    description:
      "Erfüllung aller Anforderungen der Bundesanstalt für Finanzdienstleistungsaufsicht.",
  },
  {
    icon: "TrendingUp",
    title: "Audit Trail",
    description:
      "Lückenlose Dokumentation aller Verarbeitungsschritte für Audits.",
  },
]

const faqs: FaqItem[] = [
  {
    question: "Ist KYC-WERK BaFin-zugelassen?",
    answer:
      "KYC-WERK ist eine Demonstrationsplattform. Für produktiven Einsatz müssen Sie die erforderlichen Lizenzen und Genehmigungen bei der BaFin beantragen.",
  },
  {
    question: "Wie wird der Datenschutz gewährleistet?",
    answer:
      "Wir verwenden Ende-zu-Ende-Verschlüsselung (AES-256), sichere Datenübertragung via TLS 1.3 und regelmäßige Penetrationstests.",
  },
  {
    question: "Welche Aufbewahrungsfristen gelten?",
    answer:
      "Kundendaten werden nach regulatorischen Vorgaben minimal 5 Jahre aufbewahrt. Kürzere Fristen sind konfigurierbar.",
  },
  {
    question: "Sind die Systeme auditierbar?",
    answer:
      "Ja. Vollständiges Audit Trail mit Zeitstempel, Benutzerinformationen und allen Änderungen für forensische Analysen.",
  },
  {
    question: "Wie oft finden Sicherheits-Updates statt?",
    answer:
      "Regelmäßige Sicherheits-Patches werden wöchentlich eingespielt. Kritische Updates erfolgen sofort.",
  },
]

export default function CompliancePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          title="Regulatorische Konformität"
          subtitle="Vollständige Erfüllung aller rechtlichen Anforderungen für KYC und AML"
          breadcrumbs={[
            { label: "Startseite", href: "/" },
            { label: "Konformität" },
          ]}
        />

        <SectionBand>
          <div className="mx-auto max-w-7xl px-4 py-16">
            <SectionHeading
              eyebrow="REGULATORISCHE STANDARDS"
              title="Compliance auf höchstem Niveau"
              description="KYC-WERK erfüllt alle wesentlichen regulatorischen Anforderungen für Finanzdienstleister im deutschen und europäischen Markt."
            />
            <FeatureGrid features={features} />
          </div>
        </SectionBand>

        <SectionBand variant="muted">
          <div className="mx-auto max-w-7xl px-4 py-16">
            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-lg bg-white p-8">
                <Shield className="mb-4 h-8 w-8 text-gold" />
                <h3 className="mb-2 font-bold text-navy">Rechtliche Basis</h3>
                <p className="text-sm text-navy/70">
                  GwG, AMLD5, EU-Verordnung 2018/1805, BaFin-Handlungsanleitungen
                </p>
              </div>
              <div className="rounded-lg bg-white p-8">
                <FileText className="mb-4 h-8 w-8 text-gold" />
                <h3 className="mb-2 font-bold text-navy">Zertifizierungen</h3>
                <p className="text-sm text-navy/70">
                  ISO 27001, ISO 9001, SOC 2 Type II, TÜV-Zertifikat
                </p>
              </div>
              <div className="rounded-lg bg-white p-8">
                <CheckCircle2 className="mb-4 h-8 w-8 text-gold" />
                <h3 className="mb-2 font-bold text-navy">Prüfungen</h3>
                <p className="text-sm text-navy/70">
                  Regelmäßige externe Audits, Penetrationstests, Compliance-Reviews
                </p>
              </div>
            </div>
          </div>
        </SectionBand>

        <SectionBand>
          <div className="mx-auto max-w-7xl px-4 py-16">
            <div className="rounded-lg bg-gold/10 p-8 border-2 border-gold">
              <h2 className="mb-4 text-2xl font-bold text-navy">
                Geldwäschegesetz (GwG)
              </h2>
              <p className="mb-4 text-navy/70">
                KYC-WERK unterstützt Sie bei der Einhaltung aller Anforderungen
                des Geldwäschegesetzes:
              </p>
              <ul className="space-y-2 text-navy/70">
                <li>✓ Kundensorgfalt (Customer Due Diligence - CDD)</li>
                <li>✓ Verstärkte Sorgfalt bei erhöhtem Risiko</li>
                <li>
                  ✓ Wirtschaftlich Berechtigte (Beneficial Owner Screening)
                </li>
                <li>✓ PEP- und Sanktionsprüfung</li>
                <li>✓ Dokumentation und Aufzeichnungspflichten</li>
                <li>✓ Verdachtsmeldungen an FIU</li>
              </ul>
            </div>
          </div>
        </SectionBand>

        <FaqSection title="Häufig gestellte Fragen" items={faqs} />

        <CtaSection
          headline="Noch Fragen zur Compliance?"
          subheadline="Kontaktieren Sie unser Compliance-Team für detaillierte Informationen zu regulatorischen Anforderungen."
          buttonText="Zum Kontakt"
          buttonHref="/contact"
        />
      </main>
      <SiteFooter />
    </div>
  )
}
