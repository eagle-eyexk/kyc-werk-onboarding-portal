"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { PageHero } from "@/components/marketing/page-hero"
import {
  SectionBand,
  SectionHeading,
  FeatureGridWithNames,
  ProcessSteps,
  StatStrip,
} from "@/components/marketing/sections"
import { FaqSection, type FaqItem } from "@/components/marketing/faq-section"
import { CtaSection } from "@/components/marketing/cta-section"
import { JsonLd } from "@/components/json-ld"
import { solutionLinks, SITE } from "@/lib/site-config"

export function SolutionPage({
  slug,
  eyebrow,
  title,
  heroDescription,
  introHeading,
  introParagraphs,
  introChecklist,
  features,
  processSteps,
  stats,
  faqItems,
}: {
  slug: string
  eyebrow: string
  title: string
  heroDescription: string
  introHeading: string
  introParagraphs: string[]
  introChecklist: string[]
  features: { iconName: string; title: string; body: string }[]
  processSteps: { title: string; body: string }[]
  stats: { value: string; label: string }[]
  faqItems: FaqItem[]
}) {
  const related = solutionLinks.filter((l) => !l.href.endsWith(slug))

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    provider: { "@type": "Organization", name: SITE.legalName, url: SITE.url },
    areaServed: "DE",
    description: heroDescription,
    serviceType: "Compliance & KYC",
  }

  return (
    <MarketingLayout breadcrumbs={[{ label: "Lösungen", href: "/#loesungen" }, { label: eyebrow, href: `/solutions/${slug}` }]}>
      <PageHero eyebrow={eyebrow} title={title} description={heroDescription}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/kyc"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold-metallic px-7 py-3 text-sm font-extrabold uppercase tracking-wide text-navy shadow-institutional transition-transform hover:-translate-y-0.5"
          >
            KYC starten
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
          >
            Beratung anfragen
          </Link>
        </div>
      </PageHero>

      {/* Intro */}
      <SectionBand>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading title={introHeading} />
            <div className="mt-5 space-y-4">
              {introParagraphs.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-white/65">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <ul className="space-y-4 rounded-xl border border-gold/25 bg-navy-light/50 p-8">
            {introChecklist.map((c) => (
              <li key={c} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <span className="text-sm leading-relaxed text-white/80">{c}</span>
              </li>
            ))}
          </ul>
        </div>
        <StatStrip stats={stats} />
      </SectionBand>

      {/* Features */}
      <SectionBand tone="navy">
        <SectionHeading
          eyebrow="Leistungsmerkmale"
          title="Funktionen für regulierte Institute"
          description="Modular aufgebaut und über eine dokumentierte REST-API in Ihre Kernbankensysteme integrierbar."
        />
        <FeatureGridWithNames features={features} />
      </SectionBand>

      {/* Process */}
      <SectionBand>
        <SectionHeading
          eyebrow="Ablauf"
          title="In vier Phasen zur Freigabe"
          description="Ein standardisierter, prüfungssicher dokumentierter Prozess vom ersten Kontakt bis zur laufenden Überwachung."
        />
        <ProcessSteps steps={processSteps} />
      </SectionBand>

      {/* Related solutions */}
      <SectionBand tone="navy">
        <SectionHeading eyebrow="Weiterführend" title="Verwandte Lösungen" />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {related.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="group flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-institutional transition-transform hover:-translate-y-1"
            >
              <div>
                <h3 className="text-base font-bold text-card-foreground">{r.label}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.desc}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
                Mehr erfahren
                <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </SectionBand>

      <FaqSection items={faqItems} />
      <CtaSection />
      <JsonLd data={serviceJsonLd} />
    </MarketingLayout>
  )
}
