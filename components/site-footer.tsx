import { Globe, Share2, Mail } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-navy">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 sm:px-6 md:flex-row lg:px-8">
        <p className="text-center text-xs text-white/50 md:text-left">
          © {new Date().getFullYear()} KYC-WERK GmbH · Legal Information and Compliance
          Information. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          <nav className="flex items-center gap-5 text-xs font-medium text-white/70" aria-label="Rechtliches">
            <a href="#" className="transition-colors hover:text-gold">
              Impressum
            </a>
            <a href="#" className="transition-colors hover:text-gold">
              Datenschutz
            </a>
            <a href="#" className="transition-colors hover:text-gold">
              Kontakt
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a href="#" aria-label="Unternehmensnetzwerk" className="text-white/60 transition-colors hover:text-gold">
              <Globe className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Teilen" className="text-white/60 transition-colors hover:text-gold">
              <Share2 className="h-4 w-4" />
            </a>
            <a href="#" aria-label="E-Mail" className="text-white/60 transition-colors hover:text-gold">
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
