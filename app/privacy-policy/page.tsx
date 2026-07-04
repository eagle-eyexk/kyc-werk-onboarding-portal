import { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageHero } from "@/components/marketing/page-hero"
import { SectionBand } from "@/components/marketing/sections"
import { seoMetadata } from "@/lib/seo"

export const metadata: Metadata = seoMetadata({
  title: "Datenschutzerklärung — KYC-WERK",
  description:
    "Datenschutzerklärung von KYC-WERK. Wie wir Ihre Daten schützen und verarbeiten.",
  slug: "/privacy-policy",
})

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          title="Datenschutzerklärung"
          subtitle="Wie wir Ihre Daten schützen"
          breadcrumbs={[
            { label: "Startseite", href: "/" },
            { label: "Datenschutz" },
          ]}
        />

        <SectionBand>
          <div className="mx-auto max-w-4xl px-4 py-16">
            <div className="rounded-lg bg-white p-8">
              <div className="space-y-8 text-navy/70">
                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    1. Überblick
                  </h2>
                  <p>
                    KYC-WERK ist verpflichtet, Ihre personenbezogenen Daten
                    gemäß EU-Datenschutzgrundverordnung (GDPR) und dem deutschen
                    Datenschutzgesetz (BDSG) zu schützen. Diese
                    Datenschutzerklärung erklärt, wie wir Ihre Daten sammeln,
                    nutzen und schützen.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    2. Verantwortlicher
                  </h2>
                  <p>
                    KYC-WERK GmbH, Friedrichstraße 123, 10115 Berlin,
                    Deutschland
                  </p>
                  <p>
                    Datenschutzbeauftragte:{" "}
                    <a href="mailto:privacy@kyc-werk.example" className="text-gold">
                      privacy@kyc-werk.example
                    </a>
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    3. Welche Daten sammeln wir?
                  </h2>
                  <p className="mb-3">Wir sammeln folgende Kategorien von Daten:</p>
                  <ul className="list-disc list-inside space-y-2 mb-3">
                    <li>
                      <strong>Identitätsdaten:</strong> Name, Adresse, Nationalität
                    </li>
                    <li>
                      <strong>Kontaktdaten:</strong> E-Mail, Telefon
                    </li>
                    <li>
                      <strong>Authentifizierungsdaten:</strong> Passwort-Hashes
                    </li>
                    <li>
                      <strong>Finanzielle Daten:</strong> Bankinformationen
                      (verschlüsselt)
                    </li>
                    <li>
                      <strong>Compliance-Daten:</strong> Screening-Ergebnisse,
                      KYC-Status
                    </li>
                    <li>
                      <strong>Protokolldaten:</strong> IP-Adressen, Zeitstempel,
                      Aktionen
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    4. Rechtsgrundlagen für die Verarbeitung
                  </h2>
                  <p className="mb-3">
                    Wir verarbeiten Ihre Daten auf Grundlage von:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Ihrer Zustimmung (Artikel 6 Abs. 1 a GDPR)</li>
                    <li>Vertragliche Erfordernis (Artikel 6 Abs. 1 b GDPR)</li>
                    <li>
                      Rechtliche Verpflichtungen (Artikel 6 Abs. 1 c GDPR) —
                      insbesondere GwG und AML
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    5. Speicherdauer
                  </h2>
                  <p>
                    Personenbezogene Daten werden so lange gespeichert, wie es
                    für den Zweck erforderlich ist. Für Compliance-Daten gilt
                    eine Aufbewahrungsfrist von mindestens 5 Jahren gemäß GwG.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    6. Sicherheitsmaßnahmen
                  </h2>
                  <p className="mb-3">
                    Wir implementieren folgende Sicherheitsmaßnahmen:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>
                      AES-256 Verschlüsselung für sensitive Daten at rest
                    </li>
                    <li>TLS 1.3 für Datenübertragung in transit</li>
                    <li>Regelmäßige Penetrationstests</li>
                    <li>ISO 27001 Zertifizierung</li>
                    <li>Zugriffskontrolle und Audit Trails</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    7. Ihre Rechte
                  </h2>
                  <p className="mb-3">
                    Sie haben folgende Rechte gemäß GDPR:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Recht auf Auskunft</li>
                    <li>Recht auf Berichtigung</li>
                    <li>Recht auf Löschung</li>
                    <li>Recht auf Einschränkung der Verarbeitung</li>
                    <li>Recht auf Datenportabilität</li>
                    <li>Recht auf Widerspruch</li>
                  </ul>
                  <p className="mt-3">
                    Kontaktieren Sie uns unter{" "}
                    <a href="mailto:privacy@kyc-werk.example" className="text-gold">
                      privacy@kyc-werk.example
                    </a>{" "}
                    um Ihre Rechte auszuüben.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    8. Weitergabe von Daten
                  </h2>
                  <p className="mb-3">
                    Wir teilen Ihre Daten nur mit:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>
                      Autorisierten Banken und Finanzinstituten (auf Grundlage
                      von Verträgen)
                    </li>
                    <li>
                      Behörden (auf Grundlage rechtlicher Anforderungen)
                    </li>
                    <li>Service-Providern (nur soweit notwendig)</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    9. Internationale Transfers
                  </h2>
                  <p>
                    Daten werden nur innerhalb der EU/EWR verarbeitet und
                    gespeichert, um Ihre Rechte zu schützen.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    10. Kontakt und Beschwerde
                  </h2>
                  <p className="mb-2">
                    Wenn Sie Fragen zu dieser Datenschutzerklärung haben,
                    kontaktieren Sie uns bitte:
                  </p>
                  <p>
                    Email:{" "}
                    <a href="mailto:privacy@kyc-werk.example" className="text-gold">
                      privacy@kyc-werk.example
                    </a>
                  </p>
                  <p className="mt-3">
                    Sie haben auch das Recht, sich bei der zuständigen
                    Datenschutzbehörde zu beschweren.
                  </p>
                </section>

                <section className="pt-8 border-t border-gray-200">
                  <p className="text-sm text-navy/50">
                    Letzte Aktualisierung: Juli 2026
                  </p>
                </section>
              </div>
            </div>
          </div>
        </SectionBand>
      </main>
      <SiteFooter />
    </div>
  )
}
