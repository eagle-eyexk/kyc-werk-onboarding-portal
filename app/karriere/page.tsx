import { Metadata } from "next"
import Link from "next/link"
import { MapPin, Briefcase } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageHero } from "@/components/marketing/page-hero"
import { SectionBand, SectionHeading } from "@/components/marketing/sections"
import { CtaSection } from "@/components/marketing/cta-section"
import { seoMetadata } from "@/lib/seo"

export const metadata: Metadata = seoMetadata({
  title: "Karriere bei KYC-WERK — Jetzt Bewerben",
  description:
    "Werden Sie Teil des KYC-WERK Teams. Wir suchen talentierte Entwickler, Compliance-Experten und mehr.",
  slug: "/karriere",
})

const jobs = [
  {
    title: "Senior Full Stack Engineer",
    location: "Berlin, Deutschland",
    type: "Vollzeit",
    description:
      "Baue die nächste Generation von Compliance-Plattformen. Du arbeitest mit modernen Technologien und einem erfahrenen Team.",
  },
  {
    title: "Compliance Specialist",
    location: "München, Deutschland",
    type: "Vollzeit",
    description:
      "Unterstütze unsere Kunden bei der Erfüllung regulatorischer Anforderungen. Bringe dein Compliance-Wissen ein.",
  },
  {
    title: "Product Manager",
    location: "Berlin, Deutschland",
    type: "Vollzeit",
    description:
      "Leite die Entwicklung unserer Produktvision. Arbeite mit Ingenieuren, Sales und Kunden zusammen.",
  },
  {
    title: "Sales Development Representative",
    location: "Remote",
    type: "Vollzeit",
    description:
      "Unterstütze unser Sales-Team beim Aufbau von Kundenbeziehungen. Keine Sales-Erfahrung nötig.",
  },
]

export default function CareersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          title="Karriere bei KYC-WERK"
          subtitle="Gestalte die Zukunft der Compliance-Technologie"
          breadcrumbs={[
            { label: "Startseite", href: "/" },
            { label: "Karriere" },
          ]}
        />

        <SectionBand>
          <div className="mx-auto max-w-4xl px-4 py-16">
            <SectionHeading
              eyebrow="WACHSE MIT UNS"
              title="Ein großartiges Team ist unser wertvollstes Gut"
              description="Wir suchen nach talentierten, motivierten Menschen, die die Zukunft der Finanz-Compliance mitgestalten möchten."
            />

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <div className="rounded-lg bg-white p-8">
                <h3 className="font-bold text-navy mb-2">Warum KYC-WERK?</h3>
                <ul className="space-y-2 text-sm text-navy/70">
                  <li>✓ Moderne Tech Stack (Next.js, TypeScript, React)</li>
                  <li>✓ Flexible Arbeitsmodelle</li>
                  <li>✓ Kontinuierliche Weiterbildung</li>
                  <li>✓ Kompetitives Gehalt & Benefits</li>
                  <li>✓ Impact-fokussiertes Arbeiten</li>
                </ul>
              </div>

              <div className="rounded-lg bg-gold/10 p-8 border-2 border-gold">
                <h3 className="font-bold text-navy mb-2">Unsere Kultur</h3>
                <p className="text-sm text-navy/70 mb-3">
                  Wir bauen ein Unternehmen, das Vielfalt schätzt und alle
                  unterstützt, ihr bestes Selbst zu sein.
                </p>
                <p className="text-sm text-navy/70">
                  Zusammenarbeit, Innovation und kontinuierliches Lernen sind im
                  Kern unserer DNA verankert.
                </p>
              </div>
            </div>
          </div>
        </SectionBand>

        <SectionBand variant="muted">
          <div className="mx-auto max-w-4xl px-4 py-16">
            <h2 className="mb-8 text-3xl font-bold text-navy">
              Offene Positionen
            </h2>

            {jobs.length > 0 ? (
              <div className="space-y-4">
                {jobs.map((job) => (
                  <div
                    key={job.title}
                    className="rounded-lg bg-white p-6 hover:shadow-institutional transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-navy">
                          {job.title}
                        </h3>
                      </div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gold/10 text-navy">
                        {job.type}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 mb-3 text-sm text-navy/60">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </div>
                    </div>

                    <p className="text-navy/70 mb-4">{job.description}</p>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-gold font-semibold hover:text-gold/80 transition-colors"
                    >
                      Jetzt bewerben
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-lg bg-white p-8 text-center">
                <Briefcase className="h-12 w-12 text-navy/30 mx-auto mb-4" />
                <p className="text-navy/60">
                  Derzeit keine Positionen ausgeschrieben. Gerne können Sie uns Ihre
                  Initiativbewerbung zukommen lassen.
                </p>
              </div>
            )}
          </div>
        </SectionBand>

        <SectionBand>
          <div className="mx-auto max-w-4xl px-4 py-16">
            <h2 className="mb-8 text-3xl font-bold text-navy">
              Initiativbewerbung
            </h2>
            <p className="text-navy/70 mb-6">
              Keine passende Position gefunden? Wir freuen uns über spontane
              Bewerbungen von talentierten Menschen, die bei KYC-WERK arbeiten
              möchten.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-navy rounded-full font-semibold hover:shadow-lg transition-all"
            >
              Bewerbung senden
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </SectionBand>

        <CtaSection
          headline="Haben Sie Fragen?"
          subheadline="Kontaktieren Sie unser HR-Team für mehr Informationen über Positionen und Bewerbungsprozess."
          buttonText="Kontakt"
          buttonHref="/contact"
        />
      </main>
      <SiteFooter />
    </div>
  )
}
