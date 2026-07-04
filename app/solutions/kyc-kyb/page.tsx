import { SolutionPage } from "@/components/marketing/solution-page"
import { buildMetadata } from "@/lib/seo"

export const metadata = buildMetadata({
  title: "KYC & KYB – Automatisiertes Kunden- und Unternehmens-Onboarding",
  description:
    "Automatisieren Sie Know-Your-Customer und Know-Your-Business: Wirtschaftlich Berechtigte, Handelsregisterabgleich, risikobasiertes Scoring und Fallmanagement in einer Plattform.",
  path: "/solutions/kyc-kyb",
  keywords: ["KYC", "KYB", "wirtschaftlich Berechtigter", "Transparenzregister", "Onboarding", "Fallmanagement"],
})

export default function Page() {
  return (
    <SolutionPage
      slug="kyc-kyb"
      eyebrow="KYC & KYB"
      title="Kunden und Unternehmen strukturiert kennenlernen"
      heroDescription="Von der natürlichen Person bis zur verschachtelten Konzernstruktur: KYC-WERK erhebt, prüft und bewertet alle sorgfaltspflichtigen Daten automatisiert – inklusive Ermittlung der wirtschaftlich Berechtigten und Abgleich mit dem Transparenzregister."
      introHeading="Vollständige Sorgfaltspflichten ohne Medienbrüche"
      introParagraphs={[
        "Die Datenerhebung bei Neukunden ist zeitaufwändig. KYC-WERK nutzen, um strukturierte Fragebogen, API-Abgleiche und Drittdaten zusammenzubringen. Das System prüft automatisiert auf Plausibilität, Konsistenz und Risikoindikatoren.",
        "Für Unternehmen werden Gesellschafterstrukturen aufgelöst und die wirtschaftlich Berechtigten nach GwG § 3 ermittelt. Der Abgleich mit dem Transparenzregister und weiteren öffentlichen Registern erfolgt in Echtzeit.",
      ]}
      introChecklist={[
        "Digitale Fragebogen mit Smart Branching nach Kundentyp",
        "Automatische Datenerfassung aus Handelsregister, BvD und Bonitätsanbietern",
        "Ermittlung und Verifikation von Gesellschaftern und wirtschaftlich Berechtigten",
        "Risikobasiertes Scoring nach internen und regulatorischen Kriterien",
        "Integriertes Fallmanagement mit Genehmigungslogik",
      ]}
      features={[
        { iconName: "Building2", title: "Unternehmenserfassung", body: "Strukturierte Erfassung aller relevanten Unternehmensdaten und automatische Anreicherung mit Handelsregisterdaten." },
        { iconName: "Network", title: "Beteiligungsstruktur", body: "Visualisierung und Analyse von Gesellschafterstrukturen bis zur Aufdeckung echter wirtschaftlicher Kontrolle." },
        { iconName: "Users", title: "WiB-Ermittlung", body: "Automatisierte Ermittlung wirtschaftlich Berechtigter nach GwG § 3 mit Verifikation gegen das Transparenzregister." },
        { iconName: "GaugeCircle", title: "Risikoanalyse", body: "Automatisiertes Scoring von Kunden, Branchen, Ländern und Transaktionsmuster gegen interne und externe Risikodatensätze." },
        { iconName: "Workflow", title: "Fallmanagement", body: "Strukturierte Genehmigungsprozesse mit Vier-Augen-Prinzip, Audit-Trail und Eskalationen." },
        { iconName: "FileSearch", title: "Due-Diligence-Berichte", body: "Automatisch generierte KYC/KYB-Reports, exportierbar in alle gängigen Dokumentenmanagementsysteme." },
      ]}
      processSteps={[
        { title: "Erfassung", body: "Digitale Datenerfassung über strukturierte Formulare oder API-Upload." },
        { title: "Anreicherung", body: "Automatisierter Abgleich und Anreicherung mit Registerdaten und Adresdaten." },
        { title: "Analyse", body: "Risikobewerung und Überprüfung gegen interne Regelwerke und Sanktionslisten." },
        { title: "Genehmigung", body: "Fallmanagement und dokumentierte Freigabe durch autorisierte Mitarbeiter." },
      ]}
      stats={[
        { value: "< 5 Min.", label: "Erfassungsdauer" },
        { value: "95 %", label: "Automatisierungsrate" },
        { value: "100+", label: "Datenquellen" },
        { value: "Echtzeit", label: "Register-Abgleich" },
      ]}
      faqItems={[
        { q: "Wie erfolgt die Identifizierung des wirtschaftlich Berechtigten?", a: "KYC-WERK ermittelt WiBs gemäß GwG § 3 Abs. 1 durch Abfrage, Analyse der Eigentumsstruktur und Abgleich mit dem Transparenzregister." },
        { q: "Sind die Datenquellen aktuell?", a: "Ja. Abgleiche mit Handelsregister, dem Transparenzregister, Bonitätsanbietern und Adressdaten erfolgen tagesaktuell." },
        { q: "Kann das System in bestehende Systeme integriert werden?", a: "Ja. Über REST-API, File-basierte Integration oder vordefinierte Konnektoren zu gängigen Core Banking-Systemen." },
        { q: "Wie werden Widersprüche zwischen Kundenangaben und Registerdaten behandelt?", a: "Diese werden automatisch flagged. Die weitere Verarbeitung erfolgt mit erweiterten Due-Diligence-Anforderungen nach Fallmanagement-Regeln." },
      ]}
    />
  )
}
