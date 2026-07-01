"use client"

import { ArrowRight, MoreHorizontal, Check } from "lucide-react"
import { cn } from "@/lib/utils"

type Bank = {
  id: string
  name: string
  region: string
  emblem: React.ReactNode
}

/* Stylized, non-trademark placeholder emblems evoking each institution's mark. */
const banks: Bank[] = [
  {
    id: "berliner-volksbank",
    name: "Berliner Volksbank",
    region: "Genossenschaftsbank · Berlin",
    emblem: (
      <div className="flex h-10 items-end gap-[3px]" aria-hidden="true">
        {[16, 26, 34, 26, 16].map((h, i) => (
          <span key={i} className="w-1.5 rounded-sm bg-[#0a4ea2]" style={{ height: h }} />
        ))}
      </div>
    ),
  },
  {
    id: "deutsche-bank",
    name: "Deutsche Bank",
    region: "Privat- & Firmenkunden · Frankfurt",
    emblem: (
      <div className="flex h-10 w-10 items-center justify-center border-2 border-[#0018a8]" aria-hidden="true">
        <span className="h-8 w-[3px] rotate-45 bg-[#0018a8]" />
      </div>
    ),
  },
  {
    id: "commerzbank",
    name: "Commerzbank AG",
    region: "Firmenkunden · Frankfurt",
    emblem: (
      <div className="flex h-10 w-10 items-center justify-center" aria-hidden="true">
        <span className="block h-2 w-10 -skew-y-12 rounded-sm bg-[#f0b000]" />
      </div>
    ),
  },
  {
    id: "sparkasse",
    name: "Sparkasse",
    region: "Öffentlich-rechtlich · Deutschland",
    emblem: (
      <div
        className="flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#e2001a] text-lg font-black italic text-white"
        aria-hidden="true"
      >
        S
      </div>
    ),
  },
  {
    id: "n26",
    name: "N26",
    region: "Direktbank · Berlin",
    emblem: (
      <div className="flex h-10 items-center" aria-hidden="true">
        <span className="font-serif text-3xl font-medium tracking-tight text-navy">N26</span>
      </div>
    ),
  },
]

export function BankSelector({
  selectedBank,
  onSelect,
}: {
  selectedBank: string | null
  onSelect: (id: string) => void
}) {
  return (
    <section
      id="bank-router"
      aria-labelledby="bank-router-title"
      className="rounded-xl border border-border bg-card p-6 shadow-institutional sm:p-8"
    >
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-navy text-sm font-bold text-white">
          2
        </span>
        <h2
          id="bank-router-title"
          className="text-sm font-bold uppercase tracking-[0.12em] text-card-foreground sm:text-base"
        >
          Wählen Sie Ihre deutsche Bank
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {banks.map((bank) => {
          const active = selectedBank === bank.id
          return (
            <button
              key={bank.id}
              type="button"
              onClick={() => onSelect(bank.id)}
              aria-pressed={active}
              className={cn(
                "group relative flex min-h-[128px] flex-col justify-between rounded-lg border-2 bg-card p-5 text-left transition-all duration-200",
                active
                  ? "border-gold shadow-institutional"
                  : "border-border hover:border-gold/60 hover:shadow-md",
              )}
            >
              <div className="flex items-start justify-between">
                {bank.emblem}
                <span
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full border transition-all",
                    active
                      ? "border-gold bg-gold text-gold-foreground"
                      : "border-border text-transparent",
                  )}
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
              </div>
              <div>
                <p className="text-sm font-bold text-card-foreground">{bank.name}</p>
                <p className="text-xs text-muted-foreground">{bank.region}</p>
              </div>
              {/* Directional arrow towards validation panel on select */}
              <span
                className={cn(
                  "absolute -right-3 top-1/2 hidden -translate-y-1/2 items-center text-gold transition-opacity lg:flex",
                  active ? "opacity-100" : "opacity-0",
                )}
                aria-hidden="true"
              >
                <ArrowRight className="h-5 w-5 animate-pulse" />
              </span>
            </button>
          )
        })}

        {/* Passive pagination card */}
        <div className="flex min-h-[128px] flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border bg-muted/40 p-5 text-center">
          <MoreHorizontal className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Weitere Banken…
          </p>
        </div>
      </div>

      <p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        Über 380 angebundene Institute · SEPA & FinTS 3.0
        <span className="h-px flex-1 bg-border" />
      </p>
    </section>
  )
}
