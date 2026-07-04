"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { CheckCircle2, Home } from "lucide-react"

export default function SuccessPage() {
  const checkmarkVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        delay: 0.2,
      },
    },
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 12 },
    },
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4 flex items-center justify-center">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-2xl w-full"
      >
        <div className="bg-white rounded-lg shadow-institutional p-8 md:p-12 text-center">
          {/* Checkmark Animation */}
          <motion.div
            variants={checkmarkVariants}
            className="mb-8 flex justify-center"
          >
            <div className="relative w-24 h-24">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-4 border-gold/20 rounded-full"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <CheckCircle2 className="w-20 h-20 text-green-500" />
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div variants={containerVariants} className="space-y-6">
            <motion.h1
              variants={itemVariants}
              className="text-5xl font-extrabold text-navy"
            >
              Vielen Dank!
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl text-navy/70 leading-relaxed"
            >
              Ihre Anfrage wurde erfolgreich übermittelt.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="bg-gold/10 border-2 border-gold rounded-lg p-8"
            >
              <p className="text-navy/80 text-lg">
                Unser Compliance-Team wird Ihren Vorgang prüfen und Sie in
                Kürze kontaktieren. Sie erhalten eine Bestätigung per E-Mail
                mit weiteren Informationen zum Verifikationsprozess.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="space-y-3 text-sm text-navy/60"
            >
              <p>
                <strong>Referenznummer:</strong> KYC-{Math.random().toString(36).substring(2, 9).toUpperCase()}
              </p>
              <p>
                <strong>Status:</strong> Verifizierung läuft
              </p>
              <p>
                <strong>Geschätzter Zeitraum:</strong> 2-5 Werktage
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-gray-50 rounded-lg p-6 text-left"
            >
              <h3 className="font-semibold text-navy mb-3">
                Was passiert jetzt?
              </h3>
              <ol className="space-y-2 text-sm text-navy/70">
                <li>
                  <strong className="text-navy">1.</strong> Ihre Daten werden
                  verschlüsselt und geprüft
                </li>
                <li>
                  <strong className="text-navy">2.</strong> Automatische
                  Sanktionsprüfung läuft
                </li>
                <li>
                  <strong className="text-navy">3.</strong> Manuelle Überprüfung
                  durch Compliance-Team
                </li>
                <li>
                  <strong className="text-navy">4.</strong> Bestätigung per
                  E-Mail
                </li>
              </ol>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex gap-4 pt-4"
            >
              <Link
                href="/"
                className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 bg-navy text-white rounded-full font-semibold hover:bg-navy-light transition-colors"
              >
                <Home className="h-4 w-4" />
                Zurück zur Startseite
              </Link>
            </motion.div>
          </motion.div>

          {/* Security Badge */}
          <motion.div
            variants={itemVariants}
            className="mt-8 pt-8 border-t border-gray-200"
          >
            <p className="text-xs text-navy/50 mb-3">
              Ihre Daten sind geschützt durch:
            </p>
            <div className="flex items-center justify-center gap-4 text-xs text-navy/60">
              <span>✓ SSL-Verschlüsselung</span>
              <span>✓ ISO 27001</span>
              <span>✓ GDPR-konform</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
