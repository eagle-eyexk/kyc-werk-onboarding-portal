"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { AnimatedBankBackground } from "@/components/animated-bank-background"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true },
}

const containerVariants = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  viewport: { once: true },
}

// Real German bank data from Wikimedia Commons
const germanBanks = [
  {
    name: "Deutsche Bank",
    founded: "1870",
    description: "Führende Geschäftsbank mit internationaler Präsenz",
    logoUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/e/eb/Deutsche_Bank_logo_without_text.svg/200px-Deutsche_Bank_logo_without_text.svg.png",
    headquarters: "Frankfurt am Main",
  },
  {
    name: "Commerzbank",
    founded: "1870",
    description: "Private Bankdienstleistungen und Firmenkunden",
    logoUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/a/a9/Commerzbank_Logo.svg/200px-Commerzbank_Logo.svg.png",
    headquarters: "Frankfurt am Main",
  },
  {
    name: "Bayerische Landesbank",
    founded: "1828",
    description: "Öffentlich-rechtliche Universalbank des Freistaates Bayern",
    logoUrl: "https://upload.wikimedia.org/wikipedia/de/thumb/8/87/BayLB-Logo.svg/220px-BayLB-Logo.svg.png",
    headquarters: "München",
  },
  {
    name: "DZ Bank",
    founded: "1996",
    description: "Zentralinstitut der genossenschaftlichen Banken",
    logoUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/1/1d/DZ_BANK_Logo.svg/200px-DZ_BANK_Logo.svg.png",
    headquarters: "Frankfurt am Main",
  },
  {
    name: "Hypovereinsbank",
    founded: "1998",
    description: "Universalbank mit Fokus auf Private Banking und Wealth Management",
    logoUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/0/05/HypoVereinsbank_Logo.svg/220px-HypoVereinsbank_Logo.svg.png",
    headquarters: "München",
  },
  {
    name: "Postbank",
    founded: "1990",
    description: "Retail-Banking-Angebot mit breiter Filialenpräsenz",
    logoUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b2/Postbank_Logo.svg/200px-Postbank_Logo.svg.png",
    headquarters: "Bonn",
  },
  {
    name: "ING-DiBa",
    founded: "2000",
    description: "Deutschlands führende Direktbank für Retail-Kunden",
    logoUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/7/72/ING-DiBa_Logo.svg/200px-ING-DiBa_Logo.svg.png",
    headquarters: "Frankfurt am Main",
  },
  {
    name: "Landesbank Baden-Württemberg",
    founded: "1999",
    description: "Öffentlich-rechtliche Bank für Südwestdeutschland",
    logoUrl: "https://upload.wikimedia.org/wikipedia/de/thumb/f/f6/LBBW-Logo.svg/220px-LBBW-Logo.svg.png",
    headquarters: "Stuttgart",
  },
  {
    name: "Sparkassen-Finanzgruppe",
    founded: "1818",
    description: "Dezentrales Netzwerk von Sparkassen deutschlandweit",
    logoUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/5/52/Sparkasse_logo.svg/220px-Sparkasse_logo.svg.png",
    headquarters: "Bonn",
  },
  {
    name: "Norddeutsche Landesbank",
    founded: "2002",
    description: "Öffentlich-rechtliche Universalbank Nordeuropas",
    logoUrl: "https://upload.wikimedia.org/wikipedia/de/thumb/5/59/Norddeutsche_Landesbank_Logo.svg/220px-Norddeutsche_Landesbank_Logo.svg.png",
    headquarters: "Hannover",
  },
  {
    name: "WestLB",
    founded: "2001",
    description: "Regionalbank mit Schwerpunkt Nordrhein-Westfalen",
    logoUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f8/Westdeutsche_Landesbank_Logo.svg/200px-Westdeutsche_Landesbank_Logo.svg.png",
    headquarters: "Düsseldorf",
  },
  {
    name: "Bankhaus Lampe",
    founded: "1852",
    description: "Private Vermögensberatung und Privatebanking",
    logoUrl: "https://upload.wikimedia.org/wikipedia/de/thumb/3/39/Bankhaus_Lampe_Logo.jpg/220px-Bankhaus_Lampe_Logo.jpg",
    headquarters: "Bielefeld",
  },
]

export function ClientPartnersContent() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-background pt-20 pb-32 sm:pt-28 sm:pb-40">
          <AnimatedBankBackground />
          <div className="absolute inset-0 bg-structural-grid opacity-20" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-5xl sm:text-6xl font-bold text-foreground tracking-tight leading-tight mb-6"
              >
                Vertrauenswürdige Partnerbanken
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-xl text-white/70 mb-8 max-w-2xl mx-auto leading-relaxed"
              >
                KYC-WERK wird von führenden deutschen Finanzinstituten vertraut. Unsere Plattform unterstützt Banken aller Größen bei der Erfüllung ihrer Compliance-Anforderungen.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-base text-white/60 max-w-3xl mx-auto"
              >
                Vom Private Banking bis zum Retail-Banking: Unsere Technologie skaliert mit Ihren Anforderungen und unterstützt alle Aspekte der GwG-konformen Kundenbetreuung.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Partner Banks Grid */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                {germanBanks.length} führende deutsche Finanzinstitute
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                Von Großbanken bis zu Regionalbanken vertrauen Deutschlands Top-Finanzinstitute auf KYC-WERK
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {germanBanks.map((bank, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="group rounded-xl bg-white/5 border border-white/10 p-8 hover:border-sage-400/50 hover:bg-sage-50/5 transition-all hover:shadow-lg"
                >
                  {/* Bank Logo */}
                  <div className="h-20 mb-6 flex items-center justify-center bg-white/10 rounded-lg group-hover:bg-white/15 transition-colors">
                    <Image
                      src={bank.logoUrl}
                      alt={`${bank.name} Logo`}
                      width={100}
                      height={60}
                      className="max-w-[90%] max-h-[90%] object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = "none"
                      }}
                    />
                  </div>

                  {/* Bank Info */}
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {bank.name}
                  </h3>

                  <p className="text-sm text-white/60 mb-3">
                    {bank.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div>
                      <p className="text-xs text-white/50">Gegründet</p>
                      <p className="text-sm font-semibold text-sage-400">
                        {bank.founded}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-white/50">Sitz</p>
                      <p className="text-sm font-semibold text-white/80">
                        {bank.headquarters}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-navy-light/20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeInUp} className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Warum Banken KYC-WERK wählen
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                Umfassende Compliance-Lösung für alle Banktypen
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {[
                {
                  title: "Skalierbarkeit",
                  description: "Von Startup-Banken bis Großbanken - unsere Infrastruktur wächst mit Ihnen",
                },
                {
                  title: "Regulatorische Konformität",
                  description: "Vollständige Implementierung von GwG, DSGVO, PSD2 und weiteren Anforderungen",
                },
                {
                  title: "Deutschlandweite Präsenz",
                  description: "Server in zertifizierten Rechenzentren in Frankfurt - Ihre Daten bleiben in Deutschland",
                },
                {
                  title: "API-Erste Architektur",
                  description: "Nahtlose Integration mit bestehenden Core Banking Systemen und Frontends",
                },
                {
                  title: "24/7 Support",
                  description: "Dediziertes Compliance-Team für Ihre spezifischen Anforderungen",
                },
                {
                  title: "Transparente Preisgestaltung",
                  description: "Keine versteckten Gebühren - faire Preise für alle Banktypen",
                },
              ].map((benefit, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="rounded-lg bg-white/5 border border-white/10 p-6 hover:border-sage-400/50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-sage-400/20 flex items-center justify-center mb-4">
                    <span className="text-sage-400 font-bold text-lg">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="font-bold text-white mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-white/60">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-sage-400/5 via-transparent to-sage-400/5" />
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Werden Sie Partner von KYC-WERK
              </h2>
              <p className="text-white/60 mb-8 max-w-2xl mx-auto">
                Kontaktieren Sie unser Team für eine Demo oder um über Ihre spezifischen Anforderungen zu sprechen.
              </p>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-gold-metallic px-10 py-4 text-lg font-extrabold uppercase tracking-wide text-navy shadow-institutional transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  Kontakt aufnehmen
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
