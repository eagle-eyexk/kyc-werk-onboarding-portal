/**
 * German Bank Logos from theSVG.org
 * Official bank logo URLs for professional banking-grade display
 */

export interface BankInfo {
  id: string
  name: string
  logoUrl: string
  logoTheme: "light" | "dark" | "default"
  established?: number
  headquarters?: string
}

export const GERMAN_BANKS_WITH_LOGOS: BankInfo[] = [
  {
    id: "deutsche-bank",
    name: "Deutsche Bank",
    logoUrl: "https://thesvg.org/icons/deutsche-bank/default.svg",
    logoTheme: "default",
    established: 1870,
    headquarters: "Frankfurt am Main",
  },
  {
    id: "commerzbank",
    name: "Commerzbank",
    logoUrl: "https://thesvg.org/icons/commerzbank/default.svg",
    logoTheme: "default",
    established: 1870,
    headquarters: "Frankfurt am Main",
  },
  {
    id: "ing",
    name: "ING Deutschland",
    logoUrl: "https://thesvg.org/icons/ing-diba/default.svg",
    logoTheme: "default",
    established: 1965,
    headquarters: "Frankfurt am Main",
  },
  {
    id: "santander",
    name: "Santander Deutschland",
    logoUrl: "https://thesvg.org/icons/banco-santander/default.svg",
    logoTheme: "default",
    established: 1994,
    headquarters: "Düsseldorf",
  },
  {
    id: "hypovereinsbank",
    name: "HypoVereinsbank",
    logoUrl: "https://thesvg.org/icons/hypovereinsbank/default.svg",
    logoTheme: "default",
    established: 1834,
    headquarters: "München",
  },
  {
    id: "postbank",
    name: "Postbank",
    logoUrl: "https://thesvg.org/icons/postbank/default.svg",
    logoTheme: "default",
    established: 1909,
    headquarters: "Bonn",
  },
  {
    id: "targobank",
    name: "TARGOBANK",
    logoUrl: "https://thesvg.org/icons/targobank/default.svg",
    logoTheme: "default",
    established: 1926,
    headquarters: "Düsseldorf",
  },
  {
    id: "dkb",
    name: "DKB",
    logoUrl: "https://thesvg.org/icons/deutsche-kreditbank/default.svg",
    logoTheme: "default",
    established: 1990,
    headquarters: "Berlin",
  },
  {
    id: "n26",
    name: "N26",
    logoUrl: "https://thesvg.org/icons/n26/default.svg",
    logoTheme: "default",
    established: 2013,
    headquarters: "Berlin",
  },
  {
    id: "raiffeisen",
    name: "Raiffeisen Bank",
    logoUrl: "https://thesvg.org/icons/raiffeisen-bank-international/default.svg",
    logoTheme: "default",
    established: 1888,
    headquarters: "Wien (Österreich)",
  },
]

export function getBankLogo(
  bankId: string
): BankInfo | undefined {
  return GERMAN_BANKS_WITH_LOGOS.find((b) => b.id === bankId)
}

export function formatBankName(name: string): string {
  return name.trim()
}
