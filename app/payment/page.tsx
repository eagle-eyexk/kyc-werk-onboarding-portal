"use client"

import { motion } from "framer-motion"
import { ExternalLink, ArrowRight } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function PaymentPage() {
  const [goingToSuccess, setGoingToSuccess] = useState(false)

  return (
    <div className="min-h-screen bg-background py-12 px-4 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full"
      >
        <div className="bg-white rounded-lg shadow-institutional p-8 text-center">
          <div className="mb-6">
            <h1 className="text-4xl font-extrabold text-navy mb-4">
              Sichere Zahlung wird geladen
            </h1>
            <p className="text-lg text-navy/70">
              Das Banxa-Zahlungsgateway wird geladen. Falls es nicht angezeigt
              wird, klicken Sie unten auf den Link, um zur externen
              Zahlungsseite zu gelangen.
            </p>
          </div>

          <div className="bg-gold/10 border-2 border-gold rounded-lg p-8 my-8">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-navy mb-2">
                Zahlungsstatus
              </h2>
              <p className="text-navy/60">
                Ihre Verifizierung wird verarbeitet. Bitte folgen Sie den
                Anweisungen auf der Zahlungsseite.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <motion.a
                href="https://checkout.banxa.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-navy text-white rounded-full font-semibold hover:bg-navy-light transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Banxa Checkout öffnen
                <ExternalLink className="h-4 w-4" />
              </motion.a>

              <p className="text-sm text-navy/60">
                oder fahren Sie fort, nachdem Sie die Zahlung abgeschlossen
                haben:
              </p>

              <motion.button
                onClick={() => setGoingToSuccess(true)}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold text-navy rounded-full font-semibold hover:shadow-lg transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Zahlungsbestätigung abschließen
                <ArrowRight className="h-4 w-4" />
              </motion.button>

              {goingToSuccess && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4"
                >
                  <p className="text-sm text-navy/60 mb-3">
                    Leitung wird weitergeleitet...
                  </p>
                  <Link href="/success" className="text-gold font-semibold">
                    Falls nicht weitergeleitet, klicken Sie hier
                  </Link>
                </motion.div>
              )}
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 text-left">
            <h3 className="font-semibold text-navy mb-3">
              Zahlungsinformationen:
            </h3>
            <ul className="space-y-2 text-sm text-navy/70">
              <li>✓ 256-Bit SSL-Verschlüsselung</li>
              <li>✓ PCI-DSS Level 1 konform</li>
              <li>✓ Sichere Datenübertragung</li>
              <li>✓ TÜV-zertifiziert</li>
            </ul>
          </div>
        </div>

        {/* Debug info for dev mode */}
        <div className="mt-8 text-center text-xs text-white/40">
          <p>Banxa URL: https://checkout.banxa.com</p>
          <p>Entwicklerversion - Für Testzwecke</p>
        </div>
      </motion.div>
    </div>
  )
}
