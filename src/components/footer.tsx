import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-slate-900 dark:text-slate-50">
              Praxis für Psychotherapie
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Professionelle psychotherapeutische Behandlung in einem
              vertrauensvollen und geschützten Rahmen.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-slate-900 dark:text-slate-50">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#home"
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Startseite
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Über mich
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Therapieangebot
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-slate-900 dark:text-slate-50">
              Rechtliches
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#impressum"
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Impressum
                </Link>
              </li>
              <li>
                <Link
                  href="#datenschutz"
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Datenschutz
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-slate-600 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} Praxis für Psychotherapie. Alle Rechte
            vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  )
}

