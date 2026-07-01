"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, Menu, X } from "lucide-react"
import { KwLogo } from "@/components/kw-logo"
import { primaryNav, solutionLinks } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Left: logo */}
        <Link href="/" className="flex items-center gap-3" aria-label="KYC-WERK Startseite">
          <KwLogo className="h-9 w-9 shrink-0" />
          <span className="flex flex-col leading-none">
            <span className="text-base font-extrabold tracking-[0.14em] text-white">KYC-WERK</span>
            <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.34em] text-gold">
              Compliance Engineering
            </span>
          </span>
        </Link>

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
              <ChevronDown className={cn("h-4 w-4 transition-transform", solutionsOpen && "rotate-180")} />
            </button>
            {solutionsOpen && (
              <div className="absolute left-0 top-full w-80 pt-2">
                <div className="overflow-hidden rounded-lg border border-border bg-card shadow-institutional">
                  {solutionLinks.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      className="flex flex-col gap-0.5 border-b border-border px-4 py-3 last:border-0 transition-colors hover:bg-muted"
                    >
                      <span className="text-sm font-semibold text-card-foreground">{s.label}</span>
                      <span className="text-xs text-muted-foreground">{s.desc}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="hidden rounded-md bg-gold px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-gold-foreground shadow-sm transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            KYC starten
          </Link>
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
            {solutionLinks.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm text-white/80 hover:bg-white/5"
              >
                {s.label}
              </Link>
            ))}
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-white/80 hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="mt-3 rounded-md bg-gold px-5 py-3 text-center text-sm font-bold uppercase tracking-wide text-gold-foreground"
            >
              KYC starten
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
