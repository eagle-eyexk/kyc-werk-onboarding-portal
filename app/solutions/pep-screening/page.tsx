import { Metadata } from "next"
import { SolutionPage } from "@/components/marketing/solution-page"
import { seoMetadata } from "@/lib/seo"

export const metadata: Metadata = seoMetadata({
  title: "PEP & Sanktionsprüfung — KYC-WERK",
  description:
    "Automatisierte PEP-Screening und Sanktionslisten-Überwachung für Ihre Compliance. Echtzeit-Abgleich gegen globale Sanktionsdatenbanken.",
  slug: "/solutions/pep-screening",
})

const solutionData = {
  slug: "pep-screening",
  eyebrow: "RISIKOMINDERUNG",
  title: "PEP & Sanktionsprüfung",
  subtitle:
    "Vollständige Abdeckung gegen internationale Sanktionen und politisch exponierte Personen.",
  hero: {
    headline:
      "Schützen Sie Ihr Unternehmen vor regulatorischen Risiken durch automatisierte PEP- und Sanktionsprüfung",
    subheadline:
      "Echtzeit-Screening gegen 800+ globale Sanktionslisten und PEP-Datenbanken mit täglichen Updates.",
  },
  features: [
    {
      icon: "Shield",
      title: "PEP-Erkennung",
      description:
        "Automatische Identifikation politisch exponierter Personen und ihrer Familienangehörigen.",
    },
    {
      icon: "AlertTriangle",
      title: "Sanktionslisten-Abgleich",
      description:
        "Kontinuierliche Überwachung gegen internationale Sanktionslisten (EU, USA, UN, OFAC).",
    },
    {
      icon: "TrendingUp",
      title: "Echtzeit-Screening",
      description:
        "Tägliche Updates mit neuen PEP-Einträgen und Sanktionsmaßnahmen.",
    },
    {
      icon: "Lock",
      title: "Fuzzy Matching",
      description:
        "Intelligente Namenserkennung mit Unterstützung für Variationen und Schreibweisen.",
    },
    {
      icon: "FileText",
      title: "Prüfungsberichte",
      description:
        "Detaillierte Screening-Protokolle für Compliance und Audit-Anforderungen.",
    },
    {
      icon: "Globe",
      title: "Globale Abdeckung",
      description:
        "Screening gegen Sanktionen aus über 50 Jurisdiktionen weltweit.",
    },
  ],
  process: [
    {
      title: "Automatisches Screening",
      description:
        "Echtzeitprüfung neuer und bestehender Kunden gegen aktualisierte Sanktionslisten.",
    },
    {
      title: "Intelligente Matching-Logik",
      description:
        "Fuzzy-Match-Algorithmen reduzieren false Positives durch kontextuelle Analyse.",
    },
    {
      title: "Regelmäßige Überwachung",
      description:
        "Kontinuierliche Überwachung bestehender Kundenbeziehungen mit automatischen Alerts.",
    },
    {
      title: "Konfigurierbare Schwellenwerte",
      description:
        "Passen Sie Sensitivität und Risikoprofile nach regulatorischen Anforderungen an.",
    },
  ],
  stats: [
    { value: "800+", label: "Sanktionslisten überwacht" },
    { value: "50+", label: "Jurisdiktionen abgedeckt" },
    { value: "<100ms", label: "Screening-Latenz" },
    { value: "99.9%", label: "Verfügbarkeit garantiert" },
  ],
  faqs: [
    {
      question: "Welche Sanktionslisten werden überprüft?",
      answer:
        "Wir screenen gegen alle gängigen Sanktionslisten darunter EU, USA (OFAC), UN, UK, Schweiz, Australien und weitere nationale und internationale Listen.",
    },
    {
      question: "Wie oft werden die Sanktionslisten aktualisiert?",
      answer:
        "Unsere Datenquellen werden täglich aktualisiert, einige Quellen sogar in Echtzeit, um sicherzustellen, dass Sie immer gegen die aktuellsten Daten screenen.",
    },
    {
      question: "Was ist eine PEP?",
      answer:
        "Eine Politisch exponierte Person (PEP) ist jemand, der prominente öffentliche Funktionen ausübt oder ausgeübt hat, z.B. Regierungsbeamte, Militär- oder Justizbeamte.",
    },
    {
      question: "Wie werden False Positives minimiert?",
      answer:
        "Unser Fuzzy-Matching-System nutzt kontextuelle Informationen und Schwellenwertoptimierung, um echte Treffer von ähnlichen Namen zu unterscheiden.",
    },
    {
      question: "Ist das Screening regelkonform?",
      answer:
        "Ja, unsere Lösung erfüllt die Anforderungen der EU-Geldwäscherichtlinie (AMLD5), des deutschen GwG und internationaler Compliance-Standards.",
    },
  ],
}

export default function PepScreeningPage() {
  return <SolutionPage data={solutionData} />
}
