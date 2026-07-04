import { SolutionPage } from "@/components/marketing/solution-page"
import { buildMetadata } from "@/lib/seo"

export const metadata = buildMetadata({
  title: "PEP & Sanktionsprüfung – Echtzeit-Screening",
  description:
    "Automatisiertes Screening gegen PEP-Listen und Sanktionsdatenbanken: EU-, US-, UN-Sanktionen und benutzerdefinierte Watchlisten in einer Plattform.",
  path: "/solutions/pep-screening",
  keywords: ["PEP", "Sanktion", "OFAC", "Screening", "Compliance", "Geldwäsche"],
})

export default function Page() {
  return (
    <SolutionPage
      slug="pep-screening"
      eyebrow="PEP & Sanktionen"
      title="Risikominderung durch automatisiertes Screening"
      heroDescription="Schützen Sie Ihre Bank vor regulatorischen Risiken durch kontinuierliches Screening von Kunden und Geschäftspartnern gegen PEP-Listen und Sanktionsdatenbanken. Echtzeit-Abgleich gegen 800+ globale Datenquellen mit intelligenter Fuzzy-Matching-Logik."
      introHeading="Umfassende Sanktionskonformität in Echtzeit"
      introParagraphs={[
        "Sanktionsverstöße führen zu massiven Geldstrafen. KYC-WERK screening alle Kunden und Transaktionsparteien gegen EU-, US-, UN-, OFAC- und weitere Sanktionslisten sowie PEP-Datenbanken in Echtzeit ab.",
        "Mit intelligenter Namensauflösung, Fuzzy-Matching und täglichen Updates bleibt Ihre Institution aktuell – ohne manuelle Pflegeanstrengung.",
      ]}
      introChecklist={[
        "Echtzeit- und Batch-Screening gegen 800+ Sanktionslisten",
        "EU-, OFAC-, UN-, UNSC-, HMT-Sanktionen sowie Branchenspezifisches",
        "PEP-Datenbanken weltweit mit Familienbeziehungen und Interessenskonflikten",
        "Fuzzy-Matching zur Abwehr von Namen­schreibvarianten und Typos",
        "Laufende Überwachung mit Alert-Management",
      ]}
      features={[
        { iconName: "Shield", title: "PEP-Screening", body: "Automatische Identifikation politisch exponierter Personen und ihrer Nahestehenden nach internationalen Standards." },
        { iconName: "AlertTriangle", title: "Sanktionslisten-Abgleich", body: "Kontinuierliche Überwachung gegen EU-, US-, UN- und weitere nationale Sanktionslisten." },
        { iconName: "TrendingUp", title: "Namensauflösung", body: "Intelligente Fuzzy-Matching-Logik bewältigt Schreibvarianten, Transliterationen und Tippfehler." },
        { iconName: "BarChart3", title: "Alert-Routing", body: "Priorisierte Alerts mit risikobasierter Eskalation und Dokumentation für Audit und Aufsicht." },
        { iconName: "Zap", title: "Tägliche Updates", body: "Automatische Aktualisierung aller Sanktionslisten und PEP-Datenbanken täglich, ohne manualen Aufwand." },
        { iconName: "Users", title: "Interessenskonflikte", body: "Erfassung von Familien-, Geschäfts- und Verflechtungsbeziehungen für umfassende Risikoerkennung." },
      ]}
      processSteps={[
        { title: "Erfassung", body: "Kundendaten werden bei Onboarding erfasst und in das Screening-System eingespielt." },
        { title: "Abgleich", body: "Echtzeit-Matching gegen alle Sanktionslisten und PEP-Datenbanken mit Fuzzy-Logik." },
        { title: "Analyse", body: "Automatische Bewertung von Trefferqualität und Risikoklassifizierung." },
        { title: "Reporting", body: "Alerts werden dokumentiert, eskaliert und in das Fallmanagement integriert." },
      ]}
      stats={[
        { value: "< 100 ms", label: "Abgleichsgeschwindigkeit" },
        { value: "800+", label: "Datenquellen" },
        { value: "Täglich", label: "Updates" },
        { value: "99.9 %", label: "Verfügbarkeit" },
      ]}
      faqItems={[
        { q: "Welche Sanktionslisten werden abgedeckt?", a: "EU-, OFAC-, UN-, UNSC-, HMT-Sanktionen sowie weitere nationale und themenbezogene Listen wie Drogenkartel, Kriminalität und Terrorismus." },
        { q: "Wie häufig werden die Listen aktualisiert?", a: "Täglich automatisiert, mit kritischen Updates innerhalb von Stunden nach Veröffentlichung." },
        { q: "Wie werden Duplikate und falsche positive vermieden?", a: "Durch intelligente Fuzzy-Matching-Logik, Kontext-Analyse und Priorisierung von Treffern nach statistischer Ähnlichkeit." },
        { q: "Können benutzerdefinierte Watchlists eingepflegt werden?", a: "Ja. Interne Sanktionslisten, frühere Widerspruchsdatenbanken und Produktausschlüsse lassen sich einfach ergänzen." },
      ]}
    />
  )
}
