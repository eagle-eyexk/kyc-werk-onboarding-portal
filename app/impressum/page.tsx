import { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageHero } from "@/components/marketing/page-hero"
import { SectionBand } from "@/components/marketing/sections"
import { seoMetadata } from "@/lib/seo"

export const metadata: Metadata = seoMetadata({
  title: "Impressum — KYC-WERK",
  description: "Impressum und Herausgeberinformation für KYC-WERK.",
  slug: "/impressum",
})

export default function ImpressumPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          title="Impressum"
          subtitle="Herausgeberinformation"
          breadcrumbs={[
            { label: "Startseite", href: "/" },
            { label: "Impressum" },
          ]}
        />

        <SectionBand>
          <div className="mx-auto max-w-4xl px-4 py-16">
            <div className="rounded-lg bg-white p-8 prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-navy mb-6">
                Angaben gemäß § 5 TMG
              </h2>

              <div className="mb-8">
                <h3 className="text-lg font-bold text-navy mb-3">
                  Anbieter und Verantwortlicher
                </h3>
                <p className="text-navy/70 mb-2">KYC-WERK GmbH</p>
                <p className="text-navy/70 mb-2">Friedrichstraße 123</p>
                <p className="text-navy/70 mb-2">10115 Berlin</p>
                <p className="text-navy/70 mb-2">Deutschland</p>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-bold text-navy mb-3">
                  Kontaktinformation
                </h3>
                <p className="text-navy/70 mb-2">
                  E-Mail:{" "}
                  <a href="mailto:legal@kyc-werk.example" className="text-gold">
                    legal@kyc-werk.example
                  </a>
                </p>
                <p className="text-navy/70 mb-2">
                  Telefon:{" "}
                  <a href="tel:+49301234567890" className="text-gold">
                    +49 30 123456789
                  </a>
                </p>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-bold text-navy mb-3">
                  Unternehmensangaben
                </h3>
                <p className="text-navy/70 mb-2">
                  Geschäftsführer: Dr. Max Mustermann, Jana Musterfrau
                </p>
                <p className="text-navy/70 mb-2">
                  Handelsregistereintrag: Registergericht: Berlin-Charlottenburg,
                  HRB 123456 B
                </p>
                <p className="text-navy/70 mb-2">
                  USt-IdNr.: DE 12 345 678 901
                </p>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-bold text-navy mb-3">
                  Berufsrechtliche Regelungen
                </h3>
                <p className="text-navy/70 mb-2">
                  KYC-WERK ist registriert bei der Industrie- und
                  Handelskammer Berlin als Compliance-Dienstleister.
                </p>
                <p className="text-navy/70 mb-2">
                  Es gelten die Regeln der Fairness und Transparenz gemäß BGB
                  und den Anforderungen des Telemediengesetzes (TMG).
                </p>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-bold text-navy mb-3">
                  Hinweis zu Inhalten
                </h3>
                <p className="text-navy/70 mb-2">
                  Die auf dieser Website bereitgestellten Inhalte dienen nur zu
                  Informationszwecken. Sie stellen keine rechtliche Beratung dar.
                  Für rechtliche Angelegenheiten konsultieren Sie bitte einen
                  qualifizierten Rechtsanwalt.
                </p>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-bold text-navy mb-3">
                  Haftungsausschluss
                </h3>
                <p className="text-navy/70 mb-2">
                  KYC-WERK übernimmt keine Haftung für Fehler, Auslassungen oder
                  Ungenauigkeiten in den bereitgestellten Informationen. Die
                  Nutzung dieser Website erfolgt auf eigenes Risiko des Nutzers.
                </p>
                <p className="text-navy/70 mb-2">
                  KYC-WERK ist nicht verantwortlich für Inhalte externer
                  Websites, auf die von dieser Website verlinkt wird.
                </p>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-bold text-navy mb-3">
                  Datenschutz
                </h3>
                <p className="text-navy/70 mb-2">
                  Informationen zur Verarbeitung personenbezogener Daten finden
                  Sie in unserer{" "}
                  <a href="/privacy-policy" className="text-gold">
                    Datenschutzerklärung
                  </a>
                  .
                </p>
              </div>

              <div className="mb-8 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-bold text-navy mb-3">Hinweis</h3>
                <p className="text-sm text-navy/60">
                  Dies ist eine Demo-Website für das KYC-WERK Onboarding-System.
                  Die hier angegebenen Kontaktinformationen und Unternehmensangaben
                  sind fiktiv für Demonstrationszwecke.
                </p>
              </div>
            </div>
          </div>
        </SectionBand>
      </main>
      <SiteFooter />
    </div>
  )
}
