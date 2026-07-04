"use client"

import { useState, useEffect } from "react"
import { ChevronRight, ArrowRight, CheckCircle2, Loader2 } from "lucide-react"
import { motion } from "framer-motion"

const GERMAN_BANKS = [
  { id: "deutsche-bank", name: "Deutsche Bank", logo: "DB" },
  { id: "commerzbank", name: "Commerzbank", logo: "CB" },
  { id: "sparkasse", name: "Sparkasse", logo: "SK" },
  { id: "berliner-sparkasse", name: "Berliner Sparkasse", logo: "BS" },
  { id: "haspa", name: "Hamburger Sparkasse", logo: "HA" },
  { id: "frankfurter-sparkasse", name: "Frankfurter Sparkasse", logo: "FS" },
  { id: "berliner-volksbank", name: "Berliner Volksbank", logo: "BV" },
  { id: "volksbank-koeln-bonn", name: "Volksbank Köln Bonn", logo: "VB" },
  { id: "ing-deutschland", name: "ING Deutschland", logo: "ING" },
  { id: "n26", name: "N26", logo: "N26" },
  { id: "dkb", name: "DKB", logo: "DKB" },
  { id: "postbank", name: "Postbank", logo: "PB" },
]

const VERIFICATION_STEPS = [
  "Basisdaten",
  "Ausweisdokument",
  "Biometrie",
  "PEP & Sanktionen",
  "GwG Prüfung",
  "Abschluss",
]

function generateDemoCustomer() {
  const firstNames = [
    "Max",
    "Anna",
    "Thomas",
    "Julia",
    "Michael",
    "Sarah",
    "Daniel",
    "Lisa",
  ]
  const lastNames = [
    "Müller",
    "Schmidt",
    "Weber",
    "Meyer",
    "Wagner",
    "Becker",
    "Schulz",
    "Hoffmann",
  ]

  const first = firstNames[Math.floor(Math.random() * firstNames.length)]
  const last = lastNames[Math.floor(Math.random() * lastNames.length)]
  const custNum = Math.floor(100000 + Math.random() * 900000)
  const riskLevel = ["Niedrig", "Mittel", "Erhöht"][
    Math.floor(Math.random() * 3)
  ]

  return {
    name: `${first} ${last}`,
    customerId: `KYC-${custNum}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@example.de`,
    address: `${Math.floor(Math.random() * 999) + 1} Straße, 10115 Berlin`,
    nationality: "Deutschland",
    verificationId: `DE-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
    riskScore: Math.floor(Math.random() * 100),
    riskLevel,
    status: "Verifizierungsprozess läuft",
  }
}

export default function DashboardPage() {
  const [step, setStep] = useState(1)
  const [selectedBank, setSelectedBank] = useState<string | null>(null)
  const [customer] = useState(generateDemoCustomer())
  const [currentVerificationStep, setCurrentVerificationStep] = useState(0)
  const [showPaymentModal, setShowPaymentModal] = useState(false)

  const canProceed = step === 1 ? selectedBank !== null : true

  const handleNext = () => {
    if (step === 3) {
      setShowPaymentModal(true)
    } else {
      setStep(step + 1)
    }
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      {/* Payment Modal */}
      {showPaymentModal && (
        <BanxaPaymentModal
          selectedBank={selectedBank}
          onClose={() => setShowPaymentModal(false)}
        />
      )}

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold text-white mb-2">
            DER MODERNE WEG ZUR KYC-KOMPLIANZ
          </h1>
          <p className="text-lg text-white/60">
            Verifizieren Sie Ihre Identität in wenigen Schritten mit unserer
            hochsicheren Plattform.
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-12 flex items-center justify-between">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full font-bold transition-all ${
                  s <= step
                    ? "bg-gold text-navy shadow-lg"
                    : "bg-navy-light text-white/60"
                }`}
              >
                {s < step ? <CheckCircle2 className="h-6 w-6" /> : s}
              </div>
              {s < 3 && (
                <div
                  className={`h-1 flex-1 mx-2 transition-all ${
                    s < step ? "bg-gold" : "bg-navy-light"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-lg shadow-institutional p-8">
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-navy mb-6">
                Schritt 1: Bank auswählen
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {GERMAN_BANKS.map((bank) => (
                  <motion.button
                    key={bank.id}
                    onClick={() => setSelectedBank(bank.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedBank === bank.id
                        ? "border-gold bg-gold/10"
                        : "border-gray-200 hover:border-gold/50"
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-navy text-left">
                          {bank.name}
                        </div>
                      </div>
                      {selectedBank === bank.id && (
                        <CheckCircle2 className="h-5 w-5 text-gold flex-shrink-0" />
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-navy mb-6">
                Schritt 2: Kundeninformationen
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="text-sm font-semibold text-navy/70">
                    Name
                  </label>
                  <p className="text-lg font-bold text-navy mt-1">
                    {customer.name}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="text-sm font-semibold text-navy/70">
                    Kundennummer
                  </label>
                  <p className="text-lg font-bold text-navy mt-1">
                    {customer.customerId}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="text-sm font-semibold text-navy/70">
                    E-Mail
                  </label>
                  <p className="text-lg font-bold text-navy mt-1">
                    {customer.email}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="text-sm font-semibold text-navy/70">
                    Adresse
                  </label>
                  <p className="text-lg font-bold text-navy mt-1">
                    {customer.address}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="text-sm font-semibold text-navy/70">
                    Nationalität
                  </label>
                  <p className="text-lg font-bold text-navy mt-1">
                    {customer.nationality}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <label className="text-sm font-semibold text-navy/70">
                    Verifizierungs-ID
                  </label>
                  <p className="text-lg font-bold text-navy mt-1">
                    {customer.verificationId}
                  </p>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-navy mb-8">
                Schritt 3: Verifizierungsprozess
              </h2>
              <div className="space-y-4">
                {VERIFICATION_STEPS.map((stepName, idx) => (
                  <motion.div
                    key={idx}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      idx < currentVerificationStep
                        ? "border-green-500 bg-green-50"
                        : idx === currentVerificationStep
                          ? "border-gold bg-gold/10"
                          : "border-gray-200 bg-gray-50"
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-navy">
                        {stepName}
                      </span>
                      {idx < currentVerificationStep ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      ) : idx === currentVerificationStep ? (
                        <Loader2 className="h-5 w-5 text-gold animate-spin" />
                      ) : null}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-8 flex gap-4">
            {step > 1 && (
              <motion.button
                onClick={() => setStep(step - 1)}
                className="px-6 py-3 rounded-full border-2 border-gray-300 text-navy font-semibold hover:border-navy transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Zurück
              </motion.button>
            )}
            <motion.button
              onClick={handleNext}
              disabled={!canProceed}
              className={`flex-1 md:flex-none px-8 py-3 rounded-full font-semibold flex items-center gap-2 transition-all ${
                canProceed
                  ? "bg-gold text-navy hover:shadow-lg"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
              whileHover={canProceed ? { scale: 1.05 } : {}}
              whileTap={canProceed ? { scale: 0.95 } : {}}
            >
              {step === 3
                ? "Zur Zahlung fortfahren"
                : `Weiter (Schritt ${step + 1})`}
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Auto-advance verification steps */}
      {step === 3 && currentVerificationStep < VERIFICATION_STEPS.length && (
        <VerificationAutoAdvance
          onStepComplete={() =>
            setCurrentVerificationStep(Math.min(currentVerificationStep + 1, 6))
          }
        />
      )}
    </div>
  )
}

function VerificationAutoAdvance({
  onStepComplete,
}: {
  onStepComplete: () => void
}) {
  const [isRunning] = useState(true)

  useEffect(() => {
    if (!isRunning) return

    const timer = setTimeout(() => {
      onStepComplete()
    }, 2000)

    return () => clearTimeout(timer)
  }, [isRunning, onStepComplete])

  return null
}

function BanxaPaymentModal({
  selectedBank,
  onClose,
}: {
  selectedBank: string | null
  onClose: () => void
}) {
  const [loading, setLoading] = useState(true)
  const bankName =
    GERMAN_BANKS.find((b) => b.id === selectedBank)?.name || "Selected Bank"

  useEffect(() => {
    // Simulate loading time before showing Banxa
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="w-full max-w-4xl bg-white rounded-lg shadow-2xl overflow-hidden"
      >
        {/* Top Bar */}
        <div className="bg-navy text-white px-6 py-4 flex items-center justify-between border-b border-gold/20">
          <div>
            <h3 className="font-bold text-lg">KYC-WERK</h3>
            <p className="text-sm text-white/70">Sichere Zahlung</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-white/70">Ausgewählte Bank:</p>
            <p className="font-semibold">{bankName}</p>
          </div>
          <motion.button
            onClick={onClose}
            className="ml-4 p-2 hover:bg-white/10 rounded-lg transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight className="h-6 w-6 rotate-90" />
          </motion.button>
        </div>

        {/* Content */}
        <div className="h-[600px] relative">
          {loading ? (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <Loader2 className="h-12 w-12 text-gold animate-spin mx-auto mb-4" />
                <p className="text-navy font-semibold">
                  Banxa Checkout wird geladen...
                </p>
                <p className="text-sm text-navy/60 mt-2">
                  Entwicklerversion - https://checkout.banxa.com
                </p>
              </div>
            </div>
          ) : (
            <iframe
              src="https://checkout.banxa.com"
              className="w-full h-full border-none"
              title="Banxa Payment Gateway"
              sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
            />
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
