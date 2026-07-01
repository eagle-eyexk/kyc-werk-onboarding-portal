"use client"

import { ArrowRight, ShieldCheck, BadgeCheck, Zap } from "lucide-react"

const badges = [
  { icon: ShieldCheck, label: "Sicher." },
  { icon: BadgeCheck, label: "ISO 27001 konform." },
  { icon: Zap, label: "Schnelle Abwicklung." },
]

export function HeroPanel({ started, onStart }: { started: boolean; onStart: () => void }) {
  return (
    <div className="flex flex-col">
      <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-medium text-gold">
        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        BaFin- & GwG-konforme Onboarding-Infrastruktur
      </div>

      <h1 className="text-balance text-3xl font-extrabold uppercase leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[2.9rem]">
        Institutionelle Digital Onboarding Plattform für deutsche Finanzdienstleister
      </h1>

      <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/70">
        Prüfen, verifizieren und überwachen Sie Neukunden in einer regulatorisch
        abgesicherten Umgebung — mit vollständiger Datenhoheit im deutschen
        Rechtsraum.
      </p>

      {/* Step 1 indicator */}
      <div className="mt-8 inline-flex w-fit items-center gap-3 rounded-md border border-white/10 bg-white/5 px-4 py-2.5">
        <span className="flex h-6 w-6 items-center justify-center rounded bg-gold text-xs font-bold text-gold-foreground">
          1
        </span>
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
          Step 1: Initialisierung &amp; GwG-Priorisierung
        </span>
      </div>

      {/* Launch button */}
      <button
        type="button"
        onClick={onStart}
        className="group mt-5 inline-flex w-full max-w-md items-center justify-center gap-3 rounded-full bg-gold-metallic px-8 py-4 text-base font-extrabold uppercase tracking-wide text-navy shadow-institutional transition-transform hover:-translate-y-0.5 active:translate-y-0"
      >
        {started ? "Prozess aktiv — Fortschritt ansehen" : "Start Key Onboarding Prozess"}
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </button>

      {/* Security micro-badges */}
      <ul className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        {badges.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-1.5 text-sm font-medium text-white/75">
            <Icon className="h-4 w-4 text-gold" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  )
}
