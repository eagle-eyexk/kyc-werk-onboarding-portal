import { Activity, Bell, Radar, SlidersHorizontal, FileBarChart, ShieldAlert } from "lucide-react"
import { SolutionPage, type SolutionData } from "@/components/marketing/solution-page"
import { buildMetadata } from "@/lib/seo"

export const metadata = buildMetadata({
  title: "AML-Transaktionsmonitoring – Laufende Überwachung",
  description:
    "Echtzeit- und Batch-Transaktionsmonitoring nach GwG: regelbasierte und verhaltensbasierte Szenarien, Alert-Management und revisionssichere Verdachtsmeldungen an die FIU.",
  path: "/solutions/aml-monitoring",
  keywords: ["AML", "Transaktionsmonitoring", "Geldwäsche", "FIU", "Verdachtsmeldung", "GwG"],
})

const data: SolutionData = {
  slug: "aml-monitoring",
  eyebrow: "AML-Monitoring",
  title: "Geldwäscheprävention in Echtzeit",
  heroDescription:
    "Überwachen Sie Transaktionen kontinuierlich auf Auffälligkeiten. KYC-WERK kombiniert regelbasierte Szenarien mit Verhaltensanalytik, priorisiert Alerts nach Risiko und unterstützt die revisionssichere Meldung an die Financial Intelligence Unit (FIU).",
  intro: {
    heading: "Weniger Fehlalarme, mehr relevante Treffer",
    paragraphs: [
      "Klassische Monitoring-Systeme erzeugen eine Flut an Fehlalarmen. Unsere Plattform kombiniert transparente Regelwerke mit adaptiver Verhaltensanalyse und senkt so die Fehlalarmquote deutlich – ohne die Trefferqualität zu verringern.",
      "Analysten arbeiten in einem zentralen Alert-Cockpit mit vollständiger Fallhistorie, automatischer Priorisierung und direkter Anbindung an die elektronische Verdachtsmeldung (goAML).",
    ],
    checklist: [
      "Regelbasierte und verhaltensbasierte Überwachungsszenarien",
      "Echtzeit- und Batch-Monitoring in einer Engine",
      "Risikobasierte Priorisierung von Alerts",
      "Fallakte mit vollständiger Audit-Historie",
      "Direkte Anbindung an die FIU-Meldung (goAML)",
    ],
  },
  features: [
    { icon: Radar, title: "Szenario-Engine", body: "Vordefinierte und individuell konfigurierbare Regelwerke für typologiebasierte Geldwäschemuster." },
    { icon: Activity, title: "Verhaltensanalytik", body: "Erkennung von Abweichungen vom individuellen Kundenprofil zur Aufdeckung neuer Muster." },
    { icon: Bell, title: "Alert-Management", body: "Priorisierte Alerts mit klarer Zuständigkeit, SLA-Überwachung und Eskalationspfaden." },
    { icon: SlidersHorizontal, title: "Schwellenwert-Tuning", body: "Simulation und Backtesting von Regeländerungen vor dem Produktivgang." },
    { icon: FileBarChart, title: "Aufsichtsreporting", body: "Vorkonfigurierte Auswertungen für interne Revision und aufsichtliche Anfragen." },
    { icon: ShieldAlert, title: "Verdachtsmeldung", body: "Revisionssichere Erstellung und Übermittlung von Verdachtsmeldungen an die FIU." },
  ],
  process: [
    { title: "Datenaufnahme", body: "Transaktions- und Stammdaten werden in Echtzeit oder als Batch eingespielt." },
    { title: "Analyse", body: "Regel- und Verhaltensszenarien bewerten jede Transaktion." },
    { title: "Alert-Bearbeitung", body: "Analysten prüfen priorisierte Alerts im zentralen Cockpit." },
    { title: "Meldung", body: "Bei Verdacht wird eine dokumentierte Meldung an die FIU erzeugt." },
  ],
  stats: [
    { value: "-60 %", label: "Fehlalarme" },
    { value: "< 1 Sek.", label: "Echtzeit-Bewertung" },
    { value: "goAML", label: "FIU-Anbindung" },
    { value: "24/7", label: "Überwachung" },
  ],
  faq: [
    { q: "Unterstützt die Engine Echtzeit-Monitoring?", a: "Ja. Transaktionen können sowohl in Echtzeit vor Ausführung als auch nachgelagert im Batch bewertet werden." },
    { q: "Wie werden Fehlalarme reduziert?", a: "Durch die Kombination transparenter Regelwerke mit adaptiver Verhaltensanalyse sowie durch Backtesting und Schwellenwert-Tuning vor dem Produktivgang." },
    { q: "Ist eine direkte FIU-Meldung möglich?", a: "Verdachtsmeldungen werden revisionssicher aufbereitet und lassen sich über die goAML-Schnittstelle an die Financial Intelligence Unit übermitteln." },
    { q: "Wie transparent sind die Entscheidungen?", a: "Jede Bewertung ist vollständig nachvollziehbar dokumentiert, sodass Entscheidungen gegenüber der internen Revision und der Aufsicht erklärbar bleiben." },
  ],
}

export default function Page() {
  return <SolutionPage data={data} />
}
