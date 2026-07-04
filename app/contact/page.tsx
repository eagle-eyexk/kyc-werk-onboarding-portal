"use client"

import { useState } from "react"
import { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageHero } from "@/components/marketing/page-hero"
import { SectionBand } from "@/components/marketing/sections"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

// Since this is a client component, we'll add metadata via a server wrapper if needed
// For now, this demonstrates the contact form

const contactInfo = [
  {
    icon: Mail,
    title: "E-Mail",
    content: "support@kyc-werk.example",
    link: "mailto:support@kyc-werk.example",
  },
  {
    icon: Phone,
    title: "Telefon",
    content: "+49 30 123456789",
    link: "tel:+49301234567890",
  },
  {
    icon: MapPin,
    title: "Adresse",
    content: "Friedrichstr. 123, 10115 Berlin, Deutschland",
    link: "#",
  },
  {
    icon: Clock,
    title: "Öffnungszeiten",
    content: "Mo-Fr 9:00-17:00 CET",
    link: "#",
  },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would send to an API
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: "", email: "", company: "", message: "" })
    }, 3000)
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHero
          title="Kontaktieren Sie uns"
          subtitle="Wir beantworten Ihre Fragen gerne"
          breadcrumbs={[
            { label: "Startseite", href: "/" },
            { label: "Kontakt" },
          ]}
        />

        <SectionBand>
          <div className="mx-auto max-w-6xl px-4 py-16">
            <div className="grid gap-12 md:grid-cols-2">
              {/* Contact Form */}
              <div className="rounded-lg bg-white p-8 shadow-institutional">
                <h2 className="mb-6 text-2xl font-bold text-navy">
                  Schreiben Sie uns
                </h2>

                {submitted ? (
                  <div className="rounded-lg bg-green-50 border-2 border-green-500 p-6 text-center">
                    <p className="text-green-700 font-semibold">
                      Vielen Dank! Ihre Nachricht wurde erfolgreich übermittelt.
                    </p>
                    <p className="text-green-600 text-sm mt-2">
                      Wir werden Sie in Kürze kontaktieren.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-gold focus:outline-none transition-colors"
                        placeholder="Ihr Name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">
                        E-Mail
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-gold focus:outline-none transition-colors"
                        placeholder="ihre@email.de"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">
                        Unternehmen
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-gold focus:outline-none transition-colors"
                        placeholder="Ihr Unternehmen"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-navy mb-2">
                        Nachricht
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-gold focus:outline-none transition-colors"
                        placeholder="Wie können wir Ihnen helfen?"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-6 py-3 bg-gold text-navy rounded-full font-semibold hover:shadow-lg transition-all"
                    >
                      Nachricht senden
                    </button>
                  </form>
                )}
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                <div>
                  <h2 className="mb-6 text-2xl font-bold text-white">
                    Kontaktinformation
                  </h2>
                </div>

                {contactInfo.map((info) => {
                  const IconComponent = info.icon
                  return (
                    <a
                      key={info.title}
                      href={info.link}
                      className="flex gap-4 rounded-lg bg-white p-6 hover:shadow-institutional transition-shadow"
                    >
                      <IconComponent className="h-6 w-6 text-gold flex-shrink-0" />
                      <div>
                        <h3 className="font-bold text-navy">{info.title}</h3>
                        <p className="text-navy/70 text-sm">{info.content}</p>
                      </div>
                    </a>
                  )
                })}

                <div className="rounded-lg bg-gold/10 border-2 border-gold p-6 mt-8">
                  <h3 className="font-bold text-navy mb-2">Support-Zeiten</h3>
                  <p className="text-sm text-navy/70">
                    Montag bis Freitag, 9:00 - 17:00 CET
                  </p>
                  <p className="text-sm text-navy/70 mt-2">
                    Wochenenden und Feiertage: Limited Support via E-Mail
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionBand>
      </main>
      <SiteFooter />
    </div>
  )
}
