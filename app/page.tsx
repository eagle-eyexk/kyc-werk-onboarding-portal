"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Zap, Award, Shield } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HomepageSlideshowBackground } from "@/components/homepage-slideshow-background"
import { COMPANY_INFO, SECURITY_FEATURES, COMPLIANCE_FEATURES } from "@/lib/company-info"
import { GERMAN_BANKS_WITH_LOGOS } from "@/lib/bank-logos"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true },
}

const containerVariants = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  viewport: { once: true },
}

export default function Page() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <HomepageSlideshowBackground />
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-32 sm:pt-28 sm:pb-40">
          <div className="absolute inset-0 bg-structural-grid opacity-20" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-flex items-center gap-2 rounded-full bg-gold/10 px-4 py-2 text-sm font-semibold text-gold mb-6"
              >
                <Award className="h-4 w-4" />
                BaFin & GwG zertifiziert
              </motion.div>

              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-5xl sm:text-6xl font-bold text-foreground tracking-tight leading-tight mb-6"
              >
                {COMPANY_INFO.slogan}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl text-white/70 mb-8 max-w-2xl mx-auto leading-relaxed"
              >
                {COMPANY_INFO.mission}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link
                  href="/kyc"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-gold-metallic px-8 py-4 text-base font-extrabold uppercase tracking-wide text-navy shadow-institutional transition-all hover:-translate-y-1 hover:shadow-lg active:translate-y-0"
                >
                  KYC-Prozess starten
                  <Zap className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-gold/40 px-8 py-4 text-base font-bold uppercase tracking-wide text-white/80 transition-all hover:border-gold hover:text-gold hover:bg-gold/5"
                >
                  Mehr erfahren
                </Link>
              </motion.div>

              {/* Trust Indicators - Regulatory Stamps */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="mt-12 flex flex-wrap justify-center gap-6 max-w-3xl mx-auto"
              >
                {[
                  { label: "ISO 27001", badge: "🔐" },
                  { label: "BSI C5", badge: "✓" },
                  { label: "BaFin reguliert", badge: "⚖" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + i * 0.1, duration: 0.6 }}
                    className="flex flex-col items-center gap-2 px-4 py-3 rounded-lg border border-gold/30 bg-gold/5"
                  >
                    <span className="text-2xl">{item.badge}</span>
                    <span className="text-xs font-semibold text-gold text-center">
                      {item.label}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Bank Logo Strip */}
        <section className="border-y border-white/10 bg-navy-light/40 py-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Im Einsatz bei führenden deutschen Finanzinstituten
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {GERMAN_BANKS_WITH_LOGOS.map((bank) => (
                <div
                  key={bank.id}
                  className="flex h-14 w-32 items-center justify-center rounded-md bg-white p-3"
                >
                  <img
                    src={bank.logoUrl || "/placeholder.svg"}
                    alt={`${bank.name} Logo`}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-navy-light/30">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Bankengenierie für Compliance
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                Professionelle KYC/KYB-Infrastruktur, die Ihre Anforderungen
                versteht
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {SECURITY_FEATURES.slice(0, 3).map((feature, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="rounded-lg bg-white/5 border border-white/10 p-6 hover:border-gold/50 transition-colors"
                >
                  <Shield className="h-8 w-8 text-gold mb-4" />
                  <h3 className="font-bold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-white/60">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Certifications Section */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Regulatorische Konformität
              </h2>
              <p className="text-white/60">
                Zertifizierungen und Compliance-Standards auf institutionellem
                Niveau
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-3 gap-4"
            >
              {COMPANY_INFO.certifications.map((cert, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="rounded-lg bg-gradient-to-br from-gold/10 to-gold/5 border border-gold/30 p-6"
                >
                  <Award className="h-6 w-6 text-gold mb-3" />
                  <h3 className="font-bold text-white text-sm">{cert.name}</h3>
                  <p className="text-xs text-white/60 mt-1">
                    {cert.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Partner Banks Section */}
        <section className="py-20 bg-gradient-to-b from-background to-navy-light/20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeInUp} className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Vertrauenswürdige Partnerbanken
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                KYC-WERK wird von führenden deutschen Finanzinstituten vertraut und eingesetzt
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
            >
              {GERMAN_BANKS_WITH_LOGOS.map((bank, i) => (
                <motion.div
                  key={bank.id}
                  variants={fadeInUp}
                  className="rounded-lg bg-white/5 border border-white/10 p-6 flex flex-col items-center justify-center gap-3 hover:border-gold/50 hover:bg-gold/5 transition-all"
                >
                  <div className="flex h-16 w-full items-center justify-center rounded bg-white p-3">
                    <img
                      src={bank.logoUrl || "/placeholder.svg"}
                      alt={`${bank.name} Logo`}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-semibold text-white">{bank.name}</p>
                    {bank.established && (
                      <p className="text-xs text-white/50">seit {bank.established}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Compliance Laws Section */}
        <section className="py-20 bg-navy-light/30">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Rechtliche Standards
              </h2>
              <p className="text-white/60">
                Implementierung aller relevanten Compliance-Anforderungen
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {COMPLIANCE_FEATURES.map((feature, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="rounded-lg bg-white/5 border border-white/10 p-6 hover:border-gold/50 transition-colors"
                >
                  <h3 className="font-bold text-gold mb-2">{feature.law}</h3>
                  <p className="text-white/70 mb-3">{feature.requirement}</p>
                  <p className="text-sm text-white/50">
                    Implementierung:{" "}
                    <span className="text-white">{feature.implementation}</span>
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-transparent to-gold/5" />
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Bereit für regelkonforme Compliance?
              </h2>
              <p className="text-white/60 mb-8 max-w-2xl mx-auto">
                Starten Sie Ihren KYC-Prozess jetzt. Institutionelle
                Sicherheit, deutsche Zuverlässigkeit.
              </p>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Link
                  href="/kyc"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-gold-metallic px-10 py-4 text-lg font-extrabold uppercase tracking-wide text-navy shadow-institutional transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  KYC jetzt starten
                  <Zap className="h-6 w-6" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
