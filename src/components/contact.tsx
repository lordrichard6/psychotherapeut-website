import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-slate-50 mb-4">
            Kontakt & Terminvereinbarung
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Nehmen Sie Kontakt auf – ich freue mich darauf, Sie kennenzulernen.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Praxisadresse</CardTitle>
              <CardDescription>So finden Sie zu mir</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-50">
                    Praxis für Psychotherapie
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">
                    Musterstraße 123<br />
                    12345 Musterstadt
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-50">
                    Telefon
                  </p>
                  <a
                    href="tel:+491234567890"
                    className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    +49 (0) 123 456 7890
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-50">
                    E-Mail
                  </p>
                  <a
                    href="mailto:praxis@psychotherapie-beispiel.de"
                    className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 break-all"
                  >
                    praxis@psychotherapie-beispiel.de
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-50">
                    Sprechzeiten
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">
                    Montag - Freitag: 9:00 - 18:00 Uhr<br />
                    Termine nach Vereinbarung
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Termin vereinbaren</CardTitle>
              <CardDescription>
                Erste Schritte zu Ihrer Therapie
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                Für eine Terminvereinbarung können Sie mich gerne telefonisch
                oder per E-Mail kontaktieren. In einem ersten Gespräch können wir
                klären, ob ich die richtige Ansprechpartnerin für Sie bin.
              </p>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                <strong>Wichtige Informationen:</strong>
              </p>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Die Kosten werden in der Regel von Ihrer Krankenkasse
                    übernommen
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Bitte bringen Sie Ihre Versichertenkarte zum ersten Termin mit
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Die Praxis ist barrierefrei erreichbar
                  </span>
                </li>
              </ul>
              <div className="pt-4">
                <Button size="lg" className="w-full" asChild>
                  <a href="tel:+491234567890">Jetzt anrufen</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

