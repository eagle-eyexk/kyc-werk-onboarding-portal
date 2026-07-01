"use client"

import Image from "next/image"
import { CreditCard, LockKeyhole, Database, Fingerprint, Check, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

const steps = ["Basisdaten", "Dokumente", "Biometrie", "Hintergrundprüfung", "Abschluss"]

export function DataPipeline({ started }: { started: boolean }) {
  // When the process is started we advance the tracker to the biometrics step.
  const activeStep = started ? 2 : 0

  return (
    <div className="flex flex-col gap-5">
      {/* Upper: DATENFLUSS node graphic */}
      <div className="rounded-xl border border-white/10 bg-navy-light/60 p-6 bg-structural-grid">
        <div className="mb-5 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Datenfluss</span>
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-white/60">
            <LockKeyhole className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            AES-256 verschlüsselt
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <PipelineNode icon={<CreditCard className="h-5 w-5" />} label="Ausweis­dokument" />
          <Connector active={started} />
          <PipelineNode icon={<LockKeyhole className="h-5 w-5" />} label="Krypto-Parsing" />
          <Connector active={started} />
          <PipelineNode icon={<Database className="h-5 w-5" />} label="Daten-Hub" highlight />
        </div>
      </div>

      {/* Lower: live verification preview */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-institutional">
        <div className="mb-5 flex items-start gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-navy text-sm font-bold text-white">
            3
          </span>
          <h2 className="text-sm font-bold uppercase tracking-[0.1em] text-card-foreground">
            Schritt 3: Verifikation und GwG-Überwachung
          </h2>
        </div>

        {/* Live platform preview */}
        <div className="rounded-lg border border-border bg-muted/40 p-4">
          {/* Progress tracker */}
          <ol className="mb-5 flex items-center">
            {steps.map((label, i) => {
              const done = i < activeStep
              const current = i === activeStep
              return (
                <li key={label} className="flex flex-1 items-center last:flex-none">
                  <div className="flex flex-col items-center gap-1.5">
                    <span
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-full border-2 text-[11px] font-bold transition-colors",
                        done && "border-success bg-success text-white",
                        current && "border-gold bg-gold text-gold-foreground",
                        !done && !current && "border-border bg-card text-muted-foreground",
                      )}
                    >
                      {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
                    </span>
                    <span
                      className={cn(
                        "hidden text-[10px] font-medium sm:block",
                        current ? "text-card-foreground" : "text-muted-foreground",
                      )}
                    >
                      {label}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <span className={cn("mx-1 h-0.5 flex-1", done ? "bg-success" : "bg-border")} />
                  )}
                </li>
              )
            })}
          </ol>

          {/* Identity card + logs */}
          <div className="flex gap-4">
            <div className="shrink-0">
              <div className="relative h-20 w-16 overflow-hidden rounded-md border border-border bg-card">
                <Image
                  src="/kyc-id-portrait.png"
                  alt="Ausweisfoto des zu verifizierenden Antragstellers"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-navy/85 py-0.5 text-[8px] font-medium text-gold">
                  <Fingerprint className="h-2.5 w-2.5" aria-hidden="true" /> ID-3.2
                </span>
              </div>
            </div>

            <div className="flex-1 space-y-2 font-mono text-[11px]">
              <LogRow label="GwG-Prüfung" value="Läuft" status="pending" />
              <LogRow label="Schufa-Abfrage" value="Erfolgreich" status="ok" />
              <LogRow label="PEP / Sanktionen" value={started ? "Kein Treffer" : "Wartet"} status={started ? "ok" : "idle"} />
              <LogRow label="Biometrie-Match" value={started ? "98,4 %" : "—"} status={started ? "ok" : "idle"} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PipelineNode({
  icon,
  label,
  highlight,
}: {
  icon: React.ReactNode
  label: string
  highlight?: boolean
}) {
  return (
    <div className="flex flex-1 flex-col items-center gap-2 text-center">
      <span
        className={cn(
          "flex h-12 w-12 items-center justify-center rounded-lg border",
          highlight
            ? "border-gold bg-gold/15 text-gold"
            : "border-white/15 bg-white/5 text-white/80",
        )}
      >
        {icon}
      </span>
      <span className="text-[10px] font-medium leading-tight text-white/70">{label}</span>
    </div>
  )
}

function Connector({ active }: { active: boolean }) {
  return (
    <div className="relative mb-6 h-0.5 w-full max-w-[48px] flex-1 bg-white/15">
      <span
        className={cn(
          "absolute left-0 top-0 h-full bg-gold transition-all duration-700",
          active ? "w-full" : "w-0",
        )}
      />
    </div>
  )
}

function LogRow({
  label,
  value,
  status,
}: {
  label: string
  value: string
  status: "ok" | "pending" | "idle"
}) {
  return (
    <div className="flex items-center justify-between border-b border-border pb-1.5 last:border-0">
      <span className="text-muted-foreground">{label}:</span>
      <span
        className={cn(
          "flex items-center gap-1.5 font-semibold",
          status === "ok" && "text-success",
          status === "pending" && "text-gold-foreground/80",
          status === "idle" && "text-muted-foreground",
        )}
      >
        {status === "pending" && <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />}
        {status === "ok" && <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />}
        {value}
      </span>
    </div>
  )
}
