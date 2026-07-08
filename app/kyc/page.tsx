"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { X, ExternalLink, CheckCircle2, Lock, ShieldCheck, FileCheck, Landmark, Fingerprint } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { GERMAN_BANKS_WITH_LOGOS } from "@/lib/bank-logos"
import { COMPANY_INFO } from "@/lib/company-info"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true },
}

const stepVariants = {
  inactive: { opacity: 0.4, scale: 0.9 },
  active: { opacity: 1, scale: 1 },
  complete: { opacity: 1, scale: 1 },
}

export default function KYCPage() {
  const [selectedBank, setSelectedBank] = useState<string | null>(null)
  const [showBanxaModal, setShowBanxaModal] = useState(false)
  const [iframeLoaded, setIframeLoaded] = useState(false)
  const [banxaError, setBanxaError] = useState<string | null>(null)
  const [currentStep, setCurrentStep] = useState(1)

  const handleBankSelect = (bankId: string) => {
    setSelectedBank(bankId)
  }

  const handleStartKYC = () => {
    if (selectedBank) {
      setBanxaError(null)
      setIframeLoaded(false)
      setShowBanxaModal(true)
      setCurrentStep(2)
    }
  }

  const handleIframeLoad = () => {
    setIframeLoaded(true)
  }

  const selectedBankInfo = GERMAN_BANKS_WITH_LOGOS.find(
    (b) => b.id === selectedBank
  )

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex-1">
        {/* Step Indicator */}
        <div className="sticky top-0 z-40 border-b border-white/10 bg-navy-light/80 backdrop-blur-sm">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex flex-1 items-center">
                  <motion.div
                    variants={stepVariants}
                    animate={
                      currentStep > step ? "complete" : currentStep === step ? "active" : "inactive"
                    }
                    className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold transition-colors ${
                      currentStep >= step ? "bg-gold text-navy" : "bg-white/10 text-white/50"
                    }`}
                  >
                    {currentStep > step ? <CheckCircle2 className="h-6 w-6" /> : step}
                  </motion.div>
                  {step < 3 && (
                    <div
                      className={`flex-1 h-1 mx-3 rounded-full transition-colors ${
                        currentStep > step ? "bg-gold" : "bg-white/10"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <p className="mt-3 text-center text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Verfahrensschritt {currentStep} · {currentStep === 1 ? "Institutswahl" : currentStep === 2 ? "Legitimationsprüfung" : "Verifizierung"}
            </p>
          </div>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden bg-background pt-16 pb-12 sm:pt-20">
          <div className="absolute inset-0 bg-structural-grid opacity-30" />
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5">
                <ShieldCheck className="h-4 w-4 text-gold" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  Nach § 10 GwG · BaFin-konforme Legitimationsprüfung
                </span>
              </div>
              <h1 className="text-balance text-4xl sm:text-5xl font-bold text-foreground mb-4">
                Institutionelle Identitätsverifizierung für den deutschen Bankensektor
              </h1>
              <p className="text-pretty text-lg text-white/75 max-w-3xl mx-auto mb-3 leading-relaxed">
                KYC-WERK realisiert die geldwäscherechtliche Sorgfaltspflicht für regulierte
                Finanzinstitute — revisionssicher, nachvollziehbar und im Einklang mit den Anforderungen
                der Bundesanstalt für Finanzdienstleistungsaufsicht.
              </p>
              <p className="text-sm uppercase tracking-[0.15em] text-white/55 max-w-2xl mx-auto">
                KYC · KYB · AML — Automatisiertes Compliance-Engineering nach GwG
              </p>
            </motion.div>
          </div>
        </section>

        {/* Bank Selection */}
        <section className="py-16 bg-navy-light/20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeInUp} className="mb-12">
              <div className="mb-3 flex items-center gap-2">
                <Landmark className="h-5 w-5 text-gold" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  Verfahrensschritt 1
                </span>
              </div>
              <h2 className="text-balance text-3xl font-bold text-foreground mb-4">
                Kontoführendes Institut bestimmen
              </h2>
              <div className="flex items-center gap-2 mb-4">
                <Lock className="h-4 w-4 text-gold" />
                <p className="text-white/75">
                  Verschlüsselte Schnittstellenanbindung an {GERMAN_BANKS_WITH_LOGOS.length} zugelassene deutsche Kreditinstitute
                </p>
              </div>
              <p className="text-pretty text-sm text-white/60 leading-relaxed max-w-2xl">
                Bestimmen Sie das Institut, über das Ihre Legitimationsprüfung erfolgt. Sämtliche
                Datenübertragungen erfolgen Ende-zu-Ende-verschlüsselt und entsprechen den aufsichtsrechtlichen
                Vorgaben der BaFin sowie den Standards des Geldwäschegesetzes.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ staggerChildren: 0.03, delayChildren: 0.05 }}
              viewport={{ once: true }}
              className="space-y-3"
            >
              {GERMAN_BANKS_WITH_LOGOS.map((bank) => (
                <motion.button
                  key={bank.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => handleBankSelect(bank.id)}
                  className={`w-full group relative p-4 rounded-lg border-2 transition-all duration-300 flex items-center justify-between ${
                    selectedBank === bank.id
                      ? "border-gold bg-gold/15 shadow-lg shadow-gold/20"
                      : "border-white/15 bg-white/5 hover:border-gold/40 hover:bg-white/8"
                  }`}
                >
                  <div className="flex items-center gap-4 flex-1">
                    {/* Bank Logo */}
                    <div className="relative w-16 h-10 bg-white rounded flex items-center justify-center p-2 shrink-0">
                      <img
                        src={bank.logoUrl || "/placeholder.svg"}
                        alt={bank.name}
                        className="h-full w-full object-contain"
                        onError={(e) => {
                          // Fallback if image fails to load
                          ;(e.target as HTMLElement).textContent = bank.name
                        }}
                      />
                    </div>

                    {/* Bank Name & Info */}
                    <div className="flex-1">
                      <h3 className="font-semibold text-white">
                        {bank.name}
                      </h3>
                      {bank.headquarters && (
                        <p className="text-xs text-white/50 mt-0.5">
                          {bank.headquarters}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Security Badge */}
                  <div className="flex items-center gap-2 shrink-0">
                    {selectedBank === bank.id && (
                      <motion.div
                        layoutId="selectedCheckmark"
                        className="w-6 h-6 rounded-full bg-gold flex items-center justify-center"
                      >
                        <CheckCircle2 className="w-5 h-5 text-navy" />
                      </motion.div>
                    )}
                    <div className="text-right text-xs">
                      <span className="inline-flex items-center gap-1 text-white/70 px-2 py-1 rounded bg-white/5">
                        <Lock className="h-3 w-3 text-gold" />
                        Verschlüsselte Anbindung
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Selected Bank Info */}
        {selectedBankInfo && (
          <section className="py-12 bg-navy-light/30">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="rounded-lg bg-gradient-to-r from-gold/10 to-gold/5 border border-gold/40 p-8"
              >
                <div className="mb-4 flex items-center gap-2">
                  <FileCheck className="h-5 w-5 text-gold" />
                  <h3 className="text-xl font-bold text-gold">
                    Gewähltes Kreditinstitut
                  </h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/50 mb-1">Institut</p>
                    <p className="font-semibold text-white">
                      {selectedBankInfo.name}
                    </p>
                  </div>
                  {selectedBankInfo.headquarters && (
                    <div>
                      <p className="text-xs uppercase tracking-wider text-white/50 mb-1">Hauptsitz</p>
                      <p className="font-semibold text-white">
                        {selectedBankInfo.headquarters}
                      </p>
                    </div>
                  )}
                  {selectedBankInfo.established && (
                    <div>
                      <p className="text-xs uppercase tracking-wider text-white/50 mb-1">Gründungsjahr</p>
                      <p className="font-semibold text-white">
                        {selectedBankInfo.established}
                      </p>
                    </div>
                  )}
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/50 mb-1">Prüfstatus</p>
                    <p className="inline-flex items-center gap-1 font-semibold text-gold">
                      <CheckCircle2 className="h-4 w-4" />
                      Legitimiert
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Continue Button */}
        {selectedBank && (
          <section className="py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
              >
                <button
                  onClick={handleStartKYC}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-gold-metallic px-10 py-4 text-lg font-extrabold uppercase tracking-wide text-navy shadow-institutional transition-all hover:-translate-y-1 hover:shadow-lg active:translate-y-0"
                >
                  <Fingerprint className="h-5 w-5" />
                  Legitimationsprüfung einleiten
                </button>
                <p className="mt-4 text-xs text-white/50 max-w-md mx-auto leading-relaxed">
                  Mit Einleitung der Prüfung bestätigen Sie die Verarbeitung Ihrer Legitimationsdaten
                  gemäß den geldwäscherechtlichen Bestimmungen.
                </p>
              </motion.div>
            </div>
          </section>
        )}

        {/* Trust Section */}
        <section className="py-16 bg-navy-light/30">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeInUp} className="text-center mb-10">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Regulatorische Absicherung
              </span>
              <h2 className="text-balance text-2xl font-bold text-foreground mt-3">
                Aufsichtskonformität und Datenintegrität
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {[
                {
                  icon: Lock,
                  title: "AES-256-Verschlüsselung",
                  desc: "Durchgängige Ende-zu-Ende-Verschlüsselung sämtlicher Legitimationsdaten nach BSI-Grundschutz.",
                },
                {
                  icon: ShieldCheck,
                  title: "ISO/IEC 27001-zertifiziert",
                  desc: "Zertifiziertes Informationssicherheits-Managementsystem nach internationalem Standard.",
                },
                {
                  icon: Landmark,
                  title: "BaFin-beaufsichtigt",
                  desc: "Verfahren im Einklang mit dem Geldwäschegesetz und der Aufsicht der BaFin.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-lg bg-white/5 border border-white/10 p-6 transition-colors hover:border-gold/30"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-gold/10 border border-gold/20">
                    <item.icon className="h-5 w-5 text-gold" />
                  </div>
                  <h3 className="font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Certification seals row */}
            <motion.div
              {...fadeInUp}
              className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-white/10 pt-8"
            >
              {["§ 10 GwG", "ISO 27001", "BSI C5", "eIDAS", "DSGVO Art. 32"].map((seal) => (
                <span
                  key={seal}
                  className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white/50"
                >
                  <CheckCircle2 className="h-4 w-4 text-gold" />
                  {seal}
                </span>
              ))}
            </motion.div>
          </div>
        </section>
      </main>

      {/* KYC Checkout Modal with Embedded Banxa */}
      {showBanxaModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] bg-black/80 flex items-center justify-center p-0 md:p-4"
          onClick={() => setShowBanxaModal(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl h-[90vh] rounded-lg overflow-hidden bg-background shadow-2xl flex flex-col"
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-navy-light to-navy-light/80 border-b-2 border-gold px-6 py-5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex h-10 w-10 items-center justify-center rounded-lg bg-gold/15 border border-gold/30">
                  <Fingerprint className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gold">
                    {selectedBankInfo?.name} — Legitimationsprüfung
                  </h2>
                  <p className="text-sm text-white/60 mt-1">
                    Verifizierung über den zertifizierten Partner Banxa. Sämtliche Daten Ende-zu-Ende-verschlüsselt.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowBanxaModal(false)}
                className="p-2 rounded-lg bg-white/10 hover:bg-gold/20 transition-colors"
                aria-label="Schließen"
              >
                <X className="h-6 w-6 text-white" />
              </button>
            </div>

            {/* Loading State */}
            {!iframeLoaded && (
              <div className="flex-1 flex items-center justify-center bg-navy-light/30">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  className="w-12 h-12 border-4 border-gold/30 border-t-gold rounded-full"
                />
              </div>
            )}

            {/* Banxa Verification Iframe - Embedded directly in modal */}
            <iframe
              src="https://checkout.banxa.com/verification"
              title="KYC Legitimationsprüfung — Banxa"
              className="flex-1 w-full h-full border-0"
              onLoad={handleIframeLoad}
              allow="payment; camera; microphone"
              referrerPolicy="strict-origin-when-cross-origin"
            />

            {/* Security Footer */}
            <div className="border-t border-white/10 bg-navy-light/50 px-6 py-4 shrink-0">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <Lock className="h-4 w-4 text-gold flex-shrink-0" />
                  <p className="text-xs text-white/70">
                    PCI-DSS Level 1 zertifiziert. Ihre Daten werden nie auf unseren Servern gespeichert.
                  </p>
                </div>
                <a
                  href="https://checkout.banxa.com/verification"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gold transition-colors hover:bg-gold/10"
                >
                  Verifizierung extern öffnen
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      <SiteFooter />
    </div>
  )
}
