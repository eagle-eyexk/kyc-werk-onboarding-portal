import { Building2, Network, GaugeCircle, Workflow, FileSearch, Users } from "lucide-react"
import { SolutionPage, type SolutionData } from "@/components/marketing/solution-page"
import { buildMetadata } from "@/lib/seo"

export const metadata = buildMetadata({
  title: "KYC & KYB – Automatisiertes Kunden- und Unternehmens-Onboarding",
  description:
    "Automatisieren Sie Know-Your-Customer und Know-Your-Business: Wirtschaftlich Berechtigte, Handelsregisterabgleich, risikobasiertes Scoring und Fallmanagement in einer Plattform.",
  path: "/solutions/kyc-kyb",
  keywords: ["KYC", "KYB", "wirtschaftlich Berechtigter", "Transparenzregister", "Onboarding", "Fallmanagement"],
})

const data: SolutionData = {
  slug: "kyc-kyb",
  eyebrow: "KYC & KYB",
  title: "Kunden und Unternehmen strukturiert kennenlernen",
  heroDescription:
    "Von der natürlichen Person bis zur verschachtelten Konzernstruktur: KYC-WERK erhebt, prüft und bewertet alle sorgfaltspflichtigen Daten automatisiert – inklusive Ermittlung der wirtschaftlich Berechtigten und Abgleich mit dem Transparenzregister.",
  intro: {
    heading: "Vollständige Sorgfaltspflichten ohne Medienbrüche",
    paragraphs: [
      "Know-Your-Customer und Know-Your-Business gehören zusammen. Unsere Plattform führt beide Prozesse in einem Vorgang zusammen und reduziert manuelle Rückfragen durch strukturierte, geführte Datenerhebung.",
      "Für juristische Personen lösen wir die Beteiligungsstruktur bis zum wirtschaftlich Berechtigten auf, gleichen Handels- und Transparenzregister ab und erkennen Diskrepanzen automatisch. Das Ergebnis ist eine prüfungssichere, jederzeit aktualisierbare Kundenakte.",
    ],
    checklist: [
      "Automatische Ermittlung wirtschaftlich Berechtigter (UBO)",
      "Abgleich mit Handels-, Transparenz- und Vereinsregister",
      "Risikobasiertes Scoring nach § 10 GwG",
      "Konfigurierbare Workflows für Retail, Firmenkunden und Institutionen",
      "Automatische Wiedervorlage und periodische Überprüfung (Perpetual KYC)",
    ],
  },
  features: [
    { icon: Building2, title: "KYB-Datenerhebung", body: "Firmendaten, Rechtsform und Vertretungsberechtigung werden automatisiert aus amtlichen Registern gezogen." },
    { icon: Network, title: "UBO-Auflösung", body: "Grafische Darstellung verschachtelter Beteiligungsstrukturen bis zum wirtschaftlich Berechtigten." },
    { icon: GaugeCircle, title: "Risikoscoring", body: "Regelbasiertes und dynamisches Scoring nach GwG-Risikofaktoren mit vollständiger Nachvollziehbarkeit." },
    { icon: Workflow, title: "Fallmanagement", body: "Aufgaben, Fristen und Eskalationen in einem zentralen Cockpit mit Vier-Augen-Freigabe." },
    { icon: FileSearch, title: "Register-Abgleich", body: "Direkte Anbindung an Handelsregister und Transparenzregister mit Erkennung von Unstimmigkeiten." },
    { icon: Users, title: "Perpetual KYC", body: "Kontinuierliche Aktualisierung der Kundenakte statt starrer periodischer Reviews." },
  ],
  process: [
    { title: "Datenerhebung", body: "Geführte Erfassung von Personen- und Unternehmensdaten mit Registerabruf." },
    { title: "Struktur & UBO", body: "Beteiligungsstruktur wird aufgelöst und wirtschaftlich Berechtigte werden identifiziert." },
    { title: "Bewertung", body: "Risikoklasse wird ermittelt und dokumentiert, Auffälligkeiten werden markiert." },
    { title: "Freigabe & Monitoring", body: "Kundenakte wird freigegeben und in die laufende Überwachung überführt." },
  ],
  stats: [
    { value: "70 %", label: "weniger manuelle Prüfschritte" },
    { value: "5 Min.", label: "Ø Firmen-Onboarding" },
    { value: "100 %", label: "Register-Abdeckung DE" },
    { value: "GwG", label: "§ 10–15 konform" },
  ],
  faq: [
    { q: "Wie werden wirtschaftlich Berechtigte ermittelt?", a: "Wir lösen die Beteiligungsstruktur automatisiert über amtliche Register auf und wenden die Schwellenwerte des GwG (mehr als 25 % Anteile oder Stimmrechte) an. Bei fehlenden Angaben wird der fiktive wirtschaftlich Berechtigte dokumentiert." },
    { q: "Unterstützt die Plattform Perpetual KYC?", a: "Ja. Statt starrer periodischer Reviews aktualisieren wir Kundenakten ereignisbasiert, sobald sich relevante Register- oder Risikodaten ändern." },
    { q: "Lassen sich eigene Risikomodelle abbilden?", a: "Die Scoring-Regeln sind vollständig konfigurierbar und können an Ihre institutsindividuelle Risikoanalyse angepasst werden." },
    { q: "Ist eine Integration in bestehende Kernsysteme möglich?", a: "Über eine dokumentierte REST-API und Webhooks lässt sich die Plattform an Kernbanken- und CRM-Systeme anbinden." },
  ],
}

export default function Page() {
  return <SolutionPage data={data} />
}
