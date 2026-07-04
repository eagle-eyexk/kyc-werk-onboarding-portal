"use client"

import { useState } from "react"
import Link from "next/link"
import { Mail, ArrowRight, Cookie, Check } from "lucide-react"
import { KwLogo } from "@/components/kw-logo"
import { footerColumns } from "@/lib/site-config"

export function SiteFooter() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
    setEmail("")
  }

  return (
    <footer className="border-t border-white/10 bg-navy">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          {/* Brand + newsletter */}
          <div>
            <Link href="/" className="flex items-center gap-3" aria-label="KYC-WERK Startseite">
              <KwLogo className="h-9 w-9 shrink-0" />
              <span className="flex flex-col leading-none">
                <span className="text-base font-extrabold tracking-[0.14em] text-white">KYC-WERK</span>
                <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.34em] text-gold">
                  Compliance Engineering
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              Institutionelle Onboarding-Infrastruktur für regulierte Finanzdienstleister im
              deutschen Rechtsraum.
            </p>

            <form onSubmit={handleSubscribe} className="mt-6 max-w-sm">
              <label htmlFor="newsletter" className="text-xs font-semibold uppercase tracking-wider text-gold">
                Newsletter
              </label>
              {subscribed ? (
                <p className="mt-2 flex items-center gap-2 text-sm text-success">
                  <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                  Vielen Dank – Ihre Anmeldung ist eingegangen.
                </p>
              ) : (
                <div className="mt-2 flex gap-2">
                  <input
                    id="newsletter"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ihre@bank.de"
                    className="h-11 min-w-0 flex-1 rounded-md border border-white/15 bg-white/5 px-3 text-base text-white placeholder:text-white/40 focus:border-gold focus:outline-none sm:text-sm"
                  />
                  <button
                    type="submit"
                    aria-label="Newsletter abonnieren"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-gold text-gold-foreground transition-transform hover:-translate-y-0.5"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Link columns */}
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-white/60 transition-colors hover:text-gold">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 md:flex-row">
          <p className="order-2 text-center text-xs text-white/45 md:order-1 md:text-left">
            © 2026 KYC-WERK · Alle Rechte vorbehalten. Demonstrationsplattform.
          </p>

          <div className="order-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 md:order-2">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60 transition-colors hover:text-gold"
            >
              <Cookie className="h-3.5 w-3.5" aria-hidden="true" />
              Cookie-Einstellungen
            </button>
            <Link href="/impressum" className="text-xs font-medium text-white/60 transition-colors hover:text-gold">
              Impressum
            </Link>
            <Link href="/privacy-policy" className="text-xs font-medium text-white/60 transition-colors hover:text-gold">
              Datenschutz
            </Link>
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/kyc-werk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-white/55 transition-colors hover:text-gold"
              >
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://www.youtube.com/@kyc-werk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="text-white/55 transition-colors hover:text-gold"
              >
                <Check className="h-4 w-4" />
              </a>
              <Link href="/contact" aria-label="E-Mail / Kontakt" className="text-white/55 transition-colors hover:text-gold">
                <Mail className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
