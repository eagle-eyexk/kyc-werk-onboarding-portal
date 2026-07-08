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
    logoUrl: "/bank-logos/deutsche-bank.svg",
    logoTheme: "default",
    established: 1870,
    headquarters: "Frankfurt am Main",
  },
  {
    id: "commerzbank",
    name: "Commerzbank",
    logoUrl: "/bank-logos/commerzbank.svg",
    logoTheme: "default",
    established: 1870,
    headquarters: "Frankfurt am Main",
  },
  {
    id: "sparkasse",
    name: "Sparkasse",
    logoUrl: "/bank-logos/sparkasse.svg",
    logoTheme: "default",
    established: 1818,
    headquarters: "Berlin",
  },
  {
    id: "santander",
    name: "Santander Deutschland",
    logoUrl: "/bank-logos/santander.svg",
    logoTheme: "default",
    established: 1994,
    headquarters: "Düsseldorf",
  },
  {
    id: "n26",
    name: "N26",
    logoUrl: "/bank-logos/n26.svg",
    logoTheme: "default",
    established: 2013,
    headquarters: "Berlin",
  },
  {
    id: "raiffeisen",
    name: "Raiffeisen Bank",
    logoUrl: "/bank-logos/raiffeisen-bank-international.svg",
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
