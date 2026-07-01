"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export function CtaSection({
  title = "Bereit für regulatorisch abgesichertes Onboarding?",
  description = "Starten Sie den KYC-Prozess in unserer Demo-Umgebung oder vereinbaren Sie ein Gespräch mit unserem Compliance-Engineering-Team.",
  primaryLabel = "KYC starten",
  primaryHref = "/dashboard",
  secondaryLabel = "Kontakt aufnehmen",
  secondaryHref = "/contact",
}: {
  title?: string
  description?: string
  primaryLabel?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryHref?: string
}) {
  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-2xl border border-gold/30 bg-navy-light/60 bg-structural-grid p-8 text-center sm:p-12"
        >
          <h2 className="mx-auto max-w-2xl text-balance text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/65">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={primaryHref}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-metallic px-8 py-3.5 text-sm font-extrabold uppercase tracking-wide text-navy shadow-institutional transition-transform hover:-translate-y-0.5 sm:w-auto"
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex w-full items-center justify-center rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold sm:w-auto"
            >
              {secondaryLabel}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
