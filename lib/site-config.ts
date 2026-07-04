export const SITE = {
  name: "KYC-WERK",
  legalName: "KYC-WERK GmbH",
  tagline: "Compliance Engineering",
  url: "https://kyc-werk.example",
  description:
    "KYC-WERK ist die institutionelle Digital-Onboarding-Plattform für deutsche Finanzdienstleister. BaFin- und GwG-konforme Identitätsprüfung, KYC/KYB, AML-Monitoring und PEP-Screening.",
} as const

export type NavLink = { label: string; href: string; desc?: string }

export const solutionLinks: NavLink[] = [
  {
    label: "Identitätsprüfung",
    href: "/solutions/identity-verification",
    desc: "eID, VideoIdent & AutoIdent – GwG-konform",
  },
  {
    label: "KYC & KYB",
    href: "/solutions/kyc-kyb",
    desc: "Automatisiertes Onboarding & Fallmanagement",
  },
  {
    label: "AML-Monitoring",
    href: "/solutions/aml-monitoring",
    desc: "Laufende Transaktionsüberwachung",
  },
  {
    label: "PEP & Sanktionen",
    href: "/solutions/pep-screening",
    desc: "Echtzeit-Abgleich mit Sanktionslisten",
  },
]

export const primaryNav: NavLink[] = [
  { label: "Partner", href: "/partners" },
  { label: "Konformität", href: "/konformitat" },
  { label: "Sektoren", href: "/sektoren" },
  { label: "Über uns", href: "/about" },
  { label: "Karriere", href: "/karriere" },
]

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Lösungen",
    links: solutionLinks,
  },
  {
    title: "Unternehmen",
    links: [
      { label: "Partner", href: "/partners" },
      { label: "Über uns", href: "/about" },
      { label: "Konformität", href: "/konformitat" },
      { label: "Sektoren", href: "/sektoren" },
      { label: "Karriere", href: "/karriere" },
    ],
  },
  {
    title: "Rechtliches",
    links: [
      { label: "Impressum", href: "/impressum" },
      { label: "Datenschutz", href: "/privacy-policy" },
      { label: "Kontakt", href: "/contact" },
    ],
  },
]
