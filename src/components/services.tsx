import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Brain, Users, Shield } from "lucide-react"

const services = [
  {
    icon: Heart,
    title: "Depressionen",
    description:
      "Unterstützung bei depressiven Verstimmungen, Antriebslosigkeit und Traurigkeit. Gemeinsam erarbeiten wir Strategien zur Stärkung Ihrer Lebensfreude.",
  },
  {
    icon: Brain,
    title: "Angststörungen",
    description:
      "Behandlung von Panikattacken, generalisierter Angst, sozialen Ängsten und Phobien. Erlernen Sie Bewältigungsstrategien für mehr Sicherheit im Alltag.",
  },
  {
    icon: Users,
    title: "Beziehungsprobleme",
    description:
      "Unterstützung bei Partnerschaftskonflikten, familiären Schwierigkeiten und sozialen Herausforderungen. Entwicklung gesunder Kommunikationsmuster.",
  },
  {
    icon: Shield,
    title: "Traumata & Belastungen",
    description:
      "Behandlung von posttraumatischen Belastungsstörungen und Verarbeitung schwieriger Lebensereignisse in einem geschützten Rahmen.",
  },
]

const methods = [
  "Kognitive Verhaltenstherapie (KVT)",
  "Achtsamkeitsbasierte Verfahren",
  "Schematherapie",
  "EMDR (bei Traumata)",
  "Entspannungsverfahren",
  "Ressourcenorientierte Ansätze",
]

export function Services() {
  return (
    <section id="services" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-slate-50 mb-4">
            Mein Therapieangebot
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Ich unterstütze Sie bei verschiedenen psychischen Belastungen und
            Herausforderungen mit wissenschaftlich fundierten Methoden.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900">
                      <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Card className="max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle>Therapeutische Methoden</CardTitle>
            <CardDescription>
              Ich arbeite mit verschiedenen bewährten Therapieverfahren
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {methods.map((method, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-slate-700 dark:text-slate-300"
                >
                  <span className="text-blue-600 dark:text-blue-400">•</span>
                  <span>{method}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-slate-600 dark:text-slate-400 italic">
              Die Auswahl der Methoden erfolgt individuell nach Ihren Bedürfnissen
              und in Absprache mit Ihnen.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

