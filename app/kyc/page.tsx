"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { X, ExternalLink, AlertCircle, CheckCircle2, Lock } from "lucide-react"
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

  const handleStartPayment = () => {
    if (selectedBank) {
      setBanxaError(null)
      setIframeLoaded(false)
      setShowBanxaModal(true)
      setCurrentStep(2)
      
      // Ensure Banxa loads properly with timeout fallback
      const timer = setTimeout(() => {
        if (!iframeLoaded) {
          setBanxaError("checkout_load_timeout")
        }
      }, 8000)
      
      return () => clearTimeout(timer)
    }
  }

  const handleOpenBanxaWindow = () => {
    const banxaUrl = "https://checkout.banxa.com"
    const width = 800
    const height = 700
    const left = (window.innerWidth - width) / 2
    const top = (window.innerHeight - height) / 2
    
    try {
      const newWindow = window.open(
        banxaUrl,
        "BanxaCheckout",
        `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
      )
      
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        setBanxaError("popup_blocked")
      }
    } catch (error) {
      console.error("[v0] Window opening failed:", error)
      setBanxaError("window_open_failed")
    }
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
            <p className="mt-3 text-center text-sm font-semibold text-gold">
              SCHRITT {currentStep}: {currentStep === 1 ? "BANKAUSWAHL" : currentStep === 2 ? "BESTÄTIGUNG" : "ZAHLUNGSVERARBEITUNG"}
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
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                KYC-WERK: Compliance-Engineering für Finanzdienstleister
              </h1>
              <p className="text-lg text-white/70 max-w-2xl mx-auto mb-2">
                BaFin konform. Schnell. Sicher. Mit offiziellen Banklogos und vertrauenswürdigen Partnern.
              </p>
              <p className="text-sm text-white/60 max-w-2xl mx-auto">
                KYC, KYB & AML AUTOMATISIERUNG NACH GWG
              </p>
            </motion.div>
          </div>
        </section>

        {/* Bank Selection */}
        <section className="py-16 bg-navy-light/20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeInUp} className="mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Schritt 1: Partnerbank auswählen
              </h2>
              <div className="flex items-center gap-2 mb-4">
                <Lock className="h-4 w-4 text-gold" />
                <p className="text-white/70">
                  Sichere API-Verbindung zu {GERMAN_BANKS_WITH_LOGOS.length} vertrauenswürdigen deutschen Finanzinstituten
                </p>
              </div>
              <p className="text-sm text-white/60">
                Wählen Sie Ihre Bank aus unserer Liste von professionellen Finanzdienstleistern. Alle Verbindungen sind verschlüsselt und BaFin-konform.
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
                        src={bank.logoUrl}
                        alt={bank.name}
                        className="max-w-full max-h-full object-contain"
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
                        Sichere API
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
                <h3 className="text-xl font-bold text-gold mb-4">
                  Ausgewählte Bank
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <p className="text-sm text-white/60 mb-1">Bank</p>
                    <p className="font-semibold text-white">
                      {selectedBankInfo.name}
                    </p>
                  </div>
                  {selectedBankInfo.headquarters && (
                    <div>
                      <p className="text-sm text-white/60 mb-1">Sitz</p>
                      <p className="font-semibold text-white">
                        {selectedBankInfo.headquarters}
                      </p>
                    </div>
                  )}
                  {selectedBankInfo.established && (
                    <div>
                      <p className="text-sm text-white/60 mb-1">Gegründet</p>
                      <p className="font-semibold text-white">
                        {selectedBankInfo.established}
                      </p>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-white/60 mb-1">Status</p>
                    <p className="font-semibold text-gold">Verifiziert</p>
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
                  onClick={handleStartPayment}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-gold-metallic px-10 py-4 text-lg font-extrabold uppercase tracking-wide text-navy shadow-institutional transition-all hover:-translate-y-1 hover:shadow-lg active:translate-y-0"
                >
                  Zur Zahlungsseite fortfahren
                  <ExternalLink className="h-5 w-5" />
                </button>
              </motion.div>
            </div>
          </section>
        )}

        {/* Trust Section */}
        <section className="py-16 bg-navy-light/30">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeInUp} className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Sicherheit & Vertrauen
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
                  title: "Ende-zu-Ende verschlüsselt",
                  desc: "AES-256 Verschlüsselung für alle Daten",
                },
                {
                  title: "ISO 27001 zertifiziert",
                  desc: "Internationaler Sicherheitsstandard",
                },
                {
                  title: "BaFin reguliert",
                  desc: "Vollständig reguliert und überwacht",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-lg bg-white/5 border border-white/10 p-6"
                >
                  <h3 className="font-bold text-gold mb-2">{item.title}</h3>
                  <p className="text-sm text-white/60">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>

      {/* Banxa Payment Modal */}
      {showBanxaModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setShowBanxaModal(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-lg overflow-hidden bg-background shadow-2xl"
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-navy-light to-navy-light/80 border-b-2 border-gold px-6 py-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gold">
                  {selectedBankInfo?.name} — Sichere Zahlung
                </h2>
                <p className="text-sm text-white/60 mt-1">
                  Zahlungsverarbeitung durch Banxa. Alle Daten verschlüsselt.
                </p>
              </div>
              <button
                onClick={() => setShowBanxaModal(false)}
                className="p-2 rounded-lg bg-white/10 hover:bg-gold/20 transition-colors"
                aria-label="Schließen"
              >
                <X className="h-6 w-6 text-white" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-8 space-y-6">
              {/* Status Message */}
              <div className="rounded-lg bg-gold/10 border border-gold/40 p-6">
                <div className="flex gap-4">
                  <Lock className="h-6 w-6 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-white mb-2">
                      Bankgelinde Zahlung gestartet
                    </h3>
                    <p className="text-sm text-white/80 mb-4">
                      Der sichere Zahlungskanal wird in einem neuen Fenster geöffnet. Alle Zahlungsdaten werden direkt mit Banxa verarbeitet und sind end-zu-end verschlüsselt.
                    </p>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleOpenBanxaWindow}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-gold-metallic px-6 py-4 font-bold uppercase tracking-wide text-navy transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <ExternalLink className="h-5 w-5" />
                  Zahlungsfenster öffnen
                </button>
                <button
                  onClick={() => setShowBanxaModal(false)}
                  className="flex-1 inline-flex items-center justify-center rounded-lg border-2 border-gold/40 px-6 py-4 font-bold uppercase text-white/80 transition-colors hover:border-gold hover:text-gold hover:bg-gold/5"
                >
                  Später fortfahren
                </button>
              </div>

              {/* Error Display */}
              {banxaError && (
                <div className="rounded-lg bg-red-500/10 border border-red-500/40 p-4">
                  <p className="text-sm text-white/80">
                    {banxaError === "popup_blocked"
                      ? "Popup wurde möglicherweise blockiert. Bitte überprüfen Sie Ihre Browser-Einstellungen."
                      : banxaError === "window_open_failed"
                      ? "Das Zahlungsfenster konnte nicht geöffnet werden. Bitte versuchen Sie es später erneut."
                      : "Die Zahlung konnte nicht gestartet werden. Bitte laden Sie die Seite neu und versuchen Sie es erneut."}
                  </p>
                </div>
              )}

              {/* Info Footer */}
              <div className="border-t border-white/10 pt-6">
                <p className="text-xs text-white/60">
                  Banxa ist eine PCI-DSS Level 1 zertifizierte Zahlungsplattform. Ihre Zahlungsinformationen werden nie auf unseren Servern gespeichert.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      <SiteFooter />
    </div>
  )
}
