import { SolutionPage } from "@/components/marketing/solution-page"
import { buildMetadata } from "@/lib/seo"

export const metadata = buildMetadata({
  title: "Identitätsprüfung – eID, VideoIdent & AutoIdent",
  description:
    "GwG-konforme Identifizierung natürlicher Personen für deutsche Finanzdienstleister: VideoIdent, AutoIdent, eID und NFC-Auslesung des Personalausweises in einer Plattform.",
  path: "/solutions/identity-verification",
  keywords: ["Identitätsprüfung", "VideoIdent", "AutoIdent", "eID", "GwG", "Onboarding"],
})

export default function Page() {
  return (
    <SolutionPage
      slug="identity-verification"
      eyebrow="Identitätsprüfung"
      title="Rechtssichere Identifizierung natürlicher Personen"
      heroDescription="Verifizieren Sie Neukunden nach den Vorgaben des Geldwäschegesetzes (§ 11–13 GwG) – wahlweise per VideoIdent, vollautomatisiertem AutoIdent oder eID-Auslesung. Alle Verfahren sind BaFin-akzeptiert und vollständig im deutschen Rechtsraum gehostet."
      introHeading="Ein Ident-Verfahren für jeden Anwendungsfall"
      introParagraphs={[
        "Die Identitätsprüfung bildet den Ausgangspunkt jeder Geschäftsbeziehung. KYC-WERK bündelt die relevanten Verfahren in einer einzigen Schnittstelle und wählt anhand von Risikoklasse, Produkt und Kundengruppe automatisch das passende Verfahren aus.",
        "Dokumentenechtheit, Gesichtsabgleich und Lebenderkennung laufen serverseitig in zertifizierten Rechenzentren in Frankfurt. So bleiben personenbezogene Daten jederzeit im europäischen Rechtsraum und unter Ihrer Kontrolle.",
      ]}
      introChecklist={[
        "VideoIdent mit geschulten Agenten und Aufzeichnung gemäß GwG",
        "AutoIdent mit NFC-Chip-Auslesung und Lebenderkennung",
        "eID-Anbindung des Personalausweises und elektronischen Aufenthaltstitels",
        "Prüfung von über 190 internationalen Ausweisdokumenten",
        "Manuelle Nachprüfung im Vier-Augen-Prinzip bei Auffälligkeiten",
      ]}
      features={[
        { iconName: "ScanFace", title: "Biometrischer Abgleich", body: "Gesichtsvergleich zwischen Ausweisbild und Selfie mit Passiv-Lebenderkennung zur Abwehr von Deepfakes und Masken." },
        { iconName: "Video", title: "VideoIdent", body: "Geführte Videoidentifikation durch geschultes Personal – inklusive revisionssicherer Aufzeichnung und Protokollierung." },
        { iconName: "Fingerprint", title: "AutoIdent & NFC", body: "Vollautomatisierte Prüfung rund um die Uhr mit Auslesung des Sicherheitschips im Personalausweis." },
        { iconName: "FileCheck2", title: "Dokumentenforensik", body: "Prüfung von Hologrammen, MRZ, Mikroschrift und UV-Merkmalen zur Erkennung manipulierter Dokumente." },
        { iconName: "Globe2", title: "Internationale Abdeckung", body: "Unterstützung von Reisepässen und Personalausweisen aus über 190 Ländern in mehr als 30 Sprachen." },
        { iconName: "ShieldCheck", title: "Prüfungssichere Akte", body: "Jeder Schritt wird mit Zeitstempel dokumentiert und ist für BaFin-Prüfungen jederzeit exportierbar." },
      ]}
      processSteps={[
        { title: "Initialisierung", body: "Kunde startet den Prozess über einen sicheren Link oder direkt in Ihrer App." },
        { title: "Dokumentenaufnahme", body: "Ausweis wird erfasst, auf Echtheit geprüft und ausgelesen." },
        { title: "Biometrie", body: "Gesichtsabgleich und Lebenderkennung bestätigen die Identität." },
        { title: "Freigabe", body: "Ergebnis fließt automatisiert in Ihr Fallmanagement und die Kundenakte." },
      ]}
      stats={[
        { value: "< 90 Sek.", label: "Ø Prüfdauer AutoIdent" },
        { value: "99,4 %", label: "Erkennungsgenauigkeit" },
        { value: "190+", label: "Länder abgedeckt" },
        { value: "24/7", label: "Verfügbarkeit" },
      ]}
      faqItems={[
        { q: "Sind die Verfahren GwG-konform?", a: "Ja. VideoIdent, AutoIdent und eID entsprechen den Anforderungen der §§ 11–13 GwG sowie den Auslegungs- und Anwendungshinweisen der BaFin zur Identifizierung." },
        { q: "Wo werden die Daten gespeichert?", a: "Sämtliche Daten werden ausschließlich in ISO-27001-zertifizierten Rechenzentren in Deutschland verarbeitet und gespeichert. Eine Übermittlung in Drittländer findet nicht statt." },
        { q: "Wie lange werden Identifikationsnachweise aufbewahrt?", a: "Die Aufbewahrung erfolgt gemäß den gesetzlichen Fristen des GwG (in der Regel fünf Jahre) und ist konfigurierbar an Ihre internen Richtlinien." },
        { q: "Lässt sich die Prüfung in unsere App integrieren?", a: "Ja. Über SDKs für iOS, Android und Web sowie eine REST-API binden Sie die Identitätsprüfung nahtlos in bestehende Kanäle ein." },
      ]}
    />
  )
}
