"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { X, ExternalLink, AlertCircle } from "lucide-react"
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

export default function KYCPage() {
  const [selectedBank, setSelectedBank] = useState<string | null>(null)
  const [showBanxaModal, setShowBanxaModal] = useState(false)
  const [iframeLoaded, setIframeLoaded] = useState(false)

  const handleBankSelect = (bankId: string) => {
    setSelectedBank(bankId)
  }

  const handleStartPayment = () => {
    if (selectedBank) {
      setShowBanxaModal(true)
    }
  }

  const selectedBankInfo = GERMAN_BANKS_WITH_LOGOS.find(
    (b) => b.id === selectedBank
  )

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-background pt-16 pb-12 sm:pt-20">
          <div className="absolute inset-0 bg-structural-grid opacity-40" />
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                KYC-Prozess
              </h1>
              <p className="text-lg text-white/70 max-w-2xl mx-auto">
                Wählen Sie Ihre Bank und beginnen Sie den schnellen,
                sicheren Identitätsprüfungsprozess
              </p>
            </motion.div>
          </div>
        </section>

        {/* Bank Selection */}
        <section className="py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeInUp} className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Schritt 1: Bankauswahl
              </h2>
              <p className="text-white/60">
                Wählen Sie Ihre Bank aus unserer Liste von{" "}
                {GERMAN_BANKS_WITH_LOGOS.length} professionellen
                Finanzinstituten
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ staggerChildren: 0.05, delayChildren: 0.1 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {GERMAN_BANKS_WITH_LOGOS.map((bank) => (
                <motion.button
                  key={bank.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => handleBankSelect(bank.id)}
                  className={`group relative p-6 rounded-lg border-2 transition-all duration-300 ${
                    selectedBank === bank.id
                      ? "border-gold bg-gold/10"
                      : "border-white/20 bg-white/5 hover:border-gold/50 hover:bg-white/10"
                  }`}
                >
                  <div className="flex flex-col items-center gap-4">
                    {/* Bank Logo */}
                    <div className="relative w-20 h-12 bg-white rounded flex items-center justify-center p-2">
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

                    {/* Bank Name */}
                    <h3 className="font-semibold text-white text-center">
                      {bank.name}
                    </h3>

                    {/* Selection Indicator */}
                    {selectedBank === bank.id && (
                      <motion.div
                        layoutId="selectedBankIndicator"
                        className="absolute top-3 right-3 w-6 h-6 bg-gold rounded-full flex items-center justify-center"
                      >
                        <div className="w-2 h-2 bg-navy rounded-full" />
                      </motion.div>
                    )}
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

      {/* Banxa Modal */}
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
            className="w-full max-w-4xl max-h-[90vh] rounded-lg overflow-hidden bg-background shadow-2xl"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-navy-light border-b border-gold/20 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-foreground">
                  {selectedBankInfo?.name} — Sichere Zahlung
                </h2>
                <p className="text-sm text-white/60 mt-1">
                  Powered by {COMPANY_INFO.name}
                </p>
              </div>
              <button
                onClick={() => setShowBanxaModal(false)}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                aria-label="Modal schließen"
              >
                <X className="h-5 w-5 text-white" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-auto h-[calc(90vh-80px)] flex flex-col">
              {/* Loading State */}
              {!iframeLoaded && (
                <div className="flex-1 flex items-center justify-center bg-navy-light">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="w-12 h-12 border-4 border-gold/30 border-t-gold rounded-full"
                  />
                </div>
              )}

              {/* Banxa Iframe */}
              <iframe
                src="https://checkout.banxa.com?demoMode=true"
                title="Banxa Payment Checkout"
                className="w-full flex-1 border-0"
                onLoad={() => setIframeLoaded(true)}
                allow="payment"
                style={{ minHeight: "600px" }}
              />

              {/* Fallback Info */}
              <div className="border-t border-white/10 p-6 bg-navy-light">
                <div className="flex gap-3">
                  <AlertCircle className="h-5 w-5 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-white font-semibold">
                      Sicherer Zahlungskanal
                    </p>
                    <p className="text-xs text-white/60 mt-1">
                      Ihre Zahlungsinformationen werden direkt mit Banxa
                      verarbeitet und sind vollständig verschlüsselt.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      <SiteFooter />
    </div>
  )
}
