"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Plus } from "lucide-react"
import { JsonLd } from "@/components/json-ld"
import { SectionBand, SectionHeading } from "@/components/marketing/sections"
import { cn } from "@/lib/utils"

export type FaqItem = { q: string; a: string }

export function FaqSection({
  items,
  eyebrow = "Häufige Fragen",
  title = "Antworten für Compliance- und Risikoteams",
}: {
  items: FaqItem[]
  eyebrow?: string
  title?: string
}) {
  const [open, setOpen] = useState<number | null>(0)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  }

  return (
    <SectionBand tone="navy">
      <SectionHeading eyebrow={eyebrow} title={title} />
      <div className="mx-auto mt-10 max-w-3xl divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10 bg-navy">
        {items.map((it, i) => {
          const isOpen = open === i
          return (
            <div key={it.q}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/5"
              >
                <span className="text-sm font-semibold text-white">{it.q}</span>
                <Plus
                  className={cn(
                    "h-4 w-4 shrink-0 text-gold transition-transform duration-300",
                    isOpen && "rotate-45",
                  )}
                  aria-hidden="true"
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm leading-relaxed text-white/65">{it.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
      <JsonLd data={jsonLd} />
    </SectionBand>
  )
}
