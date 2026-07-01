"use client"

import { useState } from "react"
import { ChevronDown, Menu, X } from "lucide-react"
import { KwLogo } from "@/components/kw-logo"
import { cn } from "@/lib/utils"

const solutions = [
  { label: "Identitätsprüfung (eID / VideoIdent)", desc: "GwG-konforme Verifikation" },
  { label: "KYC & KYB Automatisierung", desc: "Fallmanagement & Scoring" },
  { label: "AML-Transaktionsmonitoring", desc: "Laufende Überwachung" },
  { label: "PEP- & Sanktionslisten-Screening", desc: "Echtzeit-Abgleich" },
]

const navItems = [
  { label: "Konformität (BaFin/GwG)" },
  { label: "Sektoren" },
  { label: "Über uns" },
  { label: "Karriere" },
]

export function SiteHeader() {
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Left: logo */}
        <a href="#" className="flex items-center gap-3" aria-label="KYC-WERK Startseite">
          <KwLogo className="h-9 w-9 shrink-0" />
          <span className="flex flex-col leading-none">
            <span className="text-base font-extrabold tracking-[0.14em] text-white">KYC-WERK</span>
            <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.34em] text-gold">
              Compliance Engineering
            </span>
          </span>
        </a>

        {/* Center: navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Hauptnavigation">
          <div
            className="relative"
            onMouseEnter={() => setSolutionsOpen(true)}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setSolutionsOpen((v) => !v)}
              aria-expanded={solutionsOpen}
              className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              Lösungen
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", solutionsOpen && "rotate-180")}
              />
            </button>
            {solutionsOpen && (
              <div className="absolute left-0 top-full w-80 pt-2">
                <div className="overflow-hidden rounded-lg border border-border bg-card shadow-institutional">
                  {solutions.map((s) => (
                    <a
                      key={s.label}
                      href="#"
                      className="flex flex-col gap-0.5 border-b border-border px-4 py-3 last:border-0 transition-colors hover:bg-muted"
                    >
                      <span className="text-sm font-semibold text-card-foreground">{s.label}</span>
                      <span className="text-xs text-muted-foreground">{s.desc}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {navItems.map((item) => (
            <a
              key={item.label}
              href="#"
              className="rounded-md px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="hidden rounded-md bg-gold px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-gold-foreground shadow-sm transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Demo buchen
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menü umschalten"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="border-t border-white/10 bg-navy px-4 py-4 lg:hidden" aria-label="Mobile Navigation">
          <div className="flex flex-col gap-1">
            <span className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-gold">
              Lösungen
            </span>
            {solutions.map((s) => (
              <a key={s.label} href="#" className="rounded-md px-3 py-2 text-sm text-white/80 hover:bg-white/5">
                {s.label}
              </a>
            ))}
            {navItems.map((item) => (
              <a
                key={item.label}
                href="#"
                className="rounded-md px-3 py-2 text-sm font-medium text-white/80 hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#"
              className="mt-3 rounded-md bg-gold px-5 py-3 text-center text-sm font-bold uppercase tracking-wide text-gold-foreground"
            >
              Demo buchen
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
